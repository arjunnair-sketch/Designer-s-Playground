/* What is on, what is off, and what each action changes. No drawing here. */
const S = { ch: 'online', mode: 'items', q: '', f: 'all', qs: null, sel: new Set(), scope: { online: null, offline: null }, activeCat: null, alert: 'paneer', qsOpen: false, order: null, tsx: 0 };
const ch = () => CH.find(c => c.id === S.ch);
const dbMode = () => S.mode === 'addons' ? 'addons' : 'items';
const cats = () => DB[S.ch + '/' + dbMode()] || [];
const allItems = () => cats().flatMap(c => c.items);
const scopeT = () => { const c = ch(), sc = S.scope[c.id]; return sc ? c.T.filter(t => sc.has(t.id)) : c.T; };
const nv = it => it.vars ? it.vars.length : 1;
const cell = (it, vi, tid) => it.s[vi + '|' + tid] || 'on';
const eff = v => v === 'off' || v === 'q-off' ? 'off' : 'on';
const tlabel = t => t.label;
const listT = (arr, T) => arr.length <= 2 ? arr.map(tlabel).join(' and ') : `${arr.length} of ${T.length} ${ch().word}s`;
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const fmtBack = d => { const n = new Date(); return d.nbd ? 'next business day' : `${sameDay(d, n) ? '' : sameDay(d, addDays(n, 1)) ? 'tomorrow ' : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', ...(d - n > 28e9 ? { year: 'numeric' } : {}) }) + ' '}at ${fmtT(d)}`; };
function backInfo(it, T = scopeT()) {
    const L = [];
    let none = 0;
    for (let vi = 0; vi < nv(it); vi++)
        for (const t of T) {
            const k = vi + '|' + t.id;
            if (eff(cell(it, vi, t.id)) === 'off')
                it.b[k] ? L.push(it.b[k]) : none++;
        }
    if (!L.length)
        return '';
    const first = L.reduce((a, b) => b < a ? b : a), same = !none && L.every(b => fmtBack(b) === fmtBack(first));
    return `${same ? 'Back on' : 'Some back on'} ${fmtBack(first)}`;
}
function whyInfo(it, T = scopeT()) {
    const L = new Set();
    for (let vi = 0; vi < nv(it); vi++)
        for (const t of T) {
            const k = vi + '|' + t.id;
            if (it.y[k] && eff(cell(it, vi, t.id)) === 'off')
                L.add(it.y[k]);
        }
    const a = [...L];
    return a.length > 2 ? `${a.slice(0, 2).join(', ')} and ${a.length - 2} more` : a.join(' and ');
}
function whyList(it, T = scopeT()) {
    const m = new Map();
    let none = 0;
    for (let vi = 0; vi < nv(it); vi++)
        for (const t of T) {
            if (eff(cell(it, vi, t.id)) !== 'off')
                continue;
            const r = it.y[vi + '|' + t.id];
            if (!r) {
                none++;
                continue;
            }
            if (!m.has(r))
                m.set(r, new Map());
            const by = m.get(r);
            if (!by.has(vi))
                by.set(vi, []);
            by.get(vi).push(t);
        }
    return [...m].map(([r, by]) => {
        if (m.size === 1 && !none)
            return [r, ''];
        const G = new Map();
        for (const [vi, a] of by) {
            const k = a.map(t => t.id).join();
            if (!G.has(k))
                G.set(k, { a, v: [] });
            G.get(k).v.push(vi);
        }
        const x = [...G.values()].map(({ a, v }) => [it.vars && v.length < nv(it) ? andList(v.map(i => it.vars[i])) : '', T.length < 2 ? '' : a.length === T.length ? `all ${T.length} ${ch().word}s` : listT(a, T)].filter(Boolean).join(', ')).filter(Boolean).join(' · ');
        return [r, x.charAt(0).toUpperCase() + x.slice(1)];
    });
}
const syncBack = it => { const L = Object.keys(it.b).filter(k => it.s[k] && eff(it.s[k]) === 'off').map(k => it.b[k]); it.backAt = L.length ? L.reduce((a, b) => b < a ? b : a) : null; };
const andList = a => a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
const LOGO = { zomato: 'zomato', swiggy: 'swiggy', ubereats: 'ubereats', magicpin: 'magicpin', talabat: 'talabat', careem: 'careem' };
const DISP = { ubereats: 'Uber Eats' };
function odot(off, n) { const k = !off ? 'live' : off < n ? 'part' : ''; return `<span class="od ${k}" role="img" aria-label="${!off ? 'Online' : off < n ? 'Some stores offline' : 'Offline'}"></span>`; }
const logoHTML = agg => `<img class="ilogo" src="assets/logos/agg-${LOGO[agg] || 'generic'}.svg" alt="">`;
function tabGroups() {
    const c = ch();
    if (c.id !== 'online')
        return c.T.map(t => ({ key: t.id, label: t.label, T: [t] }));
    const m = new Map();
    for (const t of c.T) {
        if (!m.has(t.agg))
            m.set(t.agg, []);
        m.get(t.agg).push(t);
    }
    const first = ['zomato', 'swiggy', 'ubereats', 'magicpin', 'talabat', 'careem', 'Eazy Diner', 'ewards', 'jungleworks'];
    return [...m.entries()].map(([agg, T], i) => ({ key: agg, label: DISP[agg] || agg, T, o: first.includes(agg) ? first.indexOf(agg) : 10 + i })).sort((a, b) => S.order ? S.order.indexOf(a.key) - S.order.indexOf(b.key) : a.o - b.o);
}
function selGroup() { const sc = S.scope[S.ch]; if (!sc)
    return null; return tabGroups().find(g => [...sc].every(id => g.T.some(t => t.id === id))) || null; }
