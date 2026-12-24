/* Side panels, pop-ups, the calendar and the small menus. */
const stack = [];
function layer(el, scrim = true) {
    const root = $('#layers');
    let sc = null;
    const z = 50 + stack.length * 4;
    if (scrim) {
        sc = document.createElement('div');
        sc.className = 'scrim';
        sc.style.zIndex = z;
        root.append(sc);
        sc.addEventListener('click', () => close(el));
    }
    el.style.zIndex = z + 1;
    root.append(el);
    stack.push({ el, sc, prev: document.activeElement });
    setTimeout(() => { const f = el.querySelector('[data-autofocus]') || el.querySelector('button,input'); f && f.focus({ preventScroll: true }); }, 30);
    return el;
}
function close(el) { const i = stack.findIndex(x => x.el === el); if (i < 0)
    return; const [x] = stack.splice(i, 1); x.el.remove(); x.sc && x.sc.remove(); x.el.onclose && x.el.onclose(); x.prev && x.prev.focus && x.prev.focus({ preventScroll: true }); }
const closeTop = () => { const t = stack[stack.length - 1]; t && close(t.el); };
function popup({ icon, title, body, sec = 'Cancel', pri, onPri, danger }) {
    const p = document.createElement('div');
    p.className = 'pop';
    p.setAttribute('role', 'dialog');
    p.setAttribute('aria-modal', 'true');
    p.setAttribute('aria-label', title);
    p.innerHTML = `<div class="ph">${danger ? `<span class="tile">${ic(icon)}</span>` : ''}<h2>${esc(title)}</h2><button class="ib" data-x aria-label="Close">${ic('close')}</button></div><div class="pb">${body}</div><div class="pa">${sec ? `<button class="btn out lg" data-sec>${esc(sec)}</button>` : ''}${pri ? `<button class="btn ${danger ? 'danger' : 'pri'} lg" data-pri data-autofocus>${esc(pri)}</button>` : ''}</div>`;
    layer(p);
    $('[data-x]', p).onclick = () => close(p);
    const s = $('[data-sec]', p);
    if (s)
        s.onclick = () => close(p);
    const b = $('[data-pri]', p);
    if (b)
        b.onclick = () => { if (onPri && onPri(p) === false)
            return; close(p); };
    return p;
}
function drawer(cls = '') { $('#toasts').replaceChildren(); const d = document.createElement('aside'); d.className = 'drawer ' + cls; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); layer(d); return d; }
function tgtGroups(c) { const T = c.T; if (c.brand)
    return [{ key: c.brand.key, name: c.brand.label, T }]; if (c.id !== 'online')
    return [{ name: null, T }]; const g = {}; for (const t of T) {
    const k = ['zomato', 'swiggy'].includes(t.agg) ? t.agg : 'other';
    (g[k] = g[k] || []).push(t);
} return [['zomato', 'zomato'], ['swiggy', 'swiggy'], ['other', 'Other integrations']].filter(([k]) => g[k]).map(([k, n]) => ({ key: k, name: n, T: g[k] })); }
function tgtState(it, t) { if (!it)
    return { k: 'on', q: false }; let on = 0, q = false; const n = nv(it); for (let vi = 0; vi < n; vi++) {
    const x = cell(it, vi, t.id);
    if (eff(x) === 'on')
        on++;
    if (x[0] === 'q')
        q = true;
} return { k: on === n ? 'on' : on === 0 ? 'off' : 'partial', q }; }
function tgtHTML(c, st, it) {
    const T = c.T, onl = c.id === 'online', vf = t => (st.f === 'all' || tgtState(it, t).k === st.f) && (!st.q || t.label.toLowerCase().includes(st.q.toLowerCase()));
    return `${T.length > 8 ? `<div class="dsearch"><label class="search">${ic('search')}<input data-tq placeholder="Search ${c.word}s" value="${esc(st.q)}" aria-label="Search ${c.word}s"></label></div>` : ''}
    ${c.brand ? '' : `<label class="lrow iall"><input type="checkbox" class="ck" data-tall ${st.t.size === T.length ? 'checked' : ''}>${onl ? `<span class="lg"><img class="ilogo" src="assets/logos/agg-all.svg" alt=""></span>` : ''}<span class="nm">All ${c.word}s</span><span class="c2">${st.t.size} of ${T.length}</span></label>`}
    ${tgtGroups(c).map(g => {
        const gt = g.T.filter(vf);
        if (!gt.length)
            return '';
        const sel = g.T.filter(t => st.t.has(t.id)).length, all = sel === g.T.length, brand = g.key && g.key !== 'other';
        return `<div class="grp">${g.name ? `<label class="grph"><input type="checkbox" class="ck" data-tg="${esc(g.name)}" ${all ? 'checked' : ''}>${brand ? `<span class="lg">${logoHTML(g.key)}</span>` : ''}<span class="gn">${esc(g.name)}<small>${plural(g.T.length, brand ? 'store' : c.word)}</small></span><span class="c2">${sel} of ${g.T.length}</span></label>` : ''}${gt.map(t => {
            const s = tgtState(it, t);
            const bk = it && s.k !== 'on' ? backInfo(it, [t]) : '';
            const sub = [!brand && t.store && t.store !== (DISP[t.agg] || t.agg) ? esc(DISP[t.agg] || t.agg) : '', t.online === false ? 'Store offline' : '', bk].filter(Boolean).join(' · ');
            return `<label class="lrow"><input type="checkbox" class="ck" data-tt="${t.id}" ${st.t.has(t.id) ? 'checked' : ''}>${onl ? `<span class="lg">${logoHTML(t.agg)}${odot(t.online === false ? 1 : 0, 1)}</span>` : ''}<span class="nm">${esc(t.store || t.label)}${sub ? `<small>${sub}</small>` : ''}</span>${!it ? '' : `${s.q ? `<span class="why q">${ic('sync')}Queued</span>` : ''}${pill(s.k)}`}</label>`;
        }).join('')}</div>`;
    }).join('')}`;
}
function tgtWire(c, st, d, draw) {
    const T = c.T;
    const tq = $('[data-tq]', d);
    if (tq)
        tq.oninput = () => { st.q = tq.value; const pos = tq.selectionStart; draw(); const n = $('[data-tq]', d); n.focus(); n.setSelectionRange(pos, pos); };
    const ta = $('[data-tall]', d);
    if (ta) {
        ta.indeterminate = st.t.size > 0 && st.t.size < T.length;
        ta.onchange = () => { st.t = new Set(ta.checked ? T.map(t => t.id) : []); draw(); };
    }
    $$('[data-tg]', d).forEach(cb => { const g = tgtGroups(c).find(x => x.name === cb.dataset.tg); const n = g.T.filter(t => st.t.has(t.id)).length; cb.indeterminate = n > 0 && n < g.T.length; cb.onchange = () => { g.T.forEach(t => cb.checked ? st.t.add(t.id) : st.t.delete(t.id)); draw(); }; });
    $$('[data-tt]', d).forEach(cb => cb.onchange = () => { cb.checked ? st.t.add(cb.dataset.tt) : st.t.delete(cb.dataset.tt); draw(); });
}
const WHY = ['Out of stock', 'Ingredient not available', 'Quality issue', 'Equipment not working', 'Too many orders right now'], WHYO = 'Other reason';
const newWhy = () => ({ k: '', txt: '' }), whyOf = w => w.k === WHYO ? w.txt.trim().replace(/\.+$/, '') || 'Other' : w.k;
const whyHTML = w => `<div class="dsec offw"><h4>Reason for turning off<span class="r">Optional</span></h4><div class="whyf">${w.k === WHYO
    ? `<input data-wt maxlength="60" autocomplete="off" placeholder="Type the reason" aria-label="Reason for turning off" value="${esc(w.txt)}">`
    : `<button type="button" class="wo ${w.k ? '' : 'nil'}" data-wo aria-haspopup="dialog" aria-label="Reason for turning off: ${w.k ? esc(w.k) : 'none chosen'}"><span>${w.k ? esc(w.k) : 'Choose a reason'}</span>${w.k ? '' : ic('down')}</button>`}${w.k ? `<button type="button" class="wx" data-wx aria-label="Remove the reason">${ic('close')}</button>` : ''}</div></div>`;
