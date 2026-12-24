/* Sample menu, integrations and starting on/off states. Nothing here is a real store. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const plural = (n, w, ws) => `${n} ${n === 1 ? w : (ws || w + 's')}`;
const fmtT = d => d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true }).replace('am', 'AM').replace('pm', 'PM');
const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const ago = m => new Date(Date.now() - m * 60000);
let uid = 0;
const ONL = [['zomato', 'Delhi Darbar'], ['swiggy', 'Delhi Darbar'], ['zomato', 'Delhi Darbar (North)'], ['zomato', 'Delhi Darbar 1'], ['swiggy', 'Delhi Darbar (North)'], ['ubereats', 'Delhi Darbar'], ['Partner 1', ''], ['swiggy', 'Delhi Darbar 1'], ['ewards', ''], ['magicpin', ''], ['swiggy', 'Delhi Darbar (South)'], ['Partner 2', ''], ['Partner 3', '', 0], ['zomato', 'Delhi Darbar (South)'], ['zomato', 'Delhi Darbar 2'], ['jungleworks', ''], ['Partner 4', '', 0], ['Partner 5', '', 0], ['Partner 6', ''], ['peppo', ''], ['airmenus', ''], ['Partner 7', '', 0], ['Eazy Diner', ''], ['Partner 8', ''], ['Partner 9', ''], ['Partner 10', ''], ['Partner 11', ''], ['Partner 12', ''], ['Partner 13', ''], ['talabat', 'Delhi Darbar'], ['Partner 14', ''], ['careem', 'Delhi Darbar (South)'], ['zomato', ''], ['Partner 15', '', 0], ['grubtech', ''], ['Partner 16', 'Delhi Darbar', 0], ['Partner 17', ''], ['swiggy', 'Delhi Darbar 2'], ['swiggy', 'Delhi Darbar 3'], ['zomato', 'Delhi Darbar 3'], ['Partner 18', ''], ['Partner 19', ''], ['uengage', '', 0]];
const STINFO = { 'Partner 16 Delhi Darbar': { why: 'High order rush/Kitchen is Full', next: '26 Feb 2026, 2:01 PM' }, 'Partner 19': { err: 'Store not found' } };
const INT = ONL.map((r, i) => ({ id: 'i' + i, agg: r[0], store: r[1], label: r[1] ? r[0] + ' ' + r[1] : r[0], online: r[2] !== 0 && !(STINFO[r[1] ? r[0] + ' ' + r[1] : r[0]] || {}).err }));
const AREAS = ['Home Delivery', 'Non AC', 'Garden', 'LOUNGE', 'Swiggy Online', 'AC Smoking', 'Non-AC Smoking', 'Garden 2', 'Garden 3', 'Parcel', 'Kiosk', 'Pick Up', 'Pick Up 1', 'Family', 'Terrace', 'First Floor TOP', 'AC', 'Poolside', 'Banquet'].map((n, i) => ({ id: 'a' + i, label: n, agg: '', store: '' }));
const byLabel = l => INT.find(t => t.label === l);
const SCHED = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => [d, [['07:00', '18:00']]]);
const t12 = s => { let [h, m] = s.split(':').map(Number); const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return `${h}:${String(m).padStart(2, '0')} ${ap}`; };
const schedNow = () => { const d = new Date(), day = SCHED[d.getDay()][1], mins = d.getHours() * 60 + d.getMinutes(); for (const [a, b] of day) {
    const [ah, am] = a.split(':').map(Number), [bh, bm] = b.split(':').map(Number);
    if (mins >= ah * 60 + am && mins < bh * 60 + bm)
        return { on: true, till: b };
} return { on: false }; };
const VAR = ['Half', 'Full'];
const PZ = ['Slice', 'Small', 'Medium', 'Large', 'Monster'];
function cat(name, items, o = {}) { return { name, sched: !!o.sched, min1: !!o.min1, items: items.map(x => typeof x === 'string' ? { n: x } : x) }; }
const v = (n, vs) => ({ n, v: vs || 1 });
const ONLINE_MENU = [
    cat('Starters', [v('Cottage Cheese Maringo'), v('Potato Wedges'), 'Kanchi Cottage Cheese Dry', 'Dahi Bhara Kabab', 'Hara Bhara Kabab', 'Cheese Paneer Kabab', 'Patana Paneer Ke Tikke', 'Veg Seekh Kabab', 'Manchurian Dry', 'Paneer 65', 'Paneer Tikka', 'Paneer Pepper Dry', 'Avakai Paneer Dry', 'Guntur Paneer Dry', 'Corn Cheese Balls', 'Akukura Pappu & Steamed Rice [Mb]', v('Akukura Dosakai Kodi & Steamed Rice'), v('Paneer Rolls'), v('Peppery Pasta'), v('Mini Masala Dosa'), v('Pav'), 'Papdi Chaat', 'Crispy Baby Corn', 'Paneer Sandwich', 'Potato Fry', 'Paneer Masala', 'Honey Chilli Potato', 'Mushroom Duplex', 'Dum Biryani']),
    cat('Cream of Soups', [v('Cream Of Tomato'), v('Cheese Corn Tomato'), v('Hot & Sour'), v('Sweet Corn'), v('Lemon Coriander'), v('Broccoli (Almond)'), v('Tex Mex Tortilla'), 'Oriental Manchow Soup', v('Non Meals'), 'Minestrone', v('Alfredo Pasta'), 'Mushroom Soup', v('French Onion')]),
    cat('Salads', ['Greek Salad', 'Sprout Salad', 'Caesar Salad'], { sched: 1 }),
    cat('FARSAN', ['Khaman Dhokla', 'Khandvi', 'Fafda'], { sched: 1 }),
    cat('Pizza', [v('Margherita Pizza', PZ), v('Farmhouse Pizza', PZ), v('Paneer Tikka Pizza', PZ)], { sched: 1 }),
    cat('Panini', ['Veg Grilled Panini', 'Paneer Panini'], { sched: 1 }),
    cat('Mexican Veg.', ['Veg Burrito', 'Paneer Fajita', 'Cheese Quesadilla']),
    cat('South Indian', ['Masala Dosa', 'Idli Sambar', 'Medu Vada']),
    cat('North Indian Subjis', ['Paneer Butter Masala', 'Kadai Paneer', 'Dal Makhani'], { sched: 1 }),
    cat('Main Course', ['Veg Biryani', 'Jeera Rice'], { sched: 1 }),
    cat('Meal Boxes', ['Paneer Meal Box', 'Rajma Rice Box'], { sched: 1 }),
    cat('Beverages', ['Cold Coffee', 'Fresh Lime Soda', 'Masala Chaas'], { sched: 1 }),
    cat('Ice cream', ['Vanilla Scoop', 'Chocolate Scoop'], { sched: 1 }),
    cat('Wine', ['Red Wine Glass', 'White Wine Glass'], { sched: 1 })
];
const ADDONS = [
    cat('Cheezzyy 1', ['Cheddaar & Cheese 1', 'Dairy Cheese 1', 'Melted Herbs Cheese 1', 'Mozarella 1', 'Jalapino'], { min1: 1 }),
    cat('Toppings - Small', ['Capsicum', 'Halapino', 'Onion', 'Sweet Corn']),
    cat('Fruit', ['Banana', 'Apple']),
    cat('Make It A Meal (nachos)', ['Salsa Dip', 'Cheese Dip']),
    cat('Paneer', ['Extra Paneer']),
    cat('Choice Of Beverage', ['Coke', 'Sprite'])
];
const OFFLINE_MENU = [
    cat('Starters', [v('Cottage Cheese Maringo'), v('Potato Wedges'), 'Kanchi Cottage Cheese Dry', 'Dahi Bhara Kabab', 'Hara Bhara Kabab', 'Cheese Paneer Kabab', 'Patana Paneer Ke Tikke', 'Veg Seekh Kabab', 'Manchurian Dry']),
    cat('Starters Veg', ['Veg Spring Rolls', 'Crispy Corn'], { sched: 1 }),
    cat('Breads[PDP]', ['Butter Naan', 'Tandoori Roti']),
    cat('sunday combo', ['Sunday Thali']),
    cat('Beverages[CN]', ['Fresh Lime Soda', 'Masala Chaas']),
    cat('Hot Drinks', ['Tea', 'Filter Coffee']),
    cat('Breads CN', ['Garlic Naan']),
    cat('Cake', ['Chocolate Truffle Cake']),
    cat('Combos', ['Combo 1'], { sched: 1 }),
    cat('Za', ['Za Special']),
    cat('Accompaniments', ['Green Salad', 'Roasted Papad']),
    cat('Pizzas & Sides', [v('Margherita Pizza', PZ), 'Garlic Bread'], { sched: 1 })
];
const QR_MENU = [
    cat('Starters', ['Papdi Chaat', 'Crispy Baby Corn', 'Paneer Sandwich', 'Masala Fries', 'Potato Fry', 'Paneer Platter', 'Paneer Masala', 'Honey Chilli Potato', 'Mushroom Duplex', 'Dum Biryani', 'Butter Paneer', 'Stuffed Mushroom']),
    cat('Starters Veg', ['Veg Spring Rolls', 'Crispy Corn'], { sched: 1 }),
    cat('Beverages[CN]', ['Fresh Lime Soda']),
    cat('Hot Drinks', ['Tea', 'Filter Coffee']),
    cat('Cake', ['Chocolate Truffle Cake']),
    cat('Breads', ['Butter Naan']),
    cat('Pizza', [v('Margherita Pizza', PZ)], { sched: 1 }),
    cat('Main Course', ['Veg Biryani'], { sched: 1 }),
    cat('Beverages', ['Cold Coffee'], { sched: 1 }),
    cat('Thali', ['Veg Thali']),
    cat('Small Plates', ['Starter Platter'])
];
const CH = [
    { id: 'online', name: 'Online', T: INT, word: 'integration', prep: 'on', addons: true, scope: true, store: true },
    { id: 'offline', name: 'Offline', T: AREAS, word: 'area', prep: 'in', addons: true, scope: true },
    { id: 'qr', name: 'Dine QR', T: [{ id: 'qr', label: 'Dine QR' }], word: 'channel', prep: 'on', addons: true, scope: false, note: 'Changes here also apply to District and Dineout.' }
];
const MENUS = { online: ONLINE_MENU, offline: OFFLINE_MENU, qr: QR_MENU };
const DB = {};
for (const ch of CH) {
    for (const mode of ['items', 'addons']) {
        if (mode === 'addons' && !ch.addons)
            continue;
        const src = mode === 'items' ? MENUS[ch.id] : ADDONS;
        DB[ch.id + '/' + mode] = src.map(c => ({ name: c.name, sched: c.sched, min1: c.min1, key: 'c' + (uid++), items: c.items.map(x => ({ id: 'it' + (uid++), name: x.n, cat: c.name, vars: x.v && mode === 'items' ? (Array.isArray(x.v) ? x.v : VAR) : null, s: {}, b: {}, y: {}, backAt: null, auto: null, changed: null, busy: null, uses: /pann?err?|paneer/i.test(x.n) ? ['paneer'] : [] })) }));
    }
}
const find = (ch, mode, name) => DB[ch + '/' + mode].flatMap(c => c.items).find(i => i.name === name);
const setOff = (it, tids, vis = [0], val = 'off') => { for (const vi of vis)
    for (const t of tids)
        it.s[vi + '|' + t] = val; };
const allIds = ch => CH.find(c => c.id === ch).T.map(t => t.id);
{
    const O = 'online';
    const ccm = find(O, 'items', 'Cottage Cheese Maringo');
    setOff(ccm, [byLabel('peppo').id], [1], 'q-on');
    ccm.changed = ago(18);
    const pw = find(O, 'items', 'Potato Wedges');
    setOff(pw, allIds(O), [1]);
    pw.changed = ago(64);
    const kc = find(O, 'items', 'Kanchi Cottage Cheese Dry');
    setOff(kc, INT.filter(t => t.agg === 'swiggy').map(t => t.id));
    const pf = find(O, 'items', 'Potato Fry');
    setOff(pf, [byLabel('ewards').id]);
    pf.changed = ago(25);
    setOff(find(O, 'items', 'Honey Chilli Potato'), [byLabel('zomato Delhi Darbar (South)').id, byLabel('zomato Delhi Darbar 2').id]);
    setOff(find(O, 'items', 'Dum Biryani'), [byLabel('talabat Delhi Darbar').id, byLabel('careem Delhi Darbar (South)').id]);
    setOff(find(O, 'items', 'Minestrone'), [byLabel('magicpin').id]);
    setOff(find(O, 'items', 'Mushroom Soup'), [byLabel('magicpin').id, byLabel('Partner 2').id, byLabel('Partner 13').id]);
    setOff(find(O, 'items', 'Alfredo Pasta'), [byLabel('peppo').id], [0]);
    const md = find(O, 'items', 'Manchurian Dry');
    setOff(md, allIds(O));
    md.backAt = new Date(Date.now() + 150 * 60000);
    for (const k in md.s) {
        md.b[k] = md.backAt;
        md.y[k] = 'Ingredient not available';
    }
    md.changed = ago(30);
    const nd = find(O, 'items', 'Veg Seekh Kabab');
    setOff(nd, allIds(O));
    nd.changed = ago(45);
    const cc = find(O, 'items', 'Cold Coffee');
    cc.auto = 'out';
    setOff(cc, allIds(O));
    find(O, 'items', 'Fresh Lime Soda').auto = 'in';
    const mp = find(O, 'items', 'Margherita Pizza');
    setOff(mp, allIds(O), [4]);
    mp.changed = ago(12);
    setOff(find(O, 'items', 'Farmhouse Pizza'), INT.filter(t => t.agg === 'swiggy').map(t => t.id), [0]);
    setOff(find(O, 'addons', 'Capsicum'), [byLabel('swiggy Delhi Darbar (South)').id]);
    setOff(find(O, 'addons', 'Halapino'), [byLabel('swiggy Delhi Darbar (South)').id, byLabel('peppo').id]);
    for (const it of DB['offline/items'][0].items)
        setOff(it, ['a0'], it.vars ? [0, 1] : [0]);
}
const QS = [
    { id: 'q1', name: 'Chef specials', active: true, ids: DB['online/items'][0].items.slice(0, 12).map(i => i.id) },
    { id: 'q2', name: 'Salad', active: true, ids: DB['online/items'][2].items.map(i => i.id).concat(['Paneer Tikka', 'Hara Bhara Kabab'].map(n => find('online', 'items', n).id)) },
    { id: 'q3', name: 'Quick bites', active: true, ids: ['Papdi Chaat', 'Crispy Baby Corn', 'Paneer Sandwich', 'Potato Fry', 'Paneer Masala'].map(n => find('online', 'items', n).id) },
    { id: 'q4', name: 'Weekend menu', active: true, ids: ['Papdi Chaat', 'Mushroom Duplex', 'Honey Chilli Potato'].map(n => find('online', 'items', n).id) }
];