function summary(it, T = scopeT()) {
    const c = ch();
    let on = 0, off = 0;
    const q = [];
    for (let vi = 0; vi < nv(it); vi++)
        for (const t of T) {
            const x = cell(it, vi, t.id);
            if (eff(x) === 'on')
                on++;
            else
                off++;
            if (x[0] === 'q')
                q.push([vi, t]);
        }
    const k = off === 0 ? 'on' : on === 0 ? 'off' : 'partial';
    let why = '';
    if (k === 'partial') {
        const offSets = [...Array(nv(it)).keys()].map(vi => T.filter(t => eff(cell(it, vi, t.id)) === 'off'));
        const same = offSets.every(a => a.length === offSets[0].length && a.every((t, j) => t === offSets[0][j]));
        if (!it.vars || same)
            why = `Off ${c.prep} ${listT(offSets[0], T)}`;
        else
            why = offSets.map((a, vi) => !a.length ? '' : a.length === T.length ? `${it.vars[vi]} is off` : `${it.vars[vi]} is off ${c.prep} ${listT(a, T)}`).filter(Boolean).join(' · ');
    }
    return { k, on, off, q, why };
}
const varK = (it, vi, T = scopeT()) => { let on = 0; for (const t of T)
    if (eff(cell(it, vi, t.id)) === 'on')
        on++; return on === T.length ? 'on' : on === 0 ? 'off' : 'partial'; };
const itemState = it => { const k = summary(it).k; return k === 'partial' ? '' : k; };
const nounOf = () => S.mode === 'addons' ? 'add-on' : 'item';
function inSearch(it) { const q = S.q.trim().toLowerCase(); return !q || it.name.toLowerCase().includes(q) || (it.od || '').toLowerCase().includes(q); }
function inQS(it) { return !S.qs || QS.find(g => g.id === S.qs).ids.includes(it.id); }
function matches(it) { return inSearch(it) && inQS(it) && passF(it, S.f); }
function passF(it, f) {
    if (f === 'all')
        return true;
    const sm = summary(it);
    if (f === 'on' || f === 'off' || f === 'partial')
        return sm.k === f;
    if (f === 'queued')
        return sm.q.length > 0;
    if (f === 'sched')
        return sm.k !== 'on' && !it.auto && !!backInfo(it);
    if (f === 'today')
        return it.changed && sameDay(it.changed, new Date());
    if (f === 'paneer')
        return it.uses.includes('paneer');
    return true;
}
function sections() {
    if (S.qs) {
        const g = QS.find(x => x.id === S.qs);
        const items = allItems().filter(i => g.ids.includes(i.id) && matches(i));
        return [{ key: 'qs-' + g.id, name: g.name, qs: g, items, total: g.ids.length }];
    }
    return cats().map(c => ({ key: c.key, name: c.name, sched: c.sched, min1: c.min1, items: c.items.filter(matches), total: c.items.length, all: c.items }));
}
function counts() {
    const base = allItems().filter(it => inSearch(it) && inQS(it));
    const F = ['on', 'off', 'partial', 'queued', 'sched', 'today', 'paneer'];
    const c = { all: base.length };
    for (const f of F)
        c[f] = base.filter(it => passF(it, f)).length;
    return c;
}
function chOf(it) { for (const k in DB)
    if (DB[k].some(c => c.items.includes(it)))
        return k.split('/')[0]; }