function whyWire(w, root, draw) {
    const o = $('[data-wo]', root), t = $('[data-wt]', root), x = $('[data-wx]', root);
    if (o)
        o.onclick = () => openWhy(o.closest('.whyf'), w.k, k => { w.k = k; draw(); const n = $('[data-wt],[data-wo]', root); n && n.focus({ preventScroll: true }); });
    if (t)
        t.oninput = () => { w.txt = t.value; };
    if (x)
        x.onclick = () => { w.k = ''; w.txt = ''; draw(); $('[data-wo]', root).focus({ preventScroll: true }); };
}
function openWhy(from, cur, onPick) {
    const p = document.createElement('div');
    p.className = 'whyl';
    p.setAttribute('role', 'dialog');
    p.setAttribute('aria-modal', 'true');
    p.setAttribute('aria-label', 'Reason for turning off');
    p.innerHTML = `<div role="radiogroup" aria-label="Reason for turning off" tabindex="-1" data-autofocus>${[...WHY, WHYO].map(k => `<button type="button" role="radio" aria-checked="${k === cur}" data-wk="${esc(k)}"><span>${esc(k)}</span>${k === cur ? ic('check') : ''}</button>`).join('')}</div>`;
    const place = () => {
        const r = from.getBoundingClientRect(), h = p.scrollHeight, below = innerHeight - r.bottom - 16, above = r.top - 16, up = h > below && above > below;
        p.style.left = r.left + 'px';
        p.style.width = r.width + 'px';
        p.style.maxHeight = (up ? above : below) + 'px';
        p.style.top = (up ? Math.max(8, r.top - 8 - Math.min(h, above)) : r.bottom + 8) + 'px';
    };
    layer(p);
    stack[stack.length - 1].sc.classList.add('clear');
    place();
    $$('[data-wk]', p).forEach(b => b.onclick = () => { close(p); onPick(b.dataset.wk); });
    addEventListener('resize', place);
    p.onclose = () => removeEventListener('resize', place);
}
const offWho = (n, noun, vars) => `<b>${plural(n, noun)}</b>${vars ? `, with all ${n > 1 ? 'their' : 'its'} variations,` : ''} ${n > 1 ? 'turn' : 'turns'}`;
function offAsk(val, { go, body, w = newWhy(), ...o }) {
    if (val !== 'off') {
        popup({ ...o, body, onPri: () => go() });
        return;
    }
    const p = popup({ ...o, body: body + '<p>Please confirm, and add a reason if you want to.</p><div data-why></div>', onPri: () => { const why = whyOf(w); close(p); go(why); } }), h = $('[data-why]', p), draw = () => { h.innerHTML = whyHTML(w); whyWire(w, h, draw); };
    draw();
}
const OFFT = [['2', '2 Hours'], ['4', '4 Hours'], ['8', '8 Hours'], ['24', '24 Hours'], ['nbd', 'Next Business Day'], ['custom', 'Custom']];
function backFor(k, cust) {
    if (k === 'custom')
        return new Date(cust);
    if (k === 'nbd') {
        const d = addDays(new Date(), 1);
        d.setHours(6, 0, 0, 0);
        d.nbd = true;
        return d;
    }
    return new Date(Date.now() + k * 3600000);
}
function openOff({ items, title, same = 0, auto = 0, bulk, vis, tids, every, onGo, under }) {
    const c = every ? CH.find(x => x.id === 'online') : ch(), timed = c.id === 'online', noun = nounOf(), it = items[0], one = items.length === 1 && !title && !every;
    const pool = tids || every ? null : offPool(), pc = pool ? { ...c, ...pool } : c;
    const askT = !!pool && pool.T.length > 1, askV = one && !!it.vars && !vis;
    const cust = new Date(Date.now() + 3600000);
    cust.setMinutes(Math.ceil(cust.getMinutes() / 30) * 30, 0, 0);
    const st = { k: null, at: cust, t: new Set(tids || (every ? [] : scopeT().map(t => t.id))), v: one && it.vars ? new Set(vis || it.vars.map((_, i) => i)) : null, f: 'all', q: '', w: newWhy() };
    const it1 = one ? 'it' : 'they', n = every ? every.n : items.length;
    const name = title || (one ? `Turn off ${it.name}` : `Turn off ${plural(n, noun)}`);
    const vOff = vi => { const L = st.t.size ? [...st.t] : pc.T.map(t => t.id); return L.every(t => eff(cell(it, vi, t)) === 'off'); };
    const vOn = () => [...st.v].filter(vi => vis || !vOff(vi)).sort((a, b) => a - b);
    const locked = () => timed && !st.k;
    const late = () => timed && st.k === 'custom' && st.at <= Date.now();
    const same1 = () => one && !vis && st.t.size > 0 && !(st.v ? vOn() : [0]).some(vi => [...st.t].some(t => eff(cell(it, vi, t)) === 'on'));
    const ready = () => !locked() && !late() && (!st.v || st.v.size > 0) && !same1();
    const spot = () => {
        const k = st.t.size, m = pc.T.length;
        if (k === 1)
            return `${c.prep} ${esc(oneName([...st.t][0]))}`;
        const g = c.id === 'online' && !pc.brand && tabGroups().find(g => g.T.length === k && g.T.every(t => st.t.has(t.id)));
        if (g)
            return `${c.prep} all ${k} ${esc(g.label)} stores`;
        return `${c.prep} ${k === m ? `all ${m}` : `${k} of ${m}`} ${pc.brand ? `${esc(pc.brand.label)} store` : c.word}s`;
    };
    const autoNote = () => auto ? `<div class="note warn">${ic('box')}<span>${plural(auto, noun)} ${auto === 1 ? 'follows' : 'follow'} live inventory and won't change.</span></div>` : '';
    const askOff = over => {
        if (!every && minBlocks(items, [...st.t], 'off'))
            return;
        const back = timed ? backFor(st.k, st.at) : null, L = st.v ? vOn() : null, vs = L && L.length < it.vars.length ? L : null;
        const who = L ? `<b>${esc(L.length === it.vars.length && L.length > 2 ? `All ${L.length} variations` : andList(L.map(i => it.vars[i])))}</b> ${L.length > 1 ? 'turn' : 'turns'}`
            : one ? 'It turns' : offWho(n, noun, every || items.some(i => i.vars));
        const text = every ? `${who} off on Online, Offline and Dine QR. Only Online comes back on by itself, ${fmtBack(back)}.` : `${who} off ${spot()}.${back ? ` Back on ${fmtBack(back)}.` : ''}`;
        offAsk('off', { icon: 'off', title: `${name}?`, body: `<p>${text}</p>${over ? '' : autoNote()}`, w: st.w, sec: over || under ? 'Go back' : 'Cancel', pri: one ? 'Turn off' : `Turn off ${plural(n, noun)}`, go: why => {
                if (st.k === 'custom' && back <= Date.now()) {
                    draw();
                    return;
                }
                [over, under].forEach(x => x && close(x));
                if (onGo) {
                    onGo(back, why);
                    return;
                }
                if (bulk)
                    S.sel.clear();
                apply(items, vs, [...st.t], 'off', back, why);
            } });
    };
    if (!timed && !askT && !askV) {
        askOff();
        return;
    }
    const d = drawer('offd act');
    d.setAttribute('aria-label', name);
    const place = () => {
        if (every)
            return `<div><img class="ilogo" src="assets/logos/agg-all.svg" alt=""><span class="tx"><b>Online, Offline and Dine QR</b></span></div>`;
        const T = c.T.filter(t => st.t.has(t.id));
        const g = tabGroups().find(g => T.every(t => g.T.includes(t))), nm = t => t.store || t.label;
        if (g)
            return `<div>${logoHTML(g.key)}<span class="tx">${esc(g.label)}${T.length === 1 && !T[0].store ? '' : `<small>${T.length === 1 ? '' : T.length === g.T.length ? `All ${T.length} stores: ` : `${T.length} of ${g.T.length} stores: `}${esc(T.map(nm).join(', '))}</small>`}</span></div>`;
        return `<div><img class="ilogo" src="assets/logos/agg-all.svg" alt=""><span class="tx">${T.length === c.T.length ? 'All ' : ''}${plural(T.length, c.word)}${T.length <= 6 ? `<small>${esc(T.map(t => t.label).join(', '))}</small>` : ''}</span></div>`;
    };
    const what = () => one ? (vis && st.v ? `<div>${ic('food')}<span class="tx">${esc(andList(vis.map(i => it.vars[i])))}</span></div>` : '')
        : `<div>${ic('food')}<span class="tx">${plural(n, noun)}${every || items.some(i => i.vars) ? ', with all variations' : ''}${same ? `<small>${same} already off ${same === 1 ? 'stays as it is' : 'stay as they are'}.</small>` : ''}</span></div>`;
    const when = () => locked() ? (askT || askV ? '' : '<span class="r">Pick one</span>') : late() ? '<span class="r er" role="alert">This time has passed</span>' : `<span class="r" aria-live="polite">Back on ${fmtBack(backFor(st.k, st.at))}</span>`;
    const sum = () => {
        if (locked())
            return `First pick how long ${it1} should stay off.`;
        if (st.v && !st.v.size)
            return 'Tick at least one variation.';
        if (!st.t.size)
            return `Tick at least one ${pc.brand ? 'store' : c.word}.`;
        if (late())
            return '<span class="er">The time you picked has passed. Pick another.</span>';
        if (same1())
            return `Already off ${spot()}.`;
        const vs = st.v ? vOn() : null, who = vs ? (vs.length === it.vars.length && vs.length > 2 ? `All ${vs.length} variations` : andList(vs.map(i => it.vars[i]))) : one ? it.name : plural(n, noun);
        return `<b>${esc(who)}</b> ${vs ? (vs.length > 1 ? 'turn' : 'turns') : n > 1 ? 'turn' : 'turns'} off ${spot()}.${timed ? ` Back on ${fmtBack(backFor(st.k, st.at))}.` : ''}`;
    };
    const varsHTML = () => {
        const L = it.vars.map((vn, vi) => ({ vn, vi, off: vOff(vi) })), can = L.filter(x => !x.off);
        return `<div class="dsec"><h4>Which variations should turn off?</h4><div class="offv">${can.length > 2 ? `<label><input type="checkbox" class="ck" data-ova ${can.every(x => st.v.has(x.vi)) ? 'checked' : ''}>All variations</label>` : ''}${L.map(x => x.off ? `<label class="was"><input type="checkbox" class="ck" disabled>${esc(x.vn)}<small>Already off</small></label>` : `<label><input type="checkbox" class="ck" data-ov="${x.vi}" ${st.v.has(x.vi) ? 'checked' : ''}>${esc(x.vn)}</label>`).join('')}</div><p class="offh">${st.v.size ? 'Untick a variation to keep it on.' : 'Tick at least one variation.'}</p></div>`;
    };
    function draw() {
        const y = $('.db', d) ? $('.db', d).scrollTop : 0, fi = $$('button,input', d).indexOf(document.activeElement);
        const where = () => `<div class="dsec"><h4>Where should ${it1} turn off?<span class="r cnt">${st.t.size} of ${pc.T.length} ticked</span></h4>${tgtHTML(pc, st, one ? it : null)}</div>`;
        const box = what() + (askT || !timed ? '' : place()), lock = locked(), rest = (askV ? varsHTML() : '') + (askT ? where() : ''), opened = !lock && $('.offl[inert]', d);
        const long = timed ? `<div class="dsec"><h4 class="offq"><span id="offq">How long should ${it1} stay off?</span>${when()}</h4>
    <div class="offt" role="radiogroup" aria-labelledby="offq">${OFFT.map(([k, l]) => `<button type="button" class="offo" role="radio" aria-checked="${st.k === k}" data-ok="${k}" ${k === 'custom' ? 'aria-haspopup="dialog"' : ''}>${k === 'custom' ? ic('calendar') : ''}${l}</button>`).join('')}</div>
    ${every ? `<p class="offh">This time is for Online. On ${esc(andList(every.rest))} they stay off until you turn them on.</p>` : ''}</div>` : '';
        d.innerHTML = `<div class="dh"><div class="tt"><h2>${esc(name)}</h2></div><button class="ib" data-x aria-label="Close">${ic('close')}</button></div>
  <div class="db">${box ? `<div class="offb">${box}</div>` : ''}${autoNote()}${long}${rest ? `<div class="offl${opened ? ' opened' : ''}" ${lock ? 'inert' : ''}>${rest}</div>` : ''}</div>
  ${askT || askV ? `<p class="offs" aria-live="polite">${sum()}</p>` : ''}
  <div class="df"><button class="btn pri lg" data-ogo ${ready() && (st.t.size || every) ? '' : 'disabled'}>${ic('off')}Turn off</button><button class="btn out lg" data-oc>Cancel</button></div>`;
        $('.db', d).scrollTop = y;
        $('[data-x]', d).onclick = () => close(d);
        $('[data-oc]', d).onclick = () => close(d);
        $$('[data-ok]', d).forEach(b => b.onclick = () => {
            if (b.dataset.ok !== 'custom') {
                st.k = b.dataset.ok;
                draw();
                return;
            }
            openWhen(b.closest('.offt'), st.at, at => { st.k = 'custom'; st.at = at; draw(); $('[data-ok=custom]', d).focus({ preventScroll: true }); });
        });
        $$('[data-ov]', d).forEach(cb => cb.onchange = () => { const vi = +cb.dataset.ov; cb.checked ? st.v.add(vi) : st.v.delete(vi); draw(); });
        const oa = $('[data-ova]', d);
        if (oa) {
            const L = $$('[data-ov]', d), k = L.filter(x => x.checked).length;
            oa.indeterminate = k > 0 && k < L.length;
            oa.onchange = () => { st.v = new Set(oa.checked ? it.vars.map((_, i) => i) : []); draw(); };
        }
        if (askT)
            tgtWire(pc, st, d, draw);
        const go = $('[data-ogo]', d);
        if (go)
            go.onclick = () => {
                if (!ready()) {
                    draw();
                    return;
                }
                askOff(d);
            };
        if (fi > -1) {
            const f = $$('button,input', d)[fi];
            f && f.focus({ preventScroll: true });
        }
    }
    draw();
    d.tabIndex = -1;
    const f = timed ? d : $('[data-ogo]', d);
    setTimeout(() => f.isConnected && f.focus({ preventScroll: true }), 40);
}
function openWhen(from, at, onPick) {
    const day0 = x => { const y = new Date(x); y.setHours(0, 0, 0, 0); return y; };
    const slots = x => { const n = Date.now(), L = []; for (let m = 0; m < 1440; m += 30) {
        const y = day0(x);
        y.setMinutes(m);
        if (y > n)
            L.push(y);
    } return L; };
    const mins = x => x.getHours() * 60 + x.getMinutes();
    const first = () => slots(new Date()).length ? day0(new Date()) : addDays(day0(new Date()), 1);
    const on = (x, m) => { if (day0(x) < first())
        x = first(); const L = slots(x); return L.find(y => mins(y) >= m) || L[L.length - 1]; };
    let sel = on(at, mins(at)), view = new Date(sel.getFullYear(), sel.getMonth(), 1);
    const p = document.createElement('div');
    p.className = 'cal';
    p.setAttribute('role', 'dialog');
    p.setAttribute('aria-modal', 'true');
    p.setAttribute('aria-label', 'Choose date and time');
    const place = () => {
        const r = from.getBoundingClientRect(), w = Math.min(Math.max(r.width, 472), innerWidth - 16);
        p.style.setProperty('--w', w + 'px');
        p.style.setProperty('--x', Math.max(8, Math.min(r.right - w, innerWidth - w - 8)) + 'px');
        p.style.setProperty('--y', Math.max(8, Math.min(r.bottom + 8, innerHeight - p.offsetHeight - 8)) + 'px');
    };
    function draw(show) {
        const ae = p.contains(document.activeElement) ? document.activeElement : null, fk = ae && ['mv', 'day', 'tm', 'td'].find(k => k in ae.dataset);
        const ls = $('.cal-l', p), keep = ls && [ls.scrollTop, ls.scrollLeft, $('.cal-m', p).scrollTop], f = first(), now = new Date();
        const sum = `${sel.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}, ${fmtT(sel)}`, td = `<button type="button" class="btn out" data-td ${sameDay(f, now) ? '' : 'disabled'}>Today</button>`;
        const start = addDays(view, -((view.getDay() + 6) % 7));
        p.innerHTML = `<div class="cal-h"><h2>${sum}</h2>${td}<button class="ib" type="button" data-cx aria-label="Close">${ic('close')}</button></div>
  <div class="cal-b"><div class="cal-m">
    <div class="cal-n"><button type="button" data-mv="-1" aria-label="Previous month" ${view <= f ? 'disabled' : ''}>${ic('left')}</button><h5 aria-live="polite">${view.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</h5><button type="button" data-mv="1" aria-label="Next month">${ic('right')}</button></div>
    <div class="cal-g" role="group" aria-label="Date">${['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(x => `<span aria-hidden="true">${x}</span>`).join('')}${Array.from({ length: 42 }, (_, i) => {
            const x = addDays(start, i), me = sameDay(x, sel);
            return `<button type="button" data-day="${+x}" class="${x.getMonth() !== view.getMonth() ? 'nx' : ''} ${sameDay(x, now) ? 'now' : ''}" aria-pressed="${me}" aria-label="${x.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}${sameDay(x, now) ? ', today' : ''}" ${x < f ? 'disabled' : ''} ${me ? 'data-autofocus' : ''}>${x.getDate()}</button>`;
        }).join('')}</div></div>
    <div class="cal-t"><div><h5 id="calT">Back on at</h5><div class="cal-l" role="radiogroup" aria-labelledby="calT">${slots(sel).map(x => `<button type="button" role="radio" data-tm="${+x}" aria-checked="${+x === +sel}">${fmtT(x)}</button>`).join('')}</div></div></div></div>
  <div class="cal-f"><p aria-live="polite">${sum}</p>${td}<button type="button" class="btn out" data-cx>Cancel</button><button type="button" class="btn pri" data-ca>Apply</button></div>`;
        const l = $('.cal-l', p), t = $('[aria-checked=true]', l), m = $('.cal-m', p), me = $('[aria-pressed=true]', m);
        if (keep)
            m.scrollTop = keep[2];
        if (show) {
            l.scrollTop = t.offsetTop - l.offsetTop - (l.clientHeight - t.offsetHeight) / 2 + 16;
            l.scrollLeft = t.offsetLeft - l.offsetLeft - (l.clientWidth - t.offsetWidth) / 2;
        }
        else if (keep) {
            l.scrollTop = keep[0];
            l.scrollLeft = keep[1];
        }
        if (show && me) {
            const a = me.getBoundingClientRect(), b = m.getBoundingClientRect();
            if (a.bottom > b.bottom)
                m.scrollTop += a.bottom - b.bottom + 8;
            else if (a.top < b.top + 52)
                m.scrollTop -= b.top + 52 - a.top;
        }
        const pick = x => { sel = on(x, mins(sel)); view = new Date(sel.getFullYear(), sel.getMonth(), 1); draw(true); };
        $$('[data-mv]', p).forEach(b => b.onclick = () => { view = new Date(view.getFullYear(), view.getMonth() + +b.dataset.mv, 1); draw(); });
        $$('[data-day]', p).forEach(b => b.onclick = () => pick(new Date(+b.dataset.day)));
        $('.cal-g', p).onkeydown = e => {
            const n = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
            if (!n || !e.target.dataset.day)
                return;
            e.preventDefault();
            e.stopPropagation();
            const x = addDays(new Date(+e.target.dataset.day), n);
            if (x >= first())
                pick(x);
            $('[data-day][aria-pressed=true]', p).focus({ preventScroll: true });
        };
        $$('[data-tm]', p).forEach(b => b.onclick = () => { sel = new Date(+b.dataset.tm); draw(); });
        $$('[data-td]', p).forEach(b => b.onclick = () => pick(first()));
        $$('[data-cx]', p).forEach(b => b.onclick = () => close(p));
        $('[data-ca]', p).onclick = () => { if (sel <= Date.now()) {
            sel = on(sel, mins(sel));
            draw(true);
            return;
        } close(p); onPick(sel); };
        if (fk) {
            const n = fk === 'mv' ? $(`[data-mv="${ae.dataset.mv}"]`, p) : fk === 'td' ? $$('[data-td]', p).find(b => b.offsetWidth) : $(fk === 'day' ? '[data-day][aria-pressed=true]' : '[data-tm][aria-checked=true]', p);
            n && n.focus({ preventScroll: true });
        }
    }
    layer(p);
    stack[stack.length - 1].sc.classList.add('clear');
    draw(true);
    place();
    addEventListener('resize', place);
    p.onclose = () => removeEventListener('resize', place);
}
function openItem(items) {
    items = Array.isArray(items) ? items : [items];
    const bulk = items.length > 1, it = items[0], c = ch(), T = c.T;
    const st = { v: new Set(it.vars && !bulk ? it.vars.map((_, i) => i) : [0]), t: new Set(scopeT().map(t => t.id)), f: 'all', q: '' };
    const d = drawer('act');
    d.setAttribute('aria-label', bulk ? `${items.length} items` : it.name);
    const onl = c.id === 'online';
    const tState = t => tgtState(bulk ? null : it, t);
    function draw() {
        const multi = T.length > 1, fp = 'for';
        const sm = bulk ? null : summary(it, T);
        const counts = { all: T.length, on: 0, off: 0, partial: 0 };
        if (!bulk)
            for (const t of T)
                counts[tState(t).k]++;
        const y = $('.db', d) ? $('.db', d).scrollTop : 0;
        d.innerHTML = `<div class="dh"><div class="tt"><h2>${bulk ? plural(items.length, 'item') + ' selected' : esc(it.name)}</h2><p>${bulk ? 'Choose where to turn them off or on' : esc(it.cat) + ' · ' + esc(c.name)}</p></div>${bulk ? '' : `<button class="ib dref" data-refresh="${it.id}" aria-label="Refresh ${esc(it.name)}">${ic('refresh')}</button>`}<button class="ib" data-x aria-label="Close">${ic('close')}</button></div>
<div class="db">
  ${bulk ? '' : `<div class="dsec"><div class="dsum">${statusFull(it)}<div class="l">${multi ? `Across ${T.length} ${c.word}s: ${counts.on} on${counts.partial ? `, ${counts.partial} partly on` : ''}, ${counts.off} off.` : ''} ${it.changed ? `Last changed ${sameDay(it.changed, new Date()) ? 'today ' : ''}at ${fmtT(it.changed)}.` : ''}</div>${c.note ? `<div class="note">${ic('info')}<span>${esc(c.note)}</span></div>` : ''}${it.auto ? `<div class="note warn">${ic('box')}<span>This item follows live inventory. It turns ${it.auto === 'out' ? 'back on when stock is added' : 'off by itself when stock runs out'}, so it can't be changed here.</span></div>` : ''}</div></div>`}
  ${!bulk && it.vars ? `<div class="dsec"><h4>Variations<span class="r">Tick the ones to change</span></h4><div class="opts">${it.vars.map((vn, vi) => `<label class="opt"><input type="checkbox" class="ck" data-dv="${vi}" ${st.v.has(vi) ? 'checked' : ''} ${it.auto ? 'disabled' : ''}><span class="nm">${esc(vn)}</span>${pill(varK(it, vi, T))}</label>`).join('')}</div></div>` : ''}
  ${multi ? `<div class="dsec"><h4>${c.id === 'online' ? 'Integrations' : 'Areas'}<span class="r">${st.t.size} of ${T.length} ticked</span></h4>
    ${bulk ? '' : `<div class="toggle" role="group" aria-label="Show">${[['all', 'All'], ['on', 'On'], ['off', 'Off'], ['partial', 'Partly on']].filter(([k]) => k === 'all' || counts[k]).map(([k, l]) => `<button type="button" aria-pressed="${st.f === k}" data-tf="${k}">${l} <small>${counts[k]}</small></button>`).join('')}</div>`}
    ${tgtHTML(c, st, bulk ? null : it)}
  </div>` : ''}
</div>
<div class="df">${it.auto && !bulk ? `<button class="btn out lg" data-x2>Close</button>` : `<button class="btn out lg" data-doff ${!st.t.size || !st.v.size ? 'disabled' : ''}>${ic('off')}Turn off${multi ? ` ${fp} ${st.t.size}` : ''}</button><button class="btn pri lg" data-don ${!st.t.size || !st.v.size ? 'disabled' : ''}>${ic('on')}Turn on${multi ? ` ${fp} ${st.t.size}` : ''}</button>`}</div>`;
        $('[data-x]', d).onclick = () => close(d);
        const x2 = $('[data-x2]', d);
        if (x2)
            x2.onclick = () => close(d);
        $$('[data-dv]', d).forEach(cb => cb.onchange = () => { const vi = +cb.dataset.dv; cb.checked ? st.v.add(vi) : st.v.delete(vi); draw(); });
        $$('[data-tf]', d).forEach(b => b.onclick = () => { st.f = b.dataset.tf; draw(); });
        tgtWire(c, st, d, draw);
        $('.db', d).scrollTop = y;
        const go = val => {
            const vis = bulk || !it.vars ? null : [...st.v].sort();
            const tids = [...st.t];
            if (val === 'off') {
                const long = c.id === 'online';
                if (long)
                    close(d);
                openOff({ items: items.filter(i => !i.auto), auto: items.filter(i => i.auto).length, bulk, vis, tids, under: long ? null : d });
                return;
            }
            close(d);
            if (bulk) {
                S.sel.clear();
            }
            apply(items, vis, tids, val);
        };
        const off = $('[data-doff]', d), on = $('[data-don]', d);
        if (off)
            off.onclick = () => go('off');
        if (on)
            on.onclick = () => go('on');
    }
    draw();
}
let dd = null, ddFrom = null, sheet = null;
/** On a phone a menu comes up from the bottom instead of hanging off its button. */
function openSheet(btn, html, label) {
    const d = sheet = drawer('sheet');
    d.setAttribute('aria-label', label);
    d.innerHTML = `<div class="dh"><div class="tt"><h2>${esc(label)}</h2></div><button class="ib" type="button" data-x aria-label="Close">${ic('close')}</button></div><div class="db">${html}</div>`;
    $('[data-x]', d).onclick = () => close(d);
    d.onclose = () => { sheet = null; btn.setAttribute('aria-expanded', 'false'); };
    btn.setAttribute('aria-expanded', 'true');
    return d;
}
function closeDD() { if (sheet) close(sheet); if (dd) {
    dd.remove();
    dd = null;
    document.removeEventListener('mousedown', ddOut, true);
    if (ddFrom) {
        ddFrom.setAttribute('aria-expanded', 'false');
        ddFrom = null;
    }
} }
function ddOut(e) { if (dd && !dd.contains(e.target) && !(ddFrom && ddFrom.contains(e.target)))
    closeDD(); }
