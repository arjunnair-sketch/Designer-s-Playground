/* =====================================================================
   DATE PICKERS — two kinds, one file. Needs table.js (TBL) for menus and icons.

   PERIOD  a range of days in ONE field, instead of Start Date + End Date
     PERIOD.field(id, label)     → HTML for the field (label above, 288px)
     PERIOD.mount({ id, pops, today, max, first, last, get, set }) → { update }
       get() → { start, end }    set(start, end) applies the new range
       max = most days a range may cover (90 = live's limit)

   DATE    one day
     DATE.field(id, label)       → HTML for a form or header field (176px)
     DATE.cell(id, label)        → HTML for a field inside a table cell (type or pick)
     DATE.mount({ id, pops, today, first, last, note, optional, get, set }) → { update }
       get() → Date or null      set(date) applies the new day (null = cleared)

   Both: `pops` is an empty element at the end of the body that holds the calendars.
     first / last = earliest and latest day allowed. Days outside grey out, so an
     error for a wrong day can't happen. Call update() after each render.
   Keyboard: arrows move by day and week, Page Up / Down by month (with Shift by
     year), Home / End to the week's ends, Enter picks, Esc closes and goes back
     to the field.
   Clicks inside a calendar stop there, so TBL / page handlers don't close it
   while you pick.
   ===================================================================== */