function offPool() { const c = ch(), sc = S.scope[c.id]; if (!sc)
    return { T: c.T }; if (c.id !== 'online')
    return { T: scopeT() }; const g = tabGroups().find(g => scopeT().every(t => g.T.includes(t))); return g ? { T: g.T, brand: g } : { T: scopeT() }; }
function oneName(id) { const c = ch(), t = c.T.find(x => x.id === id); if (c.T.length === 1)
    return c.note ? 'Dine QR, District and Dineout' : c.name; if (c.id !== 'online')
    return t.label; const g = tabGroups().find(g => g.T.includes(t)); return g.T.length === 1 ? g.label : `${g.label} · ${t.store || t.label}`; }
function minBlocks(items, tids, val) {
    if (val !== 'off' || S.mode !== 'addons')
        return false;
    const g = cats().find(c => c.min1 && items.some(i => c.items.includes(i)));
    if (!g)
        return false;
    const T = tids.map(id => ch().T.find(t => t.id === id));
    const left = g.items.filter(i => !items.includes(i) && summary(i, T).k !== 'off').length;
    if (left)
        return false;
    toast(`1 add-on of ${g.name} must stay on`, 'Turn another one on first, or keep one of these.', null, 'info');
    return true;
}
function apply(items, vis, tids, val, back, why) {
    const busyItems = items.filter(i => !i.auto);
    if (!busyItems.length)
        return;
    busyItems.forEach(i => i.busy = val);
    render();
    setTimeout(() => {
        const peppo = byLabel('peppo').id;
        let queued = [];
        for (const it of busyItems) {
            const vv = vis || [...Array(nv(it)).keys()];
            for (const vi of vv)
                for (const t of tids) {
                    const k = vi + '|' + t;
                    if (val === 'off' && back)
                        it.b[k] = back;
                    else
                        delete it.b[k];
                    if (val === 'off' && why)
                        it.y[k] = why;
                    else
                        delete it.y[k];
                    if (S.ch === 'online' && t === peppo && busyItems.length <= 3) {
                        it.s[k] = 'q-' + val;
                        queued.push(it);
                    }
                    else if (val === 'on')
                        delete it.s[k];
                    else
                        it.s[k] = 'off';
                }
            it.busy = null;
            it.changed = new Date();
            syncBack(it);
        }
        render();
        busyItems.forEach(i => { const r = $(`.row[data-id="${i.id}"]`); if (r) {
            r.classList.add('flash');
        } });
        const c = ch(), tn = tids.length, brand = c.id === 'online' && tn > 1 && tabGroups().find(g => g.T.length === tn && g.T.every(t => tids.includes(t.id)));
        const who = busyItems.length === 1 ? busyItems[0].name : plural(busyItems.length, S.mode === 'addons' ? 'add-on' : 'item');
        const vtxt = vis && busyItems[0].vars && vis.length < nv(busyItems[0]) ? ` (${vis.map(x => busyItems[0].vars[x]).join(', ')})` : '';
        const where = tn === 1 ? oneName(tids[0]) : tn === c.T.length ? `all ${tn} ${c.word}s` : brand ? brand.label : tn === 2 ? tids.map(oneName).join(' and ') : `${tn} ${c.word}s`;
        toast(`${who}${vtxt} turned ${val} ${c.prep === 'in' ? 'in' : 'for'} ${where}`, val === 'off' ? [back ? `Back on ${fmtBack(back)}.` : '', why ? `Reason: ${why}.` : ''].filter(Boolean).join(' ') : '');
        if (queued.length)
            setTimeout(() => { for (const it of queued)
                for (const k in it.s)
                    if (it.s[k][0] === 'q') {
                        if (it.s[k] === 'q-on')
                            delete it.s[k];
                        else
                            it.s[k] = 'off';
                    } render(); }, 3200);
    }, 1400);
}
function itemAction(it, val) {
    if (minBlocks([it], scopeT().map(t => t.id), val))
        return;
    if (val === 'off') {
        openOff({ items: [it] });
        return;
    }
    apply([it], null, scopeT().map(t => t.id), val);
}
function sectionAction(key, val) {
    let s = sections().find(x => x.key === key);
    if (!s && key.startsWith('qs-')) {
        const g = QS.find(x => 'qs-' + x.id === key);
        if (g)
            s = { key, name: g.name, qs: g };
    }
    if (!s)
        return;
    const base = (s.qs ? allItems().filter(i => s.qs.ids.includes(i.id)) : s.all).filter(i => !i.auto);
    const T = scopeT(), c = ch();
    if (minBlocks(base, T.map(t => t.id), val))
        return;
    const n = base.filter(i => val === 'off' ? summary(i).k !== 'off' : summary(i).k !== 'on').length;
    if (!n) {
        toast(`Everything in ${s.name} is already ${val}`, '', null, 'info');
        return;
    }
    if (val === 'off' && (c.id === 'online' || offPool().T.length > 1)) {
        openOff({ items: base.filter(i => summary(i).k !== 'off'), title: `Turn off ${s.qs ? 'quick section' : S.mode === 'addons' ? 'group' : 'category'} “${s.name}”`, same: base.length - n });
        return;
    }
    const where = T.length === 1 ? esc(oneName(T[0].id)) : `${S.scope[c.id] ? '' : 'all '}${T.length} ${c.word}s`;
    offAsk(val, { icon: val === 'off' ? 'off' : 'on', title: `Turn ${val} ${s.qs ? 'quick section' : S.mode === 'addons' ? 'group' : 'category'} “${s.name}”?`,
        body: val === 'off' ? `<p>${offWho(n, nounOf(), base.some(i => i.vars && summary(i).k !== 'off'))} off ${c.prep} ${where}.${base.length - n ? ` ${base.length - n} already off ${base.length - n === 1 ? 'stays as it is' : 'stay as they are'}.` : ''}</p>` : `<p>This turns on <b>${plural(n, nounOf())}</b> ${c.prep === 'in' ? 'in' : 'for'} ${where}.</p>${base.length - n ? `<p>${base.length - n} already on stay as they are.</p>` : ''}`,
        sec: 'Cancel', pri: `Turn ${val} ${plural(n, S.mode === 'addons' ? 'add-on' : 'item')}`, go: why => apply(base, null, T.map(t => t.id), val, null, why) });
}
function bulkAction(val, tids) {
    const items = allItems().filter(i => S.sel.has(i.id));
    const T = tids || scopeT().map(t => t.id);
    const c = ch();
    const auto = items.filter(i => i.auto).length;
    if (minBlocks(items, T, val))
        return;
    if (val === 'off' && auto < items.length && (c.id === 'online' || !tids && offPool().T.length > 1)) {
        openOff({ items: items.filter(i => !i.auto), auto, bulk: true, tids });
        return;
    }
    offAsk(val, { icon: val === 'off' ? 'off' : 'on', title: `Turn ${val} ${plural(items.length, S.mode === 'addons' ? 'add-on' : 'item')}?`,
        body: `<p>${val === 'off' ? `${offWho(items.length - auto, nounOf(), items.some(i => i.vars && !i.auto))} off ${c.prep} ` : `These turn on ${c.prep === 'in' ? 'in' : 'for'} `}<b>${T.length === 1 ? esc(oneName(T[0])) : (T.length === c.T.length ? 'all ' : '') + T.length + ' ' + c.word + 's'}</b>.</p>${auto ? `<p class="note warn">${ic('box')}<span>${plural(auto, 'item')} ${auto === 1 ? 'follows' : 'follow'} live inventory and won't change.</span></p>` : ''}`,
        sec: 'Cancel', pri: `Turn ${val} ${plural(items.length - auto, S.mode === 'addons' ? 'add-on' : 'item')}`, go: why => { S.sel.clear(); apply(items, null, T, val, null, why); } });
}
setInterval(() => {
    const now = Date.now(), names = [];
    for (const k in DB)
        for (const x of DB[k])
            for (const it of x.items) {
                let hit = false;
                for (const c in it.b)
                    if (!it.b[c].nbd && it.b[c] <= now) {
                        delete it.b[c];
                        delete it.y[c];
                        if (it.s[c]) {
                            delete it.s[c];
                            hit = true;
                        }
                    }
                if (hit) {
                    syncBack(it);
                    it.changed = new Date();
                    names.push(it.name);
                }
            }
    if (names.length) {
        render();
        toast(names.length === 1 ? `${names[0]} is back on` : `${names.length} items are back on`, names.length === 1 ? 'Its off time is over.' : 'Their off time is over.', null, 'info');
    }
}, 15000);
function paneerItems() { const r = []; for (const c of CH)
    for (const m of ['items', 'addons']) {
        const k = c.id + '/' + m;
        if (DB[k])
            for (const x of DB[k])
                for (const i of x.items)
                    if (i.uses.includes('paneer') && !i.auto)
                        r.push([c, i]);
    } return r; }