function openPop(btn, html, label, cls = '', gap = 6) {
    const again = dd && ddFrom === btn;
    closeDD();
    if (again)
        return null;
    if (phone.matches && /\bmenu\b/.test(cls))
        return openSheet(btn, html, label);
    dd = document.createElement('div');
    dd.className = 'vpop ' + cls;
    dd.setAttribute('role', 'dialog');
    dd.setAttribute('aria-label', label);
    dd.innerHTML = html;
    document.body.append(dd);
    const r = btn.getBoundingClientRect();
    const w = dd.offsetWidth, hgt = dd.offsetHeight;
    const left = Math.max(8, Math.min(innerWidth - w - 8, r.left)), up = r.bottom + gap + hgt > innerHeight - 8 && r.top > innerHeight - r.bottom;
    dd.style.maxHeight = (up ? r.top : innerHeight - r.bottom) - gap - 8 + 'px';
    dd.style.left = left + 'px';
    dd.style.top = (up ? r.top - dd.offsetHeight - gap : r.bottom + gap) + 'px';
    dd.classList.toggle('up', up);
    dd.style.setProperty('--cx', Math.round(r.left + Math.min(r.width, 48) / 2 - left) + 'px');
    ddFrom = btn;
    btn.setAttribute('aria-expanded', 'true');
    setTimeout(() => document.addEventListener('mousedown', ddOut, true), 0);
    return dd;
}
function openVars(btn, it) {
    const ks = it.vars.map((_, vi) => varK(it, vi));
    openPop(btn, `<div class="mini">${ks.map((k, vi) => `<button type="button" class="vb" data-open="${it.id}" aria-label="${esc(it.vars[vi])}: ${kinds[k]}"><i class="dot ${k}"></i>${esc(it.vars[vi])}</button>`).join('')}</div>
<p class="vt-hint">Tap a variation to turn it off or on.</p>`, `${it.name}: ${plural(it.vars.length, 'variation')}`, 'vtip', 10);
}
function openReason(btn, it) {
    openPop(btn, `<h5>Reason for turning off</h5>${whyList(it).map(([r, x]) => `<p>${esc(r)}${x ? `<small>${esc(x)}</small>` : ''}</p>`).join('')}`, `${it.name}: reason for turning off`, 'vtip rtip', 4);
}
function openStore() {
    const d = drawer();
    d.setAttribute('aria-label', 'Store On/Off');
    const sel = new Set();
    const draw = () => {
        const on = INT.filter(t => t.online).length;
        const selT = INT.filter(t => sel.has(t.id));
        const canOff = selT.some(t => t.online), canOn = selT.some(t => !t.online);
        d.innerHTML = `<div class="dh"><div class="tt"><h2>Store On/Off</h2><p>${on} of ${INT.length} stores are taking orders</p></div><button class="ib" data-x aria-label="Close">${ic('close')}</button></div>
<div class="db"><div class="dsec"><div class="note warn">${ic('store')}<span>Taking a store offline stops <b>all</b> orders from that integration, not just one item. To stop one item, use Off on the item.</span></div><div class="stup"><p>Check every store again and show its latest status.</p><button class="btn out" data-upall>${ic('refresh')}Update All Stores</button></div></div>
<div class="dsec stores">${[['Offline', INT.filter(t => !t.online)], ['Online', INT.filter(t => t.online)]].filter(([, a]) => a.length).map(([g, a]) => `<div class="grph">${g}<span class="c2">${a.length}</span></div>` + a.map(t => `<label class="lrow"><input type="checkbox" class="ck" data-s="${t.id}" ${sel.has(t.id) ? 'checked' : ''}><span class="nm">${esc(t.store || t.label)}${t.store ? `<small>${esc(t.agg)}</small>` : ''}${(x => !x ? '' : x.err ? `<small class="er">${esc(x.err)}</small>` : t.online ? '' : `<small>${esc(x.why)} · opens ${x.next}</small>`)(STINFO[t.label])}</span>${pill(t.online ? 'on' : 'off', t.online ? 'Online' : 'Offline')}</label>`).join('')).join('')}</div></div>
<div class="df"><button class="btn out lg" data-off ${canOff ? '' : 'disabled'}>Take offline</button><button class="btn pri lg" data-on ${canOn ? '' : 'disabled'}>Bring online</button></div>`;
        $('[data-x]', d).onclick = () => close(d);
        $$('[data-s]', d).forEach(cb => cb.onchange = () => { cb.checked ? sel.add(cb.dataset.s) : sel.delete(cb.dataset.s); const y = $('.db', d).scrollTop; draw(); $('.db', d).scrollTop = y; });
        $('[data-upall]', d).onclick = e => { const b = e.currentTarget; b.disabled = true; b.innerHTML = ic('loader', 'spin') + 'Updating…'; setTimeout(() => { if (!d.isConnected)
            return; draw(); toast('Store status updated', `${INT.filter(t => t.online).length} of ${INT.length} stores are taking orders.`); }, 1200); };
        $('[data-on]', d).onclick = () => { const n = selT.filter(t => !t.online); n.forEach(t => t.online = true); sel.clear(); draw(); render(); toast(`${plural(n.length, 'store')} back online`, 'Customers can order from them again.'); };
        $('[data-off]', d).onclick = () => {
            const n = selT.filter(t => t.online);
            let reason = '';
            const p = popup({ icon: 'warning', title: `Take ${plural(n.length, 'store')} offline?`, body: `<p>Customers on <b>${esc(n.length <= 2 ? n.map(t => t.label).join(' and ') : n.length + ' integrations')}</b> can't place any order until you bring ${n.length > 1 ? 'them' : 'it'} back online. Items keep their own On/Off.</p>
    <div><h4>Why are you going offline?</h4><div class="opts">${['Kitchen is closed', 'Too many orders right now', 'Staff not available', 'Inspection or emergency', 'Other reason'].map(r => `<label class="opt"><input type="radio" class="radio" name="why" value="${r}"><span class="nm">${r}</span></label>`).join('')}</div></div>`,
                sec: 'Keep online', pri: 'Choose a reason', onPri: () => { if (!reason)
                    return false; n.forEach(t => t.online = false); sel.clear(); draw(); render(); toast(`${plural(n.length, 'store')} taken offline`, `Reason: ${reason}. Bring ${n.length > 1 ? 'them' : 'it'} back from Store On/Off.`); } });
            const b = $('[data-pri]', p);
            b.disabled = true;
            $$('[name=why]', p).forEach(r => r.onchange = () => { reason = r.value; b.disabled = false; b.textContent = `Take ${plural(n.length, 'store')} offline`; });
        };
    };
    draw();
}
function openSched(name) {
    const today = new Date().getDay();
    const sn = schedNow();
    popup({ icon: null, title: `Availability schedule: ${name}`, body: `<p>${esc(name)} shows to customers only at these times. Outside them it's hidden, even if its items are on. ${sn.on ? `<b>Showing now</b>, until ${t12(sn.till)}.` : '<b>Scheduled time off now.</b>'}</p>
<table class="sched-t"><thead><tr><th>Day</th><th>Shows from – to</th></tr></thead><tbody>${SCHED.map(([d, sl], i) => `<tr class="${i === today ? 'today' : ''}"><td>${d}${i === today ? ' · today' : ''}</td><td><div class="tm">${sl.map(([a, b]) => `<span class="vc">${ic('clock')}${t12(a)} – ${t12(b)}</span>`).join('')}</div></td></tr>`).join('')}</tbody></table>
<p class="qhint">Availability schedules are set in the menu, not here.</p>`, sec: null, pri: 'Done' });
}
function openQS(editId) {
    const d = drawer();
    d.setAttribute('aria-label', 'Quick sections');
    const list = () => {
        d.innerHTML = `<div class="dh"><div class="tt"><h2>Quick sections</h2><p>Groups of items you turn off or on together</p></div><button class="ib" data-x aria-label="Close">${ic('close')}</button></div>
<div class="db"><div class="dsec"><div class="note">${ic('bolt')}<span>Make a group like “Power cut” or “Peak hour” with items from any category. It shows under Quick sections, where one switch changes every item in it.</span></div></div>
  <div class="qtwrap"><table class="qtable"><thead><tr><th>Name</th><th>Items</th><th>Show</th><th></th></tr></thead><tbody>${QS.map(g => { const its = allItems().filter(i => g.ids.includes(i.id)); return `<tr><td class="nm">${esc(g.name)}</td><td><span>${plural(its.length, 'item')}</span><div class="it">${esc(its.slice(0, 2).map(i => i.name).join(', '))}${its.length > 2 ? '…' : ''}</div></td><td><button class="sw s" role="switch" aria-checked="${g.active}" data-act="${g.id}" aria-label="Show ${esc(g.name)} under Quick sections" data-tip="Shown under Quick sections when on"><i></i></button></td><td><div class="qacts"><button class="ib" data-ed="${g.id}" aria-label="Edit ${esc(g.name)}">${ic('edit')}</button><button class="ib qdel" data-del="${g.id}" aria-label="Delete ${esc(g.name)}">${ic('trash')}</button></div></td></tr>`; }).join('')}</tbody></table></div></div>
<div class="df"><button class="btn pri lg" data-add>${ic('add')}New quick section</button><button class="btn out lg" data-c>Close</button></div>`;
        $('[data-x]', d).onclick = () => close(d);
        $('[data-c]', d).onclick = () => close(d);
        $$('[data-act]', d).forEach(b => b.onclick = () => { const g = QS.find(x => x.id === b.dataset.act); g.active = !g.active; if (!g.active && S.qs === g.id)
            S.qs = null; list(); render(); });
        $$('[data-ed]', d).forEach(b => b.onclick = () => form(QS.find(x => x.id === b.dataset.ed)));
        $$('[data-del]', d).forEach(b => b.onclick = () => {
            const g = QS.find(x => x.id === b.dataset.del);
            if (!g)
                return;
            const n = allItems().filter(i => g.ids.includes(i.id)).length;
            popup({ icon: 'delete', title: `Delete quick section “${g.name}”?`, body: `<p>It goes from Quick Sections for good. Its ${plural(n, 'item')} ${n === 1 ? 'stays in its category' : 'stay in their categories'}, on or off as ${n === 1 ? 'it is' : 'they are'} now.</p>`, sec: 'Cancel', pri: 'Delete', danger: true, onPri: () => {
                    const k = QS.indexOf(g);
                    if (k > -1)
                        QS.splice(k, 1);
                    if (S.qs === g.id)
                        S.qs = null;
                    list();
                    render();
                    toast(`Quick section “${g.name}” deleted`, `${plural(n, 'item')} unchanged.`);
                } });
        });
        $('[data-add]', d).onclick = () => form(null);
    };
    const form = g => {
        const f = { name: g ? g.name : '', ids: new Set(g ? g.ids : []), open: new Set(), q: '', step: g ? 2 : 1 };
        const src = DB['online/items'];
        const head = () => `<div class="dh"><button class="ib" data-back aria-label="${f.step === 2 && !g ? 'Back to choosing items' : (f.step === 1 && g ? 'Back to the name' : 'Back to quick sections')}">${ic('arrow-left')}</button><div class="tt"><h2>${g ? 'Edit quick section' : 'New quick section'}</h2><p>Step ${f.step} of 2 · ${f.step === 1 ? 'Choose items' : 'Name it'}</p></div><button class="ib" data-x aria-label="Close">${ic('close')}</button></div><div class="qsteps" aria-hidden="true"><i class="on"></i><i class="${f.step === 2 ? 'on' : ''}"></i></div>`;
        const selected = () => src.flatMap(c => c.items).filter(i => f.ids.has(i.id));
        const toStep = n => { f.step = n; f.q = ''; draw(); $('.db', d).scrollTop = 0; if (n === 2) {
            const nm = $('[data-name]', d);
            nm.focus();
            nm.setSelectionRange(nm.value.length, nm.value.length);
        } };
        const save = () => { if (!(f.name.trim() && f.ids.size))
            return; if (g) {
            g.name = f.name.trim();
            g.ids = [...f.ids];
        }
        else
            QS.push({ id: 'q' + (uid++), name: f.name.trim(), active: true, ids: [...f.ids] }); list(); render(); toast(`Quick section “${f.name.trim()}” saved`, `${plural(f.ids.size, 'item')}. Find it under Quick sections.`); };
        const draw = () => {
            const sel = selected();
            if (f.step === 2) {
                d.innerHTML = `${head()}
    <div class="db"><div class="field"><fieldset><legend>Quick section name</legend></fieldset><input data-name value="${esc(f.name)}" placeholder="For example, Power cut" aria-label="Quick section name" maxlength="40"></div>
      <p class="qhint">It shows under Quick Sections in the left panel, where one Off | On changes every item in it.</p>
      <div class="dsec qsum"><h4>${plural(sel.length, 'item')} in this quick section<button class="btn out sm r" data-edititems>${ic('edit')}Edit items</button></h4>
        <div class="selchips">${sel.map(i => `<span class="schip ro">${esc(i.name)}</span>`).join('')}</div></div></div>
    <div class="df"><button class="btn pri lg" data-save ${f.name.trim() && f.ids.size ? '' : 'disabled'}>Save</button><button class="btn out lg" data-back2>${g ? 'Cancel' : 'Back'}</button></div>`;
                $('[data-x]', d).onclick = () => close(d);
                $('[data-back]', d).onclick = () => g ? list() : toStep(1);
                $('[data-back2]', d).onclick = () => g ? list() : toStep(1);
                $('[data-edititems]', d).onclick = () => toStep(1);
                const nm = $('[data-name]', d);
                nm.oninput = () => { f.name = nm.value; $('[data-save]', d).disabled = !(f.name.trim() && f.ids.size); };
                nm.onkeydown = e => { if (e.key === 'Enter') {
                    e.preventDefault();
                    save();
                } };
                $('[data-save]', d).onclick = save;
                return;
            }
            const q = f.q.toLowerCase();
            d.innerHTML = `${head()}
  <div class="db"><div class="dsec"><h4>Pick the items to turn off or on together</h4><label class="search">${ic('search')}<input data-iq placeholder="Search items" value="${esc(f.q)}" aria-label="Search items"></label>
    ${sel.length ? `<div class="selchips">${sel.slice(0, f.allSel ? sel.length : 6).map(i => `<span class="schip">${esc(i.name)}<button data-rm="${i.id}" aria-label="Remove ${esc(i.name)}">${ic('close')}</button></span>`).join('')}${sel.length > 6 ? `<button class="schip more" data-moresel aria-expanded="${!!f.allSel}">${f.allSel ? 'Show fewer' : `+${sel.length - 6} more`}</button>` : ''}</div>` : ''}</div>
    ${src.map(c => {
                const its = c.items.filter(i => !q || i.name.toLowerCase().includes(q));
                if (!its.length)
                    return '';
                const n = c.items.filter(i => f.ids.has(i.id)).length;
                const open = q || f.open.has(c.key);
                return `<div class="cat"><div class="cath"><input type="checkbox" class="ck" data-cc="${c.key}" ${n === c.items.length ? 'checked' : ''} aria-label="Select all in ${esc(c.name)}"><span class="nm">${esc(c.name)}</span><span class="cnt">${n ? `${n} of ` : ''}${c.items.length}</span><button class="ib" data-tog="${c.key}" aria-expanded="${!!open}" aria-label="${open ? 'Hide' : 'Show'} items in ${esc(c.name)}">${ic(open ? 'up' : 'down')}</button></div>${open ? its.map(i => `<label class="lrow"><input type="checkbox" class="ck" data-ii="${i.id}" ${f.ids.has(i.id) ? 'checked' : ''}><span class="nm">${esc(i.name)}</span></label>`).join('') : ''}</div>`;
            }).join('')}
  </div>
  <div class="df"><button class="btn pri lg" data-next ${f.ids.size ? '' : 'disabled'}>${f.ids.size ? `Next · ${plural(f.ids.size, 'item')}` : 'Next'}${ic('arrow-right')}</button><button class="btn out lg" data-cancel1>${g ? 'Back' : 'Cancel'}</button></div>`;
            $('[data-x]', d).onclick = () => close(d);
            $('[data-back]', d).onclick = () => g ? toStep(2) : list();
            $('[data-cancel1]', d).onclick = () => g ? toStep(2) : list();
            $('[data-next]', d).onclick = () => { if (f.ids.size)
                toStep(2); };
            const iq = $('[data-iq]', d);
            iq.oninput = () => { f.q = iq.value; const p = iq.selectionStart; const sy = $('.db', d).scrollTop; draw(); const n = $('[data-iq]', d); n.focus(); n.setSelectionRange(p, p); $('.db', d).scrollTop = sy; };
            const keep = fn => () => { const sy = $('.db', d).scrollTop; fn(); draw(); $('.db', d).scrollTop = sy; };
            $$('[data-tog]', d).forEach(b => b.onclick = keep(() => { const k = b.dataset.tog; f.open.has(k) ? f.open.delete(k) : f.open.add(k); }));
            $$('[data-cc]', d).forEach(cb => { const c = src.find(x => x.key === cb.dataset.cc); const n = c.items.filter(i => f.ids.has(i.id)).length; cb.indeterminate = n > 0 && n < c.items.length; cb.onchange = keep(() => c.items.forEach(i => cb.checked ? f.ids.add(i.id) : f.ids.delete(i.id))); });
            $$('[data-ii]', d).forEach(cb => cb.onchange = keep(() => cb.checked ? f.ids.add(cb.dataset.ii) : f.ids.delete(cb.dataset.ii)));
            $$('[data-rm]', d).forEach(b => b.onclick = keep(() => f.ids.delete(b.dataset.rm)));
            const ms = $('[data-moresel]', d);
            if (ms)
                ms.onclick = keep(() => { f.allSel = !f.allSel; });
        };
        draw();
    };
    if (editId === 'new')
        form(null);
    else if (editId)
        form(QS.find(x => x.id === editId));
    else
        list();
}
const ZERR = { 'Delhi Darbar 2': 'demo-1002', 'Delhi Darbar 3': 'demo-1003' };
const SWOUT = ['Delhi Darbar'];
const TAXES = ['2.5% SGST', '2.5% CGST'];
const LG = { swg: { type: 'both', radius: '', min: '25', max: '35', avg: '30', charge: '10', tax: new Set(TAXES) } };
function openLogistics() {
    const d = drawer();
    d.setAttribute('aria-label', 'Logistics details');
    const Z = INT.filter(t => t.agg === 'zomato'), okZ = Z.filter(t => !ZERR[t.store]);
    const head = (title, sub, back) => `<div class="dh">${back ? `<button class="ib" data-lgback aria-label="Back to logistics">${ic('arrow-left')}</button>` : ''}<div class="tt"><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div><button class="ib" data-x aria-label="Close">${ic('close')}</button></div>`;
    const wire = () => { $('[data-x]', d).onclick = () => close(d); const b = $('[data-lgback]', d); if (b)
        b.onclick = home; const c = $('[data-lgback2]', d); if (c)
        c.onclick = home; };
    const seg = (k, cur, opts, label) => `<div class="vseg" role="radiogroup" aria-label="${label}">${opts.map(([v, l]) => `<button type="button" role="radio" aria-checked="${cur === v}" class="${cur === v ? 'cur' : ''}" data-sk2="${k}" data-v="${v}">${l}</button>`).join('')}</div>`;
    function home() {
        const card = (key, agg, name, txt) => `<button type="button" class="lgc lgbtn" data-lgo="${key}"><span class="lgh"><img class="ilogo" src="assets/logos/agg-${agg}.svg" alt="">${name}${ic('right', 'go')}</span><span class="lgt">${txt}</span></button>`;
        d.innerHTML = `${head('Logistics details')}
  <div class="db"><div class="lgl">${card('zomato', 'zomato', 'Zomato Logistics', 'Zomato Logistics allows you to easily check the current status of zomato delivery and self-delivery integration.')}${card('swiggy', 'swiggy', 'Swiggy Self Delivery', 'Take control of your delivery operations with Swiggy Self Delivery! Our intuitive polygon and PSLA configuration will have you set up and managing your own delivery network in no time.')}</div></div>
  <div class="df"><button class="btn out lg" data-c>Close</button></div>`;
        wire();
        $('[data-c]', d).onclick = () => close(d);
        $$('[data-lgo]', d).forEach(b => b.onclick = () => b.dataset.lgo === 'zomato' ? zomato() : swiggy());
    }
    function zomato() {
        const f = { mode: 'open', rev: 'no', cust: '', why: '', sel: new Set(okZ.map(t => t.id)) };
        const draw = () => {
            const y = $('.db', d) ? $('.db', d).scrollTop : 0, n = f.sel.size, badC = f.rev === 'custom' && !(+f.cust > 0);
            d.innerHTML = `${head('Zomato Logistics', 'Open or close self delivery for your zomato stores', true)}
    <div class="db"><div class="lform">
      <div><h4>Self delivery</h4>${seg('mode', f.mode, [['open', 'Open for Self Delivery'], ['close', 'Close for Self Delivery']], 'Self delivery')}</div>
      <div><h4>Go back to the earlier status after</h4>${seg('rev', f.rev, [['no', 'Never'], ['30', '30 min'], ['60', '1 hour'], ['120', '2 hours'], ['custom', 'Custom']], 'Go back after')}
        ${f.rev === 'custom' ? `<div class="field ${badC && f.cust !== '' ? 'bad' : ''}"><fieldset><legend>Minutes</legend></fieldset><input data-cust inputmode="numeric" value="${esc(f.cust)}" aria-label="Minutes"><span class="u">min</span></div>` : ''}</div>
      <div><h4>Reason</h4><textarea data-why placeholder="For example, our riders are not available" aria-label="Reason">${esc(f.why)}</textarea></div>
      <div><h4>Stores</h4><div class="grp">
        <label class="lrow"><input type="checkbox" class="ck" data-zall ${n === okZ.length ? 'checked' : ''}><span class="nm">All ${okZ.length} connected stores</span></label>
        ${okZ.concat(Z.filter(t => ZERR[t.store])).map(t => { const er = ZERR[t.store]; return `<label class="lrow ${er ? 'dis' : ''}"><input type="checkbox" class="ck" data-z="${t.id}" ${f.sel.has(t.id) ? 'checked' : ''} ${er ? 'disabled' : ''}><span class="lg">${logoHTML('zomato')}</span><span class="nm">${esc(t.store || 'zomato')}${er ? `<small class="er">No Zomato restaurant is mapped with Outlet Id: ${er}</small>` : ''}</span></label>`; }).join('')}</div></div>
    </div></div>
    <div class="df"><button class="btn pri lg" data-zsave ${n && !badC ? '' : 'disabled'}>${n ? `Save for ${plural(n, 'store')}` : 'Save'}</button><button class="btn out lg" data-lgback2>Cancel</button></div>`;
            wire();
            $('.db', d).scrollTop = y;
            const all = $('[data-zall]', d);
            all.indeterminate = n > 0 && n < okZ.length;
            all.onchange = () => { f.sel = new Set(all.checked ? okZ.map(t => t.id) : []); draw(); };
            $$('[data-z]', d).forEach(c => c.onchange = () => { c.checked ? f.sel.add(c.dataset.z) : f.sel.delete(c.dataset.z); draw(); });
            $$('[data-sk2]', d).forEach(b => b.onclick = () => { f[b.dataset.sk2] = b.dataset.v; draw(); if (f.rev === 'custom' && b.dataset.v === 'custom')
                $('[data-cust]', d).focus(); });
            $('[data-why]', d).oninput = e => f.why = e.target.value;
            const c = $('[data-cust]', d);
            if (c)
                c.oninput = () => { f.cust = c.value.replace(/\D/g, ''); const p = c.selectionStart; draw(); const c2 = $('[data-cust]', d); c2.focus(); c2.setSelectionRange(p, p); };
            $('[data-zsave]', d).onclick = () => { const m = f.rev === 'no' ? 0 : f.rev === 'custom' ? +f.cust : +f.rev; home(); toast(`Self delivery ${f.mode === 'open' ? 'opened' : 'closed'} on ${plural(n, 'zomato store')}`, m ? `Goes back by itself in ${m % 60 === 0 ? plural(m / 60, 'hour') : plural(m, 'minute')}.` : 'It stays this way until you change it.'); };
        };
        draw();
    }
    function swiggy() {
        const f = { ...LG.swg, tax: new Set(LG.swg.tax), tried: false };
        const TYPES = [['both', 'Send delivery radius and PSLA data'], ['psla', 'Send only PSLA data'], ['charge', 'Update Delivery Charge']];
        const draw = () => {
            const y = $('.db', d) ? $('.db', d).scrollTop : 0, num = k => +f[k] > 0, time = f.type !== 'charge';
            const order = num('min') && num('avg') && num('max') && !(+f.min <= +f.avg && +f.avg <= +f.max);
            const need = f.type === 'both' ? ['radius', 'min', 'max', 'avg'] : time ? ['min', 'max', 'avg'] : ['charge'];
            const miss = need.filter(k => !num(k)), ok = !miss.length && !(time && order) && (time || f.tax.size);
            const fld = (k, l, u) => `<div class="field ${(f.tried && miss.includes(k)) || (order && time && k !== 'radius') ? 'bad' : ''}"><fieldset><legend>${l}</legend></fieldset><input data-fk="${k}" inputmode="decimal" value="${esc(f[k])}" aria-label="${l}"><span class="u">${u}</span></div>`;
            d.innerHTML = `${head('Swiggy Self Delivery', 'Send your delivery settings to Swiggy', true)}
    <div class="db"><div class="lform">
      <div><h4>Outlet</h4>${SWOUT.map(o => `<div class="sone">${logoHTML('swiggy')}${o}</div>`).join('')}</div>
      <div><h4>Request type</h4><div class="opts">${TYPES.map(([v, l]) => `<label class="opt"><input type="radio" class="radio" name="swt" value="${v}" ${f.type === v ? 'checked' : ''}><span class="nm">${l}</span></label>`).join('')}</div></div>
      ${time ? `<div>${f.type === 'both' ? `<h4>Delivery radius</h4>${fld('radius', 'Delivery Radius', 'km')}<h4 class="next">Preparation time (PSLA)</h4>` : '<h4>Preparation time (PSLA)</h4>'}
        <div class="two">${fld('min', 'Min. Preparation Time', 'min')}${fld('max', 'Max. Preparation Time', 'min')}${fld('avg', 'Avg. Preparation Time', 'min')}</div>
        ${order ? '<p class="err">The average must be between the minimum and the maximum.</p>' : '<p class="qhint">The average is also used as the delivery time when Swiggy gets no ETA.</p>'}</div>`
                : `<div><h4>Delivery charge</h4>${fld('charge', 'Delivery Charge', '₹')}<h4 class="next">Tax on delivery charge</h4><div class="taxes">${TAXES.map(t => `<button type="button" class="fchip ${f.tax.has(t) ? 'cur' : ''}" data-tax="${t}" aria-pressed="${f.tax.has(t)}">${f.tax.has(t) ? ic('check') : ''}${t}</button>`).join('')}</div>${f.tax.size ? '' : '<p class="err">Pick at least one tax.</p>'}</div>`}
    </div></div>
    <div class="df"><button class="btn pri lg" data-ssave>Save Changes</button><button class="btn out lg" data-lgback2>Cancel</button></div>`;
            wire();
            $('.db', d).scrollTop = y;
            $$('[name=swt]', d).forEach(r => r.onchange = () => { f.type = r.value; f.tried = false; draw(); });
            $$('[data-tax]', d).forEach(b => b.onclick = () => { const t = b.dataset.tax; f.tax.has(t) ? f.tax.delete(t) : f.tax.add(t); draw(); });
            $$('[data-fk]', d).forEach(i => i.oninput = () => { const k = i.dataset.fk; f[k] = i.value.replace(/[^\d.]/g, ''); const p = i.selectionStart; draw(); const n = $(`[data-fk="${k}"]`, d); n.focus(); n.setSelectionRange(p, p); });
            $('[data-ssave]', d).onclick = () => { if (!ok) {
                f.tried = true;
                draw();
                const b = $('.field.bad input', d);
                if (b)
                    b.focus();
                return;
            } LG.swg = { ...f }; home(); toast(f.type === 'charge' ? 'Delivery charge sent to Swiggy' : 'Delivery settings sent to Swiggy', `${SWOUT[0]}: ${f.type === 'charge' ? `₹${f.charge} + ${[...f.tax].join(', ')}` : `${f.type === 'both' ? `${f.radius} km, ` : ''}${f.min} to ${f.max} min`}.`); };
        };
        draw();
    }
    home();
}
function openStoreMenu(btn) {
    const p = openPop(btn, [['store', 'Store On/Off', 'store'], ['sort', 'Sort Stores', 'sort']].map(([k, l, i]) => `<button class="menu-i" type="button" data-stact="${k}">${ic(i)}${l}</button>`).join(''), 'Stores', 'menu');
    if (p)
        $$('[data-stact]', p).forEach(x => x.onclick = () => { closeDD(); x.dataset.stact === 'sort' ? openSort() : openStore(); });
}
function openSort() {
    const d = drawer();
    d.setAttribute('aria-label', 'Sort stores');
    const was = S.ch;
    S.ch = 'online';
    const grp = tabGroups();
    S.ch = was;
    const start = grp.map(g => g.key), G = Object.fromEntries(grp.map(g => [g.key, g]));
    let o = [...start], from = null;
    const draw = focus => {
        const y = $('.db', d) ? $('.db', d).scrollTop : 0, ch0 = o.join() !== start.join();
        d.innerHTML = `<div class="dh"><div class="tt"><h2>Sort Stores</h2><p>${S.ch === 'online' ? 'The tabs above the list' : 'The tabs under Online'} follow this order</p></div><button class="ib" data-x aria-label="Close">${ic('close')}</button></div>
  <div class="db">${o.map((k, i) => `<div class="srow" draggable="true" data-i="${i}">${ic('grip', 'grip')}<span class="no">${i + 1}</span>${logoHTML(k)}<span class="nm">${esc(G[k].label)}${G[k].T.length > 1 ? `<small>${G[k].T.length} stores</small>` : ''}</span><button class="ib" data-up="${i}" ${i ? '' : 'disabled'} aria-label="Move ${esc(G[k].label)} up">${ic('arrow-up')}</button><button class="ib" data-dn="${i}" ${i < o.length - 1 ? '' : 'disabled'} aria-label="Move ${esc(G[k].label)} down">${ic('arrow-down')}</button></div>`).join('')}</div>
  <div class="df"><button class="btn pri lg" data-save ${ch0 ? '' : 'disabled'}>Save Changes</button><button class="btn out lg" data-c>Cancel</button></div>`;
        $('.db', d).scrollTop = y;
        $('[data-x]', d).onclick = $('[data-c]', d).onclick = () => close(d);
        const move = (a, b) => { const [x] = o.splice(a, 1); o.splice(b, 0, x); };
        $$('[data-up]', d).forEach(b => b.onclick = () => { const i = +b.dataset.up; move(i, i - 1); draw(`[data-up="${i - 1}"]`); });
        $$('[data-dn]', d).forEach(b => b.onclick = () => { const i = +b.dataset.dn; move(i, i + 1); draw(`[data-dn="${i + 1}"]`); });
        $$('.srow', d).forEach(r => { r.ondragstart = e => { from = +r.dataset.i; r.classList.add('drag'); e.dataTransfer.effectAllowed = 'move'; }; r.ondragover = e => { e.preventDefault(); r.classList.add('over'); }; r.ondragleave = () => r.classList.remove('over'); r.ondrop = e => { e.preventDefault(); if (from !== null && from !== +r.dataset.i) {
            move(from, +r.dataset.i);
        } from = null; draw(); }; r.ondragend = () => { from = null; draw(); }; });
        $('[data-save]', d).onclick = () => { S.order = o; S.tsx = 0; close(d); render(); toast('Store order saved', `${G[o[0]].label} is first, then ${G[o[1]].label}.`); };
        if (focus) {
            let f = $(focus, d);
            if (f && f.disabled)
                f = f.parentElement.querySelector('.ib:not(:disabled)');
            f && f.focus({ preventScroll: true });
        }
    };
    draw();
}
function toast(title, sub, _, kind = 'ok') {
    const t = document.createElement('div');
    t.className = 'toast ' + kind;
    t.innerHTML = `${ic(kind === 'info' ? 'info' : 'on')}<div class="tx"><b>${esc(title)}</b>${sub ? `<p>${esc(sub)}</p>` : ''}</div><button class="ib" type="button" aria-label="Dismiss">${ic('close')}</button>`;
    const box = $('#toasts');
    box.append(t);
    let gone = false;
    const kill = () => { if (gone) return; gone = true; t.classList.add('out'); setTimeout(() => t.remove(), 200); };
    $('button', t).onclick = kill;
    setTimeout(kill, 4500);
    while (box.children.length > 3) box.firstChild.remove();
}
