/* Billing's side panel and top bar around the page. */
const NAV = [
    { t: 'Dashboard', i: 'home' },
    { t: 'Menu', i: 'menu', s: [[null, ['Menu & Discounts', 'Multi-Item Images Upload', 'Menu on/off']]] },
    { t: 'Inventory', i: 'inventory', s: [
            [null, ['Dashboard']],
            ['Purchase & Payables', ['Purchase Bills', 'Purchase orders', 'Debit Notes', 'Vendors', 'Payment Made']],
            ['Manage Stock', ['Available Stock', 'Closing stock']],
            ['Consumption', ['Sales', 'Transfer', 'Wastage', 'Sales Return', 'Request For Sales Return']],
            ['Production', ['Production Master', 'Production Execution', 'Barcode Generation']],
            ['Reports', ['Current Stock', 'Stock Summary', 'Consumption', 'Opening - Closing', 'Purchase', 'Vendor', 'Internal Transfer', 'Item Wise Internal Transfer', 'Manual Adjustment', 'Food Costing', 'Semi FCR', 'Orderwise Consumption', 'Purchase Order Variance', 'Sales/Transfer Variance', 'Monthly', 'Purchase Order Approval', 'Recipe Costing', 'Ledger Payment New', 'Expiry & Batchwise Insight']],
            ['Masters', ['Raw Materials', 'Item Recipes', 'Barcode Generation', 'Invoice Templates', 'Units', 'Settings', 'Inventory Approval Flow', 'Email Template Setting']]
        ] },
    { t: 'Marketing Automation', sh: 'Marketing', i: 'marketing' },
    { t: 'Finance', i: 'finance' },
    { t: 'Dynamic Dashboard', sh: 'Dynamic', i: 'dynamic' },
    { t: 'Daily Operations', sh: 'Daily ops', i: 'daily', s: [[null, ['Live Orders', 'All Orders', 'Online Orders', 'KOT', 'Due Payment Settlement', 'Explore Hyperpure']]] },
    { t: 'Reports', i: 'reports', s: [[null, ['Day End Summary', 'Other Reports', 'Report Notification', 'Delivery Management']]] },
    { t: 'Management', i: 'management', s: [
            ['Configuration', ['Outlet Configuration', 'Sub Order Type', 'Delivery Distance', 'Area/Locality Wise Delivery Charges', 'Floor Plan', 'Email Template Settings']],
            ['Accounting', ['Virtual Wallet', 'Online Order Reconciliation', 'GST Information', 'Bank Details', 'KYC Details', 'Expense & Withdrawal', 'Service Payment History', 'Loan Information', 'Denomination']],
            ['User Management', ['Biller App', 'Biller Group Management', 'Admin Group Management', 'Admin Management']],
            ['User Logs', ['Online Store Logs', 'Online Item On/Off Logs', 'Notification', 'Menu Trigger Logs', 'Auto Accept Change Logs', 'Support Management', 'Closing Hour Logs', 'Expense Logs', 'Withdrawal Logs', 'Cash Top-Up Logs']],
            ['Explore Products', ['Marketplace', 'Marketplace Setting']],
            ['More', ['Audit Trail', 'Data Management', 'Device Mapping']]
        ] },
    { t: 'CRM', i: 'crm', s: [[null, ['Marketing', 'Campaign', 'Google Business', 'Customers', 'Feedback', 'Gift Card', 'Petpooja Loyalty']]] },
    { t: 'Aggregator Center', sh: 'Aggregator', i: 'aggregator', s: [[null, ['Zomato', 'Swiggy']]] }
];
{
    const HERE = NAV[1], PAGE = 'Menu on/off', KEY = 'menuonoff.sidepanel.2';
    const b = $('#bill'), side = $('#bside'), rail = $('#nrail'), opts = $('#nopts');
    const wide = matchMedia('(min-width:1360px)'), roomy = matchMedia('(min-width:1800px)'), small = matchMedia('(max-width:1099px)');
    const nic = n => `<svg class="nmi" aria-hidden="true"><use href="#m-${n}"/></svg>`;
    let open = null, chosen = HERE, peek = null, shown = null, timer = 0;
    try {
        open = { open: true, closed: false }[localStorage.getItem(KEY)] ?? null; // null: no choice yet, so it opens only on a big screen
    }
    catch (e) { }
    const pinned = () => wide.matches && (open ?? roomy.matches), drawer = () => b.classList.contains('nav');
    const soon = (ms, fn) => { clearTimeout(timer); timer = setTimeout(fn, ms); };
    function pages(q = '') {
        q = q.trim().toLowerCase();
        const row = p => `<a class="nitem" href="#" ${shown === HERE && p === PAGE ? 'aria-current="page"' : ''} ${p.length > 28 ? `title="${esc(p)}"` : ''}><span>${esc(p)}</span></a>`;
        if (q) {
            const hit = [...new Set(shown.s.flatMap(g => g[1]))].filter(p => p.toLowerCase().includes(q));
            return hit.length ? `<div class="ngrp">${hit.map(row).join('')}</div>` : '<p class="nnone">No page matches.</p>';
        }
        return shown.s.map(([g, l]) => `<div class="ngrp" role="group" ${g ? `aria-label="${esc(g)}"` : ''}>${g ? `<div class="ngt">${esc(g)}</div>` : ''}${l.map(row).join('')}</div>`).join('');
    }
    function draw() {
        const m = peek || (pinned() || drawer() ? chosen : null);
        b.classList.toggle('open', pinned());
        b.classList.toggle('peek', !!m && !pinned() && !drawer());
        rail.innerHTML || (rail.innerHTML = NAV.map((x, i) => `<${x.s ? 'button type="button"' : 'a href="#"'} class="nmod${x === HERE ? ' here' : ''}" data-mod="${i}" ${x.sh ? `title="${esc(x.t)}"` : ''} ${x === HERE ? 'aria-current="true"' : ''}><span class="nti">${nic(x === HERE ? 'menu-f' : x.i)}</span><span>${esc(x.sh || x.t)}</span></${x.s ? 'button' : 'a'}>`).join(''));
        $$('.nmod', rail).forEach(e => { const x = NAV[e.dataset.mod]; e.classList.toggle('on', x === (m || HERE)); if (x.s)
            e.setAttribute('aria-expanded', x === m); });
        opts.hidden = !m;
        if (m && m !== shown) {
            shown = m;
            opts.setAttribute('aria-label', m.t);
            opts.innerHTML = `<div class="noh"><h2>${esc(m.t)}</h2><button type="button" class="ntg" data-ntg>${nic('panel')}</button></div><input class="nfind" type="search" placeholder="Find in ${esc(m.t)}" aria-label="Find in ${esc(m.t)}" autocomplete="off"><div class="nlist">${pages()}</div>`;
        }
        if (!m) {
            shown = null;
            opts.innerHTML = '';
        }
        $('.blg', b).setAttribute('aria-label', pinned() ? 'Petpooja' : 'Open side panel');
        const t = $('.ntg', opts);
        if (t) {
            const l = pinned() || drawer() ? 'Close side panel' : 'Keep open';
            t.title = l + (wide.matches ? ' (⌘B)' : '');
            t.setAttribute('aria-label', l);
        }
    }
    const settle = () => { closeDD(); place(); };
    const pin = o => { open = o; peek = null; try {
        localStorage.setItem(KEY, o ? 'open' : 'closed');
    }
    catch (e) { } draw(); settle(); };
    const menu = o => { b.classList.toggle('nav', o); $('.nscrim', b).hidden = !o; $('.burger', b).setAttribute('aria-expanded', o); chosen = HERE; peek = null; draw(); if (o)
        $('.nmod.here', rail).focus({ preventScroll: true });
    else
        $('.burger', b).focus({ preventScroll: true }); };
    const away = () => { if (peek && !side.contains(document.activeElement)) {
        peek = null;
        draw();
    } };
    rail.addEventListener('pointerover', e => { const m = e.target.closest('.nmod'); if (!m || e.pointerType !== 'mouse' || drawer())
        return; const x = NAV[m.dataset.mod]; soon(120, () => { const p = x.s && !(pinned() && x === chosen) ? x : null; if (p !== peek) {
        peek = p;
        draw();
    } }); });
    side.addEventListener('pointerover', () => clearTimeout(timer), true);
    side.addEventListener('pointerleave', () => soon(250, away));
    side.addEventListener('focusout', e => { if (!side.contains(e.relatedTarget))
        soon(250, away); });
    document.addEventListener('pointerdown', e => { if (peek && !side.contains(e.target)) {
        clearTimeout(timer);
        peek = null;
        draw();
    } }, true);
    side.addEventListener('input', e => { if (e.target.matches('.nfind'))
        $('.nlist', opts).innerHTML = pages(e.target.value); });
    side.addEventListener('click', e => {
        const m = e.target.closest('.nmod'), a = e.target.closest('a');
        if (m && NAV[m.dataset.mod].s) {
            clearTimeout(timer);
            const x = NAV[m.dataset.mod];
            if (drawer()) {
                chosen = x;
                peek = null;
                draw();
            }
            else if (wide.matches) {
                chosen = x;
                pin(true);
            }
            else {
                peek = x;
                draw();
            }
        }
        else if (e.target.closest('[data-ntg]')) {
            if (drawer())
                menu(false);
            else if (pinned())
                pin(false);
            else if (wide.matches) {
                chosen = shown;
                pin(true);
            }
        }
        else if (a) {
            e.preventDefault();
            if (a.getAttribute('aria-current') !== 'page')
                toast('Not part of this prototype', 'Only Menu on/off is built here.', null, 'info');
        }
    });
    $('.blg', b).onclick = () => { if (wide.matches && !pinned()) {
        chosen = HERE;
        pin(true);
    } };
    $$('[data-nav]', b).forEach(x => x.addEventListener('click', () => menu(!drawer())));
    document.addEventListener('keydown', e => {
        if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'b' && wide.matches) {
            e.preventDefault();
            chosen = HERE;
            pin(!pinned());
            return;
        }
        if (e.key === 'Escape' && !stack.length && (peek || drawer())) {
            if (drawer())
                menu(false);
            else {
                peek = null;
                draw();
            }
            e.preventDefault();
            e.stopImmediatePropagation();
        }
    }, true);
    small.addEventListener('change', () => { if (drawer())
        menu(false); });
    [wide, roomy].forEach(q => q.addEventListener('change', () => { peek = null; draw(); settle(); }));
    draw();
}
{
    const OUTLETS = [['Delhi Darbar', ''], ['Delhi Darbar (North)', ''], ['Delhi Darbar HO', 'Head office']];
    const si = n => `<svg class="ni" aria-hidden="true"><use href="#t-${n}"/></svg>`, kj = '<svg class="kj" viewBox="0 0 100 100" aria-hidden="true"><use href="#t-koji"/></svg>';
    const soon = n => toast(`${n} isn’t part of this prototype yet`, 'Only Menu on/off is built here.', null, 'info');
    const it = (l, o = {}) => `<button type="button" class="nmi2" data-do="${esc(o.d || l)}">${o.i ? si(o.i) : ''}<span>${esc(l)}${o.s ? `<small class="nms">${esc(o.s)}</small>` : ''}</span>${o.on ? ic('check') : ''}</button>`;
    function menu(btn, html, label, w, end) {
        const at = btn.offsetWidth ? btn : $('#phMore') || btn, p = openPop(at, html, label, 'nmenu', 8);
        if (!p)
            return null;
        p.style.width = w + 'px';
        const r = at.getBoundingClientRect();
        p.style.left = Math.max(8, Math.min(innerWidth - 8, end ? r.right : r.left + p.offsetWidth) - p.offsetWidth) + 'px';
        p.addEventListener('click', e => { const x = e.target.closest('[data-do]'); if (x) {
            closeDD();
            if (x.dataset.do !== '-')
                soon(x.dataset.do);
        } });
        return p;
    }
    function finder(box, list, rows) {
        const q = $('input', box);
        let k = 0;
        const mark = () => $$('.nmi2', list).forEach((e, i) => { e.classList.toggle('on', i === k); if (i === k)
            e.scrollIntoView({ block: 'nearest' }); });
        const draw = () => { list.innerHTML = rows(q.value.trim().toLowerCase()); k = 0; mark(); list.scrollTop = 0; };
        q.addEventListener('input', draw);
        q.addEventListener('keydown', e => { const n = $$('.nmi2', list).length; if (!n)
            return; if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            k = (k + (e.key === 'ArrowDown' ? 1 : n - 1)) % n;
            mark();
        }
        else if (e.key === 'Enter') {
            e.preventDefault();
            $$('.nmi2', list)[k].click();
        } });
        list.addEventListener('pointermove', e => { const x = e.target.closest('.nmi2'), i = $$('.nmi2', list).indexOf(x); if (i > -1 && i !== k) {
            k = i;
            $$('.nmi2', list).forEach((y, j) => y.classList.toggle('on', j === k));
        } });
        draw();
        setTimeout(() => q.focus({ preventScroll: true }), 40);
    }
    $('#outletBtn').onclick = e => {
        const p = menu(e.currentTarget, `<label class="nmq">${si('search')}<input type="search" placeholder="Search outlet name" aria-label="Search outlet name" autocomplete="off"></label><div class="nol"></div>`, 'Select outlet', 320);
        if (p)
            finder(p, $('.nol', p), q => { const l = OUTLETS.filter(([n]) => n.toLowerCase().includes(q)); return l.length ? '<div class="nmh">Select outlet</div>' + l.map(([n, s]) => it(n, { s, on: n === 'Delhi Darbar', d: n === 'Delhi Darbar' ? '-' : n })).join('') : '<div class="nempty">No outlet matches.</div>'; });
    };
    $('#exploreBtn').onclick = e => menu(e.currentTarget, '<div class="nmh">Petpooja products</div>' + ['POS', 'Finance', 'Marketing Automation', 'Attendo', 'Task'].map(x => it(x)).join(''), 'Explore', 240, true);
    $('#bellBtn').onclick = e => menu(e.currentTarget, '<div class="nempty"><b>No new notifications</b>Stock, order and approval alerts will show here.</div>', 'Notifications', Math.min(320, innerWidth - 16), true);
    $('#meBtn').onclick = e => menu(e.currentTarget, '<div class="nmh me">Delhi Darbar</div>' + it('Settings', { i: 'gear' }) + it('Device mapping', { i: 'device' }) + '<hr>' + it('Help center', { i: 'help' }) + it('Terms', { i: 'terms' }) + it('Log out', { i: 'logout' }), 'Profile and settings', 256, true);
    let pal = null;
    function findPages() {
        if (pal && pal.isConnected) {
            close(pal);
            return;
        }
        closeDD();
        const p = pal = document.createElement('div');
        p.className = 'npal';
        p.setAttribute('role', 'dialog');
        p.setAttribute('aria-modal', 'true');
        p.setAttribute('aria-label', 'Search pages');
        p.innerHTML = `<label class="nmq">${si('search')}<input data-autofocus type="search" placeholder="Search pages" aria-label="Search pages" autocomplete="off"></label><div class="npl"></div>`;
        layer(p);
        const groups = [NAV[1], ...NAV.filter(m => m !== NAV[1])].flatMap(m => m.s ? m.s.map(([g, l]) => [g ? `${m.t}, ${g}` : m.t, l]) : [[null, [m.t]]]);
        finder(p, $('.npl', p), q => groups.map(([g, l]) => { const h = l.filter(x => !q || x.toLowerCase().includes(q) || (g || '').toLowerCase().includes(q)); return h.length ? (g ? `<div class="nmh">${esc(g)}</div>` : '') + h.map(x => it(x, { d: x === 'Menu on/off' ? '-' : x, on: x === 'Menu on/off' })).join('') : ''; }).join('') || '<div class="nempty">No page matches. Try another word.</div>');
        p.addEventListener('click', e => { const x = e.target.closest('[data-do]'); if (x) {
            close(p);
            if (x.dataset.do !== '-')
                soon(x.dataset.do);
        } });
    }
    $('#pageFind').onclick = findPages;
    let kp = null;
    function koji() {
        if (kp && kp.isConnected) {
            close(kp);
            return;
        }
        closeDD();
        const d = kp = drawer('kpan'), h = new Date().getHours();
        d.setAttribute('aria-label', 'Koji');
        d.innerHTML = `<div class="dh"><div class="tt"><h2>${kj}Koji</h2></div><button class="ib" data-x aria-label="Close Koji">${ic('close')}</button></div>
  <div class="db"><div class="kmid">${kj}<b>Good ${h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening'}</b><p>What do you want to know about your stock?</p>${['What needs my attention today?', 'What is running low?', 'What arrives this week?', 'Which vendors are overdue?'].map(q => `<button type="button" class="kq">${q}</button>`).join('')}</div></div>
  <div class="kask"><form><textarea data-autofocus placeholder="Ask about stock, orders, bills or a vendor" aria-label="Ask Koji"></textarea><button type="submit" aria-label="Send" disabled>${ic('arrow-up')}</button></form><p>Koji can make mistakes. Check important numbers.</p></div>`;
        const ta = $('textarea', d), b = $('form button', d), body = $('.db', d);
        const say = q => { q = q.trim(); if (!q)
            return; $('.kmid', d)?.remove(); body.insertAdjacentHTML('beforeend', `<div class="kme">${esc(q)}</div><div class="kbot">Koji isn’t connected in this prototype, so it can’t answer yet.</div>`); body.scrollTop = 1e6; ta.value = ''; b.disabled = true; ta.focus(); };
        ta.oninput = () => b.disabled = !ta.value.trim();
        ta.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            say(ta.value);
        } };
        $('form', d).onsubmit = e => { e.preventDefault(); say(ta.value); };
        $$('.kq', d).forEach(x => x.onclick = () => say(x.textContent));
        $('[data-x]', d).onclick = () => close(d);
        setTimeout(() => ta.focus({ preventScroll: true }), 60);
    }
    $('#askKoji').onclick = koji;
    document.addEventListener('keydown', e => { if (!(e.metaKey || e.ctrlKey) || e.shiftKey || e.altKey)
        return; const k = e.key.toLowerCase(); if (k === 'k') {
        e.preventDefault();
        findPages();
    }
    else if (k === 'j') {
        e.preventDefault();
        koji();
    } });
}