function paneerAll(val) {
    const list = paneerItems();
    const todo = list.filter(([c, i]) => val === 'off' ? summary(i, c.T).k !== 'off' : summary(i, c.T).k !== 'on');
    const nU = new Set(todo.map(([, i]) => i.name)).size;
    const run = (back, why) => {
        todo.forEach(([, i]) => i.busy = val);
        render();
        setTimeout(() => {
            for (const [c, i] of todo) {
                for (let vi = 0; vi < nv(i); vi++)
                    for (const t of c.T) {
                        const k = vi + '|' + t.id;
                        delete i.b[k];
                        delete i.y[k];
                        if (val === 'off') {
                            i.s[k] = 'off';
                            if (why)
                                i.y[k] = why;
                            if (back && c.id === 'online')
                                i.b[k] = back;
                        }
                        else
                            delete i.s[k];
                    }
                i.busy = null;
                i.changed = new Date();
                syncBack(i);
            }
            S.alert = val === 'off' ? 'paneerOff' : null;
            if (S.f === 'paneer' && val === 'on')
                S.f = 'all';
            render();
            toast(`${plural(nU, 'paneer item')} turned ${val} everywhere`, val === 'off' ? `Online: back on ${fmtBack(back)}. ${why ? `Reason: ${why}. ` : ''}Or turn them on from the note at the top when stock arrives.` : '');
        }, 1400);
    };
    if (val === 'off') {
        openOff({ items: todo.map(([, i]) => i), title: `Turn off ${plural(nU, 'paneer item')}`, every: { n: nU, rest: CH.filter(c => c.id !== 'online' && DB[c.id + '/items']).map(c => c.name) }, onGo: run });
        return;
    }
    popup({ icon: 'on', title: `Turn on ${plural(nU, 'paneer item')} everywhere?`,
        body: `<p>They show again on <b>Online, Offline and Dine QR</b>, with all their variations.</p><div class="mini">${[...new Set(todo.map(([, i]) => i.name))].slice(0, 12).map(n => `<span class="vc">${esc(n)}</span>`).join('')}${nU > 12 ? `<span class="vc">+${nU - 12} more</span>` : ''}</div>`,
        sec: 'Cancel', pri: `Turn on ${plural(nU, 'item')}`, onPri: () => run() });
}