(function () {
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const DOW = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const I = (n, c = "") => `<i data-lucide="${n}" class="icon ${c}"></i>`;
  const day = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const add = (d, n) => { const x = day(d); x.setDate(x.getDate() + n); return x; };
  const month = (d, n = 0) => new Date(d.getFullYear(), d.getMonth() + n, 1);
  // same day of the month, n months away; 31 Jan + 1 month = 28 Feb, not 3 Mar
  const addMonths = (d, n) => { const m = month(d, n), end = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate(); return new Date(m.getFullYear(), m.getMonth(), Math.min(d.getDate(), end)); };
  const apart = (a, b) => Math.round(Math.abs(day(b) - day(a)) / 864e5);
  const same = (a, b) => !!a && !!b && day(a).getTime() === day(b).getTime();
  const dmy = d => `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}`;
  const dm = d => `${d.getDate()} ${MON[d.getMonth()]}`;
  const allowed = (d, o) => (!o.first || day(d) >= day(o.first)) && (!o.last || day(d) <= day(o.last));
  const icons = el => window.TBL && TBL.icons(el);

  /* ---------- keyboard, shared by both calendars ---------- */
  function step(d, e) {
    switch (e.key) {
      case "ArrowLeft": return add(d, -1);
      case "ArrowRight": return add(d, 1);
      case "ArrowUp": return add(d, -7);
      case "ArrowDown": return add(d, 7);
      case "PageUp": return addMonths(d, e.shiftKey ? -12 : -1);
      case "PageDown": return addMonths(d, e.shiftKey ? 12 : 1);
      case "Home": return add(d, -d.getDay());
      case "End": return add(d, 6 - d.getDay());
    }
    return null;
  }
  const clamp = (d, lo, hi) => lo && d < day(lo) ? day(lo) : hi && d > day(hi) ? day(hi) : d;

  /* =====================================================================
     PERIOD — a range of days
     ===================================================================== */
  function presets(t) {
    const y = t.getFullYear(), m = t.getMonth();
    return [
      ["Today", t, t],
      ["Yesterday", add(t, -1), add(t, -1)],
      ["Last 7 days", add(t, -7), t],          // same span as live's default (26 Nov – 3 Dec on 3 Dec)
      ["Last 30 days", add(t, -30), t],
      ["This month", new Date(y, m, 1), t],
      ["Last month", new Date(y, m - 1, 1), new Date(y, m, 0)],
    ];
  }
  function dates(a, b) {
    if (same(a, b)) return dmy(a);
    return a.getFullYear() === b.getFullYear() ? `${dm(a)} – ${dmy(b)}` : `${dmy(a)} – ${dmy(b)}`;
  }
  // in the field: no year when the whole range is in this year (keeps it from being cut off at 288px)
  function short(a, b, t) {
    if (a.getFullYear() !== t.getFullYear() || b.getFullYear() !== t.getFullYear()) return dates(a, b);
    return same(a, b) ? dm(a) : `${dm(a)} – ${dm(b)}`;
  }

  function field(id, label) {
    return `<div class="field period"><span class="field__label" id="lbl-${id}">${label}</span>
      <button type="button" class="ctl is-set" id="f-${id}" data-pop="pop-${id}" data-pop-align="left" aria-haspopup="dialog" aria-expanded="false" aria-labelledby="lbl-${id} f-${id}">${I("calendar")}<span class="ctl__value"></span>${I("chevron-down", "ctl__chev")}</button></div>`;
  }

  function mount(o) {
    const max = o.max || 90;
    o.pops.insertAdjacentHTML("beforeend", `<div class="pop range" id="pop-${o.id}" role="dialog" aria-label="Pick dates" hidden></div>`);
    const pop = document.getElementById(`pop-${o.id}`);
    const trg = () => document.getElementById(`f-${o.id}`);
    // view = first day of the left month · pending = the start day once picked · cursor = the day the keyboard is on
    let view, pending = null, hover = null, cursor = null;
    const inView = d => d >= view && d < month(view, 2);
    const can = d => allowed(d, o) && !(pending && apart(pending, d) >= max);

    function monthHtml(first, side) {
      const y = first.getFullYear(), m = first.getMonth(), days = new Date(y, m + 1, 0).getDate();
      let g = DOW.map(d => `<span class="range__dow">${d}</span>`).join("");
      for (let i = 0; i < first.getDay(); i++) g += `<span></span>`;
      for (let n = 1; n <= days; n++) { const d = new Date(y, m, n); g += `<button type="button" class="range__day" data-t="${d.getTime()}" tabindex="-1" aria-label="${dmy(d)}">${n}</button>`; }
      const prevOff = o.first && add(first, -1) < day(o.first), nextOff = o.last && month(first, 1) > day(o.last);
      return `<div class="range__month"><div class="range__head">
          ${side === "l" ? `<button type="button" class="icon-btn" data-nav="-1" aria-label="Previous month" ${prevOff ? "disabled" : ""}>${I("chevron-left")}</button>` : `<span class="range__navgap"></span>`}
          <span>${MONTH[m]} ${y}</span>
          ${side === "r" ? `<button type="button" class="icon-btn" data-nav="1" aria-label="Next month" ${nextOff ? "disabled" : ""}>${I("chevron-right")}</button>` : `<span class="range__navgap"></span>`}
        </div><div class="range__grid">${g}</div></div>`;
    }

    function draw() {
      const { start, end } = o.get();
      const pick = presets(o.today).find(p => same(p[1], start) && same(p[2], end));
      if (!cursor || !inView(cursor)) cursor = clamp(view, o.first, o.last);
      pop.innerHTML = `<div class="range__presets" role="group" aria-label="Quick picks">${presets(o.today).map((p, i) =>
          `<button type="button" class="pop__item" data-preset="${i}" aria-pressed="${pick && pick[0] === p[0]}" ${allowed(p[1], o) && allowed(p[2], o) ? "" : "disabled"}>${p[0]}</button>`).join("")}</div>
        <div class="range__main"><div class="range__months">${monthHtml(view, "l")}${monthHtml(month(view, 1), "r")}</div>
        <div class="range__note" id="range-note-${o.id}" aria-live="polite"></div></div>`;
      icons(pop);
      paint();
    }

    // classes only — no re-render, so focus stays where it is
    function paint() {
      const cur = o.get();
      let a = cur.start, b = cur.end;
      if (pending) { a = pending; b = hover || pending; if (b < a) [a, b] = [b, a]; }
      pop.querySelectorAll(".range__day").forEach(btn => {
        const d = new Date(+btn.dataset.t);
        const s = same(d, a), e = same(d, b);
        btn.classList.toggle("is-start", s);
        btn.classList.toggle("is-end", e);
        btn.classList.toggle("is-in", d > a && d < b);
        btn.classList.toggle("is-today", same(d, o.today));
        btn.setAttribute("aria-pressed", s || e);
        btn.disabled = !can(d);
        btn.tabIndex = same(d, cursor) ? 0 : -1;
      });
      pop.querySelectorAll("[data-preset]").forEach(b => { if (pending) b.setAttribute("aria-pressed", "false"); });
      pop.querySelector(".range__note").textContent = pending
        ? `Now pick the end date · up to ${max} days`
        : `${dates(cur.start, cur.end)} · ${apart(cur.start, cur.end) + 1} days. Pick a start and end date, up to ${max} days.`;
    }

    const focusDay = () => { const b = pop.querySelector(`.range__day[data-t="${cursor.getTime()}"]`); if (b) b.focus(); };
    function open() {
      const { end } = o.get();
      pending = null; hover = null; cursor = clamp(day(end), o.first, o.last);
      view = month(end, -1);
      draw();
      setTimeout(() => { if (!pop.hidden) focusDay(); });
    }
    function close() { pending = null; hover = null; window.TBL && TBL.closePop(); }
    function choose(a, b) { close(); o.set(a, b); const t = trg(); if (t) t.focus(); }

    pop.addEventListener("click", e => {
      e.stopPropagation();   // keep TBL / page handlers from closing the popover mid-pick
      const nav = e.target.closest("[data-nav]");
      if (nav) { view = month(view, +nav.dataset.nav); draw(); const n = pop.querySelector(`[data-nav="${nav.dataset.nav}"]`); if (n.disabled) focusDay(); else n.focus(); return; }
      const pre = e.target.closest("[data-preset]");
      if (pre) { const p = presets(o.today)[+pre.dataset.preset]; choose(p[1], p[2]); return; }
      const btn = e.target.closest(".range__day");
      if (!btn || btn.disabled) return;
      const d = new Date(+btn.dataset.t);
      cursor = d;
      if (!pending) { pending = d; hover = d; paint(); return; }
      let a = pending, b = d; if (b < a) [a, b] = [b, a];
      choose(a, b);
    });
    pop.addEventListener("mouseover", e => {
      const btn = e.target.closest(".range__day");
      if (!pending || !btn || btn.disabled) return;
      hover = new Date(+btn.dataset.t); paint();
    });
    pop.addEventListener("keydown", e => {
      if (e.key === "Escape") { e.stopPropagation(); close(); const t = trg(); if (t) t.focus(); return; }
      const btn = e.target.closest(".range__day"); if (!btn) return;
      let d = step(new Date(+btn.dataset.t), e); if (!d) return;
      e.preventDefault();
      d = clamp(d, o.first, o.last);
      if (pending) d = clamp(d, add(pending, 1 - max), add(pending, max - 1));
      cursor = d;
      if (pending) hover = d;
      if (!inView(d)) { view = d < view ? month(d) : month(d, -1); draw(); } else paint();
      focusDay();
    });

    function update() {
      const t = trg(); if (!t) return;
      if (!t._period) { t._period = true; t.addEventListener("click", open); }   // runs before TBL opens + places the popover
      const { start, end } = o.get();
      const pick = presets(o.today).find(p => same(p[1], start) && same(p[2], end));
      t.querySelector(".ctl__value").innerHTML = pick ? `${pick[0]}<span class="period__dates">${short(start, end, o.today)}</span>` : short(start, end, o.today);
      t.title = dates(start, end);
    }
    update();
    return { update };
  }

  /* =====================================================================
     DATE — one day
     ===================================================================== */
  function dateField(id, label) {
    return `<div class="field date"><span class="field__label" id="lbl-${id}">${label}</span>
      <button type="button" class="ctl" id="f-${id}" data-pop="pop-${id}" data-pop-align="left" aria-haspopup="dialog" aria-expanded="false" aria-labelledby="lbl-${id} f-${id}">${I("calendar")}<span class="ctl__value">Pick a date</span>${I("chevron-down", "ctl__chev")}</button></div>`;
  }
  function dateCell(id, label) {
    return `<div class="cell-field is-date"><input id="f-${id}" placeholder="DD Mon YYYY" autocomplete="off" aria-label="${label}"><button type="button" class="cell-field__btn" id="b-${id}" data-pop="pop-${id}" aria-haspopup="dialog" aria-expanded="false" aria-label="Open calendar for ${label}">${I("calendar")}</button></div>`;
  }

  // typed dates: day first, any separator, month as a name or a number, year in 2 or 4 digits
  function parse(text) {
    const m = String(text).trim().match(/^(\d{1,2})[\s\-\/.]+([a-z]{3,9}|\d{1,2})[\s\-\/.,]+(\d{4}|\d{2})$/i);
    if (!m) return null;
    const mo = /\d/.test(m[2]) ? +m[2] - 1 : MONTH.findIndex(x => x.toLowerCase().startsWith(m[2].toLowerCase()));
    const y = m[3].length === 2 ? 2000 + +m[3] : +m[3], d = new Date(y, mo, +m[1]);
    return mo >= 0 && d.getMonth() === mo && d.getDate() === +m[1] ? d : null;   // 31 Feb is not a date
  }

  function mountDate(o) {
    o.pops.insertAdjacentHTML("beforeend", `<div class="pop cal" id="pop-${o.id}" role="dialog" aria-label="Pick a date" hidden></div>`);
    const pop = document.getElementById(`pop-${o.id}`);
    const fld = () => document.getElementById(`f-${o.id}`), typed = () => fld() && fld().tagName === "INPUT";
    let view, cursor, quiet = false;   // quiet = opened by a click in the input: leave the caret there

    function draw() {
      const cur = o.get(), start = add(view, -view.getDay());
      let g = DOW.map(d => `<span class="cal__dow">${d}</span>`).join("");
      for (let i = 0; i < 42; i++) {
        const d = add(start, i);
        g += `<button type="button" class="cal__day ${d.getMonth() !== view.getMonth() ? "is-out" : ""} ${same(d, o.today) ? "is-today" : ""}" data-t="${d.getTime()}" tabindex="${same(d, cursor) ? 0 : -1}" aria-pressed="${same(d, cur)}" aria-label="${dmy(d)}" ${allowed(d, o) ? "" : "disabled"}>${d.getDate()}</button>`;
      }
      const prevOff = o.first && add(view, -1) < day(o.first), nextOff = o.last && month(view, 1) > day(o.last);
      const clear = o.optional && cur && !typed();
      pop.innerHTML = `<div class="cal__head"><button type="button" class="icon-btn" data-nav="-1" aria-label="Previous month" ${prevOff ? "disabled" : ""}>${I("chevron-left")}</button><span aria-live="polite">${MONTH[view.getMonth()]} ${view.getFullYear()}</span><button type="button" class="icon-btn" data-nav="1" aria-label="Next month" ${nextOff ? "disabled" : ""}>${I("chevron-right")}</button></div>
        <div class="cal__grid">${g}</div>${o.note || clear ? `<div class="cal__note"><span>${o.note || ""}</span>${clear ? `<button type="button" class="cal__clear">Clear date</button>` : ""}</div>` : ""}`;
      icons(pop);
    }
    const focusDay = () => { const b = pop.querySelector(`.cal__day[data-t="${cursor.getTime()}"]`); if (b) b.focus(); };
    function open() {
      cursor = clamp(day(o.get() || o.today), o.first, o.last);
      view = month(cursor);
      draw();
      if (!quiet) setTimeout(() => { if (!pop.hidden) focusDay(); });
      quiet = false;
    }
    const close = () => window.TBL && TBL.closePop();
    function choose(d) { close(); o.set(d); update(); const f = fld(); if (f) f.focus(); }

    pop.addEventListener("click", e => {
      e.stopPropagation();
      const nav = e.target.closest("[data-nav]");
      if (nav) {
        view = month(view, +nav.dataset.nav); cursor = clamp(view, o.first, o.last); draw();
        const n = pop.querySelector(`[data-nav="${nav.dataset.nav}"]`); if (n.disabled) focusDay(); else n.focus(); return;
      }
      if (e.target.closest(".cal__clear")) { choose(null); return; }
      const btn = e.target.closest(".cal__day"); if (btn && !btn.disabled) choose(new Date(+btn.dataset.t));
    });
    pop.addEventListener("keydown", e => {
      if (e.key === "Escape") { e.stopPropagation(); close(); const f = fld(); if (f) f.focus(); return; }
      const btn = e.target.closest(".cal__day"); if (!btn) return;
      const d = step(new Date(+btn.dataset.t), e); if (!d) return;
      e.preventDefault();
      cursor = clamp(d, o.first, o.last); view = month(cursor);
      draw(); focusDay();
    });

    /* ---------- the field inside a table cell: type a date, or pick one ---------- */
    function setError(msg) {
      const box = fld().closest(".cell-field"), old = box.parentElement.querySelector(".cell-hint");
      box.classList.toggle("is-error", !!msg);
      fld().setAttribute("aria-invalid", !!msg);
      if (old) old.remove();
      if (msg) box.insertAdjacentHTML("afterend", `<span class="cell-hint">${msg}</span>`);
    }
    function commit() {
      const t = fld().value.trim(), cur = o.get();
      if (!t) { if (!o.optional) { setError("Enter a date"); return; } if (cur) o.set(null); update(); return; }
      const d = parse(t);
      if (!d) { setError(`Use a date like ${dmy(o.today)}`); return; }
      if (!allowed(d, o)) { setError(o.last && d > day(o.last) ? `Latest is ${dmy(o.last)}` : `Earliest is ${dmy(o.first)}`); return; }
      if (!same(d, cur)) o.set(d);
      update();
    }

    function update() {
      const f = fld(); if (!f) return;
      const cur = o.get();
      if (typed()) {
        const btn = document.getElementById(`b-${o.id}`);
        if (!f._date) {
          f._date = true;
          btn.addEventListener("click", open);   // runs before TBL opens + places the calendar
          f.addEventListener("click", e => { e.stopPropagation(); if (pop.hidden) { quiet = true; btn.click(); } });
          f.addEventListener("change", commit);
          f.addEventListener("input", () => { setError(""); const d = parse(f.value); if (d && !pop.hidden && allowed(d, o)) { cursor = d; view = month(d); draw(); } });
          f.addEventListener("keydown", e => {
            if (e.key === "ArrowDown") { e.preventDefault(); if (pop.hidden) btn.click(); else focusDay(); }
            if (e.key === "Enter" || e.key === "Tab") close();
          });
        }
        f.value = cur ? dmy(cur) : "";
        setError("");
        return;
      }
      if (!f._date) { f._date = true; f.addEventListener("click", open); }
      f.classList.toggle("is-set", !!cur);
      f.querySelector(".ctl__value").textContent = cur ? dmy(cur) : "Pick a date";
    }
    update();
    return { update };
  }

  window.PERIOD = { field, mount, presets, dates };
  window.DATE = { field: dateField, cell: dateCell, mount: mountDate, parse, text: dmy };
})();
