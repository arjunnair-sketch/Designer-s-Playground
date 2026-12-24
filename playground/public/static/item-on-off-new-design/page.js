/* Draws the page and answers taps. */
const page = $('#page'), phone = matchMedia('(max-width:700px)');
const ic = (n, c = '') => `<svg class="ic ${c}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const kinds = { on: 'On', off: 'Off', partial: 'Partly on' };
const pill = (k, label = kinds[k]) => `<span class="st"><i class="dot ${k}"></i>${label}</span>`;
const MORE_FILTERS = [['queued', 'Queued', 'sync'], ['sched', 'Back on later', 'clock'], ['today', 'Changed today', 'history']];
const LOGO_ALL = '<img class="ilogo" src="assets/logos/agg-all.svg" alt="">';

/* ---------- status */
const busyPill = it => `<span class="st busy">${ic('loader', 'spin')}${{ on: 'Turning on…', off: 'Turning off…', check: 'Checking…' }[it.busy]}</span>`;
function queuedLine(it, q) {
    const names = [...new Set(q.map(([, t]) => t.label))], vars = it.vars ? [...new Set(q.map(([vi]) => it.vars[vi]))].join(', ') + ': ' : '';
    return `<span class="why q">${ic('sync')}<span>${esc(vars)}waiting for ${esc(names[0])}${names.length > 1 ? ` +${names.length - 1}` : ''}</span><button type="button" class="again" data-retry="${it.id}">Retry</button></span>`;
}
/** Where an item is off, in words: "Off on swiggy, all 6 stores", "Off on ewards", "Off on 3 of 43 integrations". */
function whereOff(it, T, sm) {
    const all = [...Array(nv(it)).keys()], sets = all.map(vi => T.filter(t => eff(cell(it, vi, t.id)) === 'off'));
    if (ch().id !== 'online' || !sets.every(a => a.map(t => t.id).join() === sets[0].map(t => t.id).join())) return sm.why;
    const off = sets[0], g = tabGroups().find(g => g.T.length > 1 && g.T.length === off.length && g.T.every(t => off.includes(t)));
    return g ? `Off on ${g.label}, all ${g.T.length} stores` : sm.why;
}
function statusCell(it, T = scopeT()) {
    if (it.busy) return busyPill(it);
    const sm = summary(it, T), why = !it.auto && sm.k !== 'on' && whyInfo(it, T), back = it.auto || sm.k === 'on' ? '' : backInfo(it, T);
    let h = `<span class="stl">${pill(sm.k)}${why ? `<button type="button" class="rsn" data-rsn="${it.id}" aria-haspopup="dialog" aria-expanded="false" aria-label="See the reason ${esc(it.name)} is off">${ic('info')}</button>` : ''}</span>`;
    if (it.auto) h += `<span class="why">${ic('lock')}<span>${it.auto === 'out' ? 'Out of stock in live inventory' : 'Follows live inventory'}</span></span>`;
    else if (sm.k === 'partial') h += `<span class="why">${esc(whereOff(it, T, sm))}</span>`;
    if (back) h += `<span class="why">${ic('clock')}<span>${back}</span></span>`;
    if (sm.q.length) h += queuedLine(it, sm.q);
    return h;
}
/** The same status with nothing left out, for the item's side panel. */
function statusFull(it) {
    if (it.busy) return busyPill(it);
    const T = ch().T, sm = summary(it, T), why = it.auto || sm.k === 'on' ? '' : whyInfo(it, T), back = it.auto || sm.k === 'on' ? '' : backInfo(it, T);
    return `${pill(sm.k)}${sm.k === 'partial' && !it.auto ? `<span class="why">${esc(whereOff(it, T, sm))}</span>` : ''}${back ? `<span class="why">${ic('clock')}<span>${back}</span></span>` : ''}${why ? `<span class="why">${ic('info')}<span>Reason: ${esc(why)}</span></span>` : ''}${sm.q.length ? queuedLine(it, sm.q) : ''}`;
}

/* ---------- Off | On, the same everywhere */
function offOn(state, attrs, label, { busy, locked } = {}) {
    const b = (val, txt) => `<button type="button" ${attrs} data-val="${val}" aria-pressed="${state === val}" ${busy || locked ? 'disabled' : ''}>${busy === val ? ic('loader', 'spin') : locked && state === val ? ic('lock') : ''}${txt}</button>`;
    return `<div class="seg ${locked ? 'locked' : ''}" role="group" aria-label="${esc(label)}">${b('off', 'Off')}${b('on', 'On')}</div>`;
}
/** The small switch beside a category or quick section. Partly on: the knob rests in the middle and a tap asks which way to go. */
function catSwitch(key, name, items) {
    const st = allState(items), none = !items.some(i => !i.auto), at = st === 'on' ? 1 : st === 'off' ? 0 : .5, id = `data-key="${key}" data-at="${at}"`, knob = '<i><b></b></i>';
    if (none) return `<button type="button" class="csw none" role="switch" aria-checked="false" aria-label="${esc(name)}" ${id} disabled>${knob}</button>`;
    if (!st) return `<button type="button" class="csw half" data-half="${key}" ${id} aria-haspopup="dialog" aria-expanded="false" aria-label="${esc(name)} is partly on. Choose off or on" data-tip="Partly on">${knob}</button>`;
    return `<button type="button" class="csw ${st}" role="switch" aria-checked="${st === 'on'}" aria-label="${esc(name)}" data-sec="${key}" data-val="${st === 'on' ? 'off' : 'on'}" ${id}>${knob}</button>`;
}
const allState = items => { const L = items.filter(i => !i.auto), is = k => L.length > 0 && L.every(i => summary(i).k === k); return is('on') ? 'on' : is('off') ? 'off' : ''; };

/* ---------- top of the page */
function renderAlert() {
    const names = f => new Set(paneerItems().filter(f).map(([, i]) => i.name)).size;
    const on = names(([c, i]) => summary(i, c.T).k !== 'off'), all = names(() => true);
    const bar = (cls, icon, text, id, label) => `<div class="alert ${cls}" role="status">${ic(icon)}<p>${text}</p><button type="button" class="btn out" id="${id}">${label}</button><button type="button" class="ib" id="aX" aria-label="Dismiss">${ic('close')}</button></div>`;
    $('#alerts').innerHTML = S.alert === 'paneer' && on ? bar('warn', 'warning', `<b>Paneer is running low (0.5 kg left).</b> ${plural(on, 'item')} with paneer ${on === 1 ? 'is' : 'are'} still on.`, 'aOff', `Turn off ${plural(on, 'item')}`)
        : S.alert === 'paneerOff' ? bar('', 'info', '<b>Paneer items are off everywhere.</b> Turn them back on in one go when new stock arrives.', 'aOn', `Turn on ${plural(all, 'item')}`) : '';
}
function renderTabs() {
    const c = ch();
    $('#tabs').innerHTML = CH.map(x => `<button type="button" role="tab" aria-selected="${x.id === S.ch}" data-ch="${x.id}">${x.name}</button>`).join('');
    $('#logistics').hidden = c.id !== 'online';
    $('#storeMenu').hidden = c.id === 'offline';
    $('#moreAct').hidden = c.id === 'offline';
}
const storeDots = g => odot(g.T.filter(t => t.online === false).length, g.T.length);
function renderInts() {
    const c = ch(), T = c.T, on = c.id === 'online', Ts = scopeT(), sg = selGroup(), all = !S.scope[c.id], el = $('#ints');
    const mode = `<div class="toggle" role="tablist" aria-label="Items or add-ons">${[['items', 'Items'], ['addons', 'Add-ons']].map(([k, l]) => `<button type="button" role="tab" aria-selected="${S.mode === k}" data-mode="${k}">${l}</button>`).join('')}</div>`;
    if (!c.scope) {
        el.innerHTML = `<div class="irow">${mode}<p class="say">${ic('info')}<span>Off and On here also change <b>District</b> and <b>Dineout</b>.</span></p></div>`;
        return;
    }
    const tab = (key, logo, label, n, tip = '') => `<button type="button" class="bt" data-sk="${esc(key)}" aria-pressed="${all ? key === 'all' : !!sg && sg.key === key}" ${tip ? `data-tip="${esc(tip)}"` : ''}>${logo}${esc(label)}${n > 1 ? `<small>${n}</small>` : ''}</button>`;
    const logo = g => on ? `<span class="lg">${logoHTML(g.key)}${storeDots(g)}</span>` : '';
    const tabs = tab('all', on ? LOGO_ALL : '', 'All', T.length) + tabGroups().map(g => {
        const off = on ? g.T.filter(t => t.online === false).length : 0;
        return tab(g.key, logo(g), g.label, g.T.length, off ? (off === g.T.length ? `${g.label}: store offline` : `${g.label}: ${off} of ${g.T.length} stores offline`) : '');
    }).join('');
    const strip = all ? `<p class="say">${ic('info')}<span>Off and On change <b>all ${T.length} ${c.word}s</b>. Pick ${on ? 'a brand' : 'an area'} to change only ${on ? 'one of its stores' : 'that area'}.</span></p>`
        : sg && sg.T.length > 1 ? sg.T.map(t => `<button type="button" class="store" role="radio" data-st="${t.id}" aria-checked="${Ts.some(x => x.id === t.id)}">${odot(t.online === false ? 1 : 0, 1)}${esc(t.store || t.label)}</button>`).join('')
        : `<p class="say">${ic('info')}<span>Off and On change only <b>${esc(sg ? (on && sg.T[0].store ? `${sg.label}, ${sg.T[0].store}` : sg.label) : plural(Ts.length, c.word))}</b>.</span></p>`;
    el.innerHTML = `<div class="irow">${mode}<i class="vline"></i>
      <button type="button" class="btn out pick" id="intPick" aria-haspopup="dialog" aria-expanded="false">${all || !sg ? (on ? LOGO_ALL : '') : logo(sg)}<span>${all ? `All ${c.word}s` : esc(sg ? sg.label : plural(Ts.length, c.word))}</span>${ic('down')}</button>
      <div class="twrap"><button type="button" class="arr l" data-tscroll="-1" aria-label="Show earlier ${c.word}s" hidden>${ic('left')}</button><div class="tscroll" id="tscroll" role="group" aria-label="Choose ${c.word}s">${tabs}</div><button type="button" class="arr r" data-tscroll="1" aria-label="Show more ${c.word}s" hidden>${ic('right')}</button></div></div>
      <div class="strip" ${!all && sg && sg.T.length > 1 ? `role="radiogroup" aria-label="${esc(sg.label)} stores"` : ''}>${strip}</div>`;
    const sc = $('#tscroll'), cur = $('.bt[aria-pressed=true]', sc);
    sc.scrollLeft = S.tsx;
    if (cur && sc.clientWidth) {
        const a = cur.offsetLeft - sc.offsetLeft, b = a + cur.offsetWidth;
        if (a < sc.scrollLeft + 8) sc.scrollLeft = Math.max(0, a - 48);
        else if (b > sc.scrollLeft + sc.clientWidth - 8) sc.scrollLeft = b - sc.clientWidth + 48;
    }
    sc.onscroll = place;
    place();
}
/** Arrows only when there is more to see, and the pointer that joins the chosen brand to its stores. */
function place() {
    const sc = $('#tscroll'), strip = $('.strip');
    if (!sc || !sc.clientWidth) return;
    S.tsx = sc.scrollLeft;
    const l = sc.scrollLeft > 2, r = sc.scrollLeft + sc.clientWidth < sc.scrollWidth - 2;
    $('.arr.l').hidden = !l;
    $('.arr.r').hidden = !r;
    sc.classList.toggle('fl', l);
    sc.classList.toggle('fr', r);
    const cur = $('.bt[aria-pressed=true]', sc), a = cur && cur.getBoundingClientRect(), v = sc.getBoundingClientRect(), mid = cur && a.left + a.width / 2;
    strip.classList.toggle('to', !!cur && mid > v.left + 12 && mid < v.right - 12);
    if (cur) strip.style.setProperty('--gx', mid - strip.getBoundingClientRect().left + 'px');
}

/* ---------- search and filters */
const filterList = () => [['all', `All ${nounOf()}s`, 'list'], ['on', `On ${nounOf()}s`, 'on'], ['off', `Off ${nounOf()}s`, 'off'], ['partial', 'Partly on', 'half']];
function renderFilters() {
    const n = counts(), more = [...MORE_FILTERS, ['paneer', 'Uses paneer', 'box']].find(([k]) => k === S.f), q = S.qs && QS.find(g => g.id === S.qs);
    const picked = (attr, icon, label, c) => `<button type="button" class="fchip" aria-pressed="true" ${attr} aria-label="Remove ${esc(label)}">${ic(icon)}${esc(label)}${c === undefined ? '' : `<small>${c}</small>`}${ic('close')}</button>`;
    $('#chips').innerHTML = filterList().map(([k, l]) => `<button type="button" class="fchip main" data-f="${k}" aria-pressed="${S.f === k}">${l}<small>${n[k]}</small></button>`).join('')
        + (more ? picked('data-f="all"', more[2], more[1], n[more[0]]) : '') + (q ? picked('data-qsclear', 'bolt', q.name) : '')
        + `<button type="button" class="fchip main" id="moreF" aria-haspopup="dialog" aria-expanded="false">More filters${ic('down')}</button>`;
    const f = $('#filtBtn'), cur = [...filterList(), ...MORE_FILTERS].find(([k]) => k === S.f);
    f.classList.toggle('on', S.f !== 'all');
    f.setAttribute('aria-label', S.f === 'all' || !cur ? 'Filter' : `Filter: ${cur[1]}`);
    $('#catBtn span').textContent = S.mode === 'addons' ? 'Add-on groups' : 'Categories';
    $('#qclr').hidden = !S.q;
    $('#q').placeholder = S.mode === 'addons' ? 'Search add-ons' : 'Search item or display name';
}

/* ---------- quick sections and categories */
function quickHTML() {
    if (S.ch !== 'online' || S.mode === 'addons') return '';
    const act = QS.filter(g => g.active);
    if (!act.length) return `<section class="pane"><h2 class="paneh">Quick Sections</h2><button type="button" class="qsempty" data-qsadd aria-label="Add Quick Section"><span>${ic('bolt')}Click on Add Quick Section.</span><span class="btn out">${ic('add')}Add Quick Section</span></button></section>`;
    const cur = act.find(g => g.id === S.qs);
    return `<section class="pane"><button type="button" class="paneh fold" id="qsBtn" aria-expanded="${S.qsOpen}"><span>${plural(act.length, 'Quick Section')}${cur && !S.qsOpen ? `<small>${esc(cur.name)}</small>` : ''}</span>${ic(S.qsOpen ? 'up' : 'down')}</button>${S.qsOpen ? `<div class="crows">${act.map(g => {
        const its = allItems().filter(i => g.ids.includes(i.id));
        return `<div class="cr"><button type="button" class="cn" data-qs="${g.id}" aria-pressed="${S.qs === g.id}">${esc(g.name)}</button>${catSwitch(`qs-${g.id}`, g.name, its)}</div>`;
    }).join('')}</div><button type="button" class="btn out wide" id="qsManage">${ic('tune')}Manage quick sections</button>` : ''}</section>`;
}
function catsHTML() {
    const L = cats(), secs = sections(), now = schedNow(), label = S.mode === 'addons' ? 'Add-on group' : 'Categor';
    return quickHTML() + `<section class="pane"><h2 class="paneh">${L.length} ${label}${S.mode === 'addons' ? (L.length === 1 ? '' : 's') : L.length === 1 ? 'y' : 'ies'}</h2><div class="crows">${L.map(c => {
        const s = secs.find(x => x.key === c.key), none = !S.qs && !(s && s.items.length);
        return `<div class="cr ${none ? 'dim' : ''}"><button type="button" class="cn" data-cat="${c.key}" ${S.activeCat === c.key && !S.qs ? 'aria-current="true"' : ''}>${esc(c.name)}</button>${c.sched ? `<button type="button" class="ib sch ${now.on ? '' : 'out'}" data-sched="${esc(c.name)}" aria-label="${now.on ? 'Availability scheduled' : 'Scheduled time off'}: ${esc(c.name)}" data-tip="${now.on ? 'Availability scheduled' : 'Scheduled time off'}">${ic('clock')}</button>` : ''}${catSwitch(c.key, c.name, c.items)}</div>`;
    }).join('')}</div></section>`;
}
let catPanel = null;
/** Draws the list again and slides the knobs that changed. */
function paintCats(el) {
    const was = {};
    $$('.csw', el).forEach(b => was[b.dataset.key] = b.dataset.at);
    el.innerHTML = catsHTML();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    $$('.csw', el).forEach(b => {
        const from = was[b.dataset.key], to = b.dataset.at;
        if (from !== undefined && from !== to) $('b', b).animate([from, to].map(x => ({ transform: `translateX(${x * 20}px)` })), { duration: 160, easing: 'ease-out' });
    });
}
function renderCats() {
    const el = $('#cats'), y = el.scrollTop;
    paintCats(el);
    el.scrollTop = y;
    if (catPanel && catPanel.isConnected) {
        const b = $('.db', catPanel), top = b.scrollTop;
        paintCats(b);
        b.scrollTop = top;
    }
}
/** On a narrow screen the same list opens as a side panel. */
function openCats() {
    const d = catPanel = drawer('left');
    d.setAttribute('aria-label', 'Categories');
    d.innerHTML = `<div class="dh"><div class="tt"><h2>${S.mode === 'addons' ? 'Add-on groups' : 'Categories'}</h2></div><button type="button" class="ib" data-x aria-label="Close">${ic('close')}</button></div><div class="db">${catsHTML()}</div>`;
    $('[data-x]', d).onclick = () => close(d);
}

/* ---------- the list */
const shut = new Set();
const scopeName = () => S.scope[S.ch] ? (scopeT().length === 1 ? oneName(scopeT()[0].id) : plural(scopeT().length, ch().word)) : '';
const tick = (attr, label, on, some = false) => `<label class="hit"><input type="checkbox" class="ck" ${attr} aria-label="${esc(label)}" ${on ? 'checked' : ''} ${some && !on ? 'data-some' : ''}></label>`;
function rowHTML(it) {
    const items = S.mode === 'items', st = summary(it).k, noun = nounOf();
    return `<div class="row ${it.busy ? 'busy' : ''} ${S.sel.has(it.id) ? 'sel' : ''}" data-id="${it.id}">
      ${tick(`data-ck="${it.id}" ${it.busy ? 'disabled' : ''}`, `Select ${it.name}`, S.sel.has(it.id))}
      <div class="nm"><button type="button" class="name" data-open="${it.id}">${esc(it.name)}</button>${S.qs ? `<small>${esc(it.cat)}</small>` : ''}</div>
      ${items ? `<div class="var">${it.vars ? `<button type="button" class="btn out vbtn" data-vpop="${it.id}" aria-haspopup="dialog" aria-expanded="false">${plural(it.vars.length, 'variation')}${ic('down')}</button>` : '<span class="none" aria-label="No variations">–</span>'}</div>` : ''}
      <div class="stat">${statusCell(it)}</div>
      ${offOn(st === 'partial' ? '' : st, `data-item="${it.id}"`, `Turn ${it.name} off or on`, { busy: it.busy, locked: !!it.auto })}
      <button type="button" class="ib dots" data-more="${it.id}" aria-haspopup="dialog" aria-expanded="false" aria-label="More for this ${noun}: ${esc(it.name)}" ${it.busy ? 'disabled' : ''}>${ic('more')}</button>
    </div>`;
}
function renderList() {
    const secs = sections().filter(s => s.items.length), noun = nounOf(), el = $('#list'), y = page.scrollTop, shown = secs.flatMap(s => s.items), scope = scopeName();
    const allOn = shown.length > 0 && shown.every(i => S.sel.has(i.id));
    el.className = `list ${S.mode === 'addons' ? 'noVar' : ''}`;
    let h = `<div class="thead">${tick('data-ckevery', `Select every ${noun} shown`, allOn, shown.some(i => S.sel.has(i.id)))}<span>${noun === 'item' ? 'Item' : 'Add-on'}</span>${S.mode === 'items' ? '<span>Variations</span>' : ''}<span>Status</span><span>Off or on</span><span></span></div>`;
    if (!secs.length) h += `<div class="empty">${ic('search-off')}<h3>No ${noun}s found</h3><p>${S.q ? `Nothing matches “${esc(S.q)}”. Check the spelling, or search by the online display name.` : 'Nothing matches this filter.'}</p><button type="button" class="btn out" id="resetAll">Clear search and filters</button></div>`;
    for (const s of secs) {
        const base = s.qs ? allItems().filter(i => s.qs.ids.includes(i.id)) : s.all, n = k => base.filter(i => summary(i).k === k).length, off = n('off'), part = n('partial'), folded = phone.matches && shut.has(s.key);
        h += `<section class="sec ${folded ? 'folded' : ''}" id="sec-${s.key}" data-key="${s.key}"><header class="gh">${tick(`data-ckall="${s.key}"`, `Select all in ${s.name}`, s.items.every(i => S.sel.has(i.id)), s.items.some(i => S.sel.has(i.id)))}
          <h3>${s.qs ? ic('bolt') : ''}<button type="button" data-fold="${s.key}" aria-expanded="${!folded}">${esc(s.name)}${ic(folded ? 'down' : 'up')}</button></h3>
          <p class="gs"><span>${s.items.length < base.length ? `${s.items.length} of ${plural(base.length, noun)}` : plural(base.length, noun)}</span>${off ? `<span class="o"><i class="dot off"></i>${off} off</span>` : ''}${part ? `<span class="p"><i class="dot partial"></i>${part} partly on</span>` : ''}${!off && !part ? '<span class="k"><i class="dot on"></i>All on</span>' : ''}</p>
          ${s.qs ? `<button type="button" class="btn out" data-qsedit="${s.qs.id}">${ic('edit')}Edit</button>` : scope ? `<span class="for">${esc(scope)}</span>` : ''}</header>${folded ? '' : s.items.map(rowHTML).join('')}</section>`;
    }
    el.innerHTML = h;
    $$('[data-some]', el).forEach(x => x.indeterminate = true);
    page.scrollTop = y;
    spy();
}
function renderBulk() {
    const el = $('#bulk'), n = S.sel.size;
    el.hidden = !n;
    el.innerHTML = n ? `<b>${plural(n, nounOf())} selected</b><i class="vline"></i>${scopeT().length > 1 ? `<button type="button" class="wide1" id="bChoose">${ic('tune')}Choose ${ch().word}s</button>` : ''}<button type="button" class="main" id="bOff">${ic('off')}Turn off</button><button type="button" id="bOn">${ic('on')}Turn on</button><button type="button" class="x" id="bX" aria-label="Clear the selection">${ic('close')}</button>` : '';
}
function render() { renderAlert(); renderTabs(); renderInts(); renderFilters(); renderCats(); renderBulk(); renderList(); }

/* ---------- moving through the list */
const stuck = () => $('#bar').offsetHeight + ($('.thead').offsetHeight || 0);
function spy() {
    const top = page.getBoundingClientRect().top + stuck() + 12;
    let cur = null;
    for (const s of $$('.sec')) if (!cur || s.getBoundingClientRect().top <= top) cur = s.dataset.key;
    if (cur === S.activeCat) return;
    S.activeCat = cur;
    const el = $('#cats');
    $$('[data-cat]', el).forEach(b => {
        if (b.dataset.cat !== cur || S.qs) return b.removeAttribute('aria-current');
        b.setAttribute('aria-current', 'true');
        const a = b.getBoundingClientRect(), v = el.getBoundingClientRect();
        if (a.bottom > Math.min(v.bottom, innerHeight) - 8) el.scrollTop += a.bottom - Math.min(v.bottom, innerHeight) + 24;
        else if (a.top < v.top + 8) el.scrollTop -= v.top - a.top + 24;
    });
}
function goCat(key) {
    shut.delete(key);
    if (phone.matches) renderList();
    let s = $('#sec-' + key);
    if (!s) { resetFind(); render(); s = $('#sec-' + key); }
    if (s) page.scrollTop += s.getBoundingClientRect().top - page.getBoundingClientRect().top - stuck();
}
/** Back to the first row, keeping the search in view if the top has scrolled away. */
const listTop = () => { const y = $('.box').getBoundingClientRect().top - page.getBoundingClientRect().top - $('#bar').offsetHeight; if (y < 0) page.scrollTop += y; };
const resetFind = () => { S.q = ''; S.f = 'all'; $('#q').value = ''; };
page.addEventListener('scroll', () => { if (dd) closeDD(); spy(); }, { passive: true });
new ResizeObserver(() => page.style.setProperty('--barh', $('#bar').offsetHeight + 'px')).observe($('#bar'));

/* ---------- taps */
const menuRow = (attr, icon, label, extra = '', on = false) => `<button type="button" class="mi" ${attr} ${on ? 'aria-current="true"' : ''}>${icon}<span>${label}</span>${extra}</button>`;
const item = id => allItems().find(i => i.id === id);
function pickBrand(key) {
    const c = ch(), g = key === 'all' ? null : tabGroups().find(x => x.key === key), was = selGroup();
    closeDD();
    if (g && was && was.key === key && S.scope[c.id]) return;
    S.scope[c.id] = g ? new Set([g.T[0].id]) : null;
    S.sel.clear();
    render();
    const b = $$('#ints [data-sk]').find(x => x.dataset.sk === key);
    (b && b.offsetWidth ? b : $('#intPick'))?.focus({ preventScroll: true });
}
function recheck(id) {
    const it = item(id);
    it.busy = 'check';
    renderList();
    setTimeout(() => { it.busy = null; confirmQueued(it); render(); toast(`${it.name} is up to date`, `Checked with every ${ch().word} just now.`); }, 1100);
}
function confirmQueued(it) { for (const k in it.s) if (it.s[k] === 'q-on') delete it.s[k]; else if (it.s[k] === 'q-off') it.s[k] = 'off'; }
const TAP = {
    ch(k) { S.ch = k; S.sel.clear(); S.qs = null; if (S.f !== 'paneer') S.f = 'all'; S.tsx = 0; closeDD(); render(); listTop(); },
    mode(k) { S.mode = k; S.sel.clear(); S.qs = null; closeDD(); render(); listTop(); },
    f(k) { S.f = k; S.sel.clear(); closeDD(); render(); listTop(); },
    qsclear() { S.qs = null; render(); },
    qs(k) { S.qs = S.qs === k ? null : k; S.sel.clear(); if (catPanel) close(catPanel); render(); listTop(); },
    cat(k) { if (catPanel) close(catPanel); if (S.qs) { S.qs = null; render(); } goCat(k); },
    fold(k) { if (!phone.matches) return; shut.has(k) ? shut.delete(k) : shut.add(k); renderList(); },
    item(id, d) { const it = item(id); if (it) itemState(it) === d.val ? toast(`${it.name} is already ${d.val}`, '', null, 'info') : itemAction(it, d.val); },
    sec(k, d) { closeDD(); sectionAction(k, d.val); },
    half(k, d, t) {
        const name = $('.cn', t.parentElement).textContent;
        openPop(t, `<p class="mt">${esc(name)} is partly on</p>` + menuRow(`data-sec="${k}" data-val="off"`, ic('off'), 'Turn all off') + menuRow(`data-sec="${k}" data-val="on"`, ic('on'), 'Turn all on'), `${name} is partly on`, 'menu');
    },
    vpop(id, d, t) { openVars(t, item(id)); },
    rsn(id, d, t) { openReason(t, item(id)); },
    sk(k) { pickBrand(k); },
    st(id) { if (S.scope[S.ch].has(id)) return; const x = $('.strip').scrollLeft; S.scope[S.ch] = new Set([id]); S.sel.clear(); render(); $('.strip').scrollLeft = x; $(`[data-st="${id}"]`).focus({ preventScroll: true }); },
    tscroll(n) { const sc = $('#tscroll'); sc.scrollBy({ left: n * Math.round(sc.clientWidth * .7), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); },
    open(id) { closeDD(); openItem(item(id)); },
    more(id, d, t) { openPop(t, menuRow(`data-open="${id}"`, ic('tune'), S.mode === 'items' ? 'Variations and ' + ch().word + 's' : `Choose ${ch().word}s`) + menuRow(`data-recheck="${id}"`, ic('refresh'), 'Refresh status'), item(id).name, 'menu'); },
    recheck(id) { closeDD(); recheck(id); },
    refresh(id, d, t) { t.disabled = true; t.innerHTML = ic('loader', 'spin'); setTimeout(() => { confirmQueued(item(id)); render(); toast(`${item(id).name} is up to date`, `Checked with every ${ch().word} just now.`); if (t.isConnected) { t.disabled = false; t.innerHTML = ic('refresh'); } }, 1100); },
    retry(id) { confirmQueued(item(id)); render(); toast('Sent again to peppo', `${item(id).name} is confirmed now.`); },
    sched(n) { openSched(n); },
    qsadd() { if (catPanel) close(catPanel); openQS('new'); },
    qsedit(id) { openQS(id); },
};
const ID = {
    qsBtn() { S.qsOpen = !S.qsOpen; renderCats(); },
    qsManage() { if (catPanel) close(catPanel); openQS(); },
    moreF(t) { const n = counts(); openPop(t, MORE_FILTERS.map(([k, l, i]) => menuRow(`data-f="${k}" ${n[k] ? '' : 'disabled'}`, ic(i), l, `<small>${n[k]}</small>`, S.f === k)).join(''), 'More filters', 'menu'); },
    filtBtn(t) { const n = counts(); openPop(t, [...filterList(), ...MORE_FILTERS].map(([k, l, i]) => menuRow(`data-f="${k}" ${k === 'all' || n[k] ? '' : 'disabled'}`, ic(i), l, `<small>${n[k]}</small>`, S.f === k)).join(''), 'Filter', 'menu'); },
    intPick(t) {
        const c = ch(), on = c.id === 'online', sg = selGroup();
        openPop(t, menuRow('data-sk="all"', on ? LOGO_ALL : '', `All ${c.word}s`, `<small>${c.T.length}</small>`, !S.scope[c.id]) + tabGroups().map(g => { const off = on ? g.T.filter(t => t.online === false).length : 0; return menuRow(`data-sk="${esc(g.key)}"`, on ? `<span class="lg">${logoHTML(g.key)}${storeDots(g)}</span>` : '', esc(g.label) + (off ? `<small>${off === g.T.length ? 'Store offline' : `${off} of ${g.T.length} stores offline`}</small>` : ''), g.T.length > 1 ? `<small>${g.T.length}</small>` : '', !!sg && sg.key === g.key); }).join(''), `Choose ${c.word}s`, 'menu tall');
    },
    catBtn() { openCats(); },
    logistics() { openLogistics(); },
    storeMenu(t) { openStoreMenu(t); },
    moreAct(t) {
        const on = S.ch === 'online', p = openPop(t, [on && ['truck', 'Logistics', openLogistics], ['store', 'Store On/Off', openStore], ['sort', 'Sort Stores', openSort]].filter(Boolean).map((r, i) => menuRow(`data-n="${i}"`, ic(r[0]), r[1])).join(''), 'More', 'menu');
        if (p) $$('[data-n]', p).forEach((b, i) => b.onclick = () => { closeDD(); [on && openLogistics, openStore, openSort].filter(Boolean)[i](); });
    },
    pageBack() { toast('Menu isn’t part of this prototype yet', 'Only Menu on/off is built here.', null, 'info'); },
    bOff() { bulkAction('off'); },
    bOn() { bulkAction('on'); },
    bChoose() { openItem(allItems().filter(i => S.sel.has(i.id))); },
    bX() { S.sel.clear(); render(); },
    resetAll() { resetFind(); S.qs = null; render(); },
    aOff() { paneerAll('off'); },
    aOn() { paneerAll('on'); },
    aX() { S.alert = null; render(); },
    qclr() { S.q = ''; $('#q').value = ''; render(); $('#q').focus(); },
};
document.addEventListener('click', e => {
    const t = e.target.closest('button');
    if (!t) {
        const row = e.target.closest('.row');
        if (row && !e.target.closest('label,.seg') && !row.classList.contains('busy')) { closeDD(); openItem(item(row.dataset.id)); }
        return;
    }
    if (ID[t.id]) return ID[t.id](t);
    for (const k in t.dataset) if (TAP[k]) return TAP[k](t.dataset[k], t.dataset, t);
});
document.addEventListener('change', e => {
    const t = e.target, d = t.dataset, set = items => { items.forEach(i => i.busy ? 0 : t.checked ? S.sel.add(i.id) : S.sel.delete(i.id)); renderBulk(); renderList(); };
    const key = Object.keys(d).find(k => ['ck', 'ckall', 'ckevery'].includes(k));
    if (!key) return;
    set(key === 'ck' ? [item(d.ck)] : key === 'ckall' ? sections().find(s => s.key === d.ckall).items : sections().flatMap(s => s.items));
    $(key === 'ckevery' ? '[data-ckevery]' : `[data-${key}="${d[key]}"]`)?.focus({ preventScroll: true });
});
$('#q').addEventListener('input', e => { S.q = e.target.value; S.sel.clear(); renderFilters(); renderCats(); renderBulk(); renderList(); listTop(); });
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        if (dd) { const b = ddFrom; closeDD(); b && b.focus({ preventScroll: true }); }
        else if (stack.length) closeTop();
        else if (S.sel.size) { S.sel.clear(); render(); }
        else return;
        e.preventDefault();
    }
    else if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName) && !stack.length) { e.preventDefault(); $('#q').focus(); }
    else if (e.key === 'Tab' && stack.length) {
        const f = $$('button,input,textarea,a[href]', stack[stack.length - 1].el).filter(x => !x.disabled && x.offsetWidth && !x.closest('[inert]'));
        if (!f.length) return;
        const a = document.activeElement, first = f[0], last = f[f.length - 1], inside = stack[stack.length - 1].el.contains(a);
        if (e.shiftKey ? a === first || !inside : a === last || !inside) { e.preventDefault(); (e.shiftKey ? last : first).focus(); }
    }
});
const tip = $('#tip');
document.addEventListener('mouseover', e => {
    const t = e.target.closest('[data-tip]');
    tip.hidden = !t;
    if (!t) return;
    tip.textContent = t.dataset.tip;
    const r = t.getBoundingClientRect(), w = tip.offsetWidth;
    tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
    tip.style.top = r.bottom + 8 + 'px';
});
document.addEventListener('scroll', () => tip.hidden = true, true);
addEventListener('resize', () => { closeDD(); place(); });
phone.addEventListener('change', render);
render();
document.fonts.ready.then(place);
