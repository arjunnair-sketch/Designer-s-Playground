/* =====================================================================
   PERIOD — one date field instead of two (Start Date + End Date).
   Your Stock Summary rule: "From Date + To Date → one period control with
   calendar icon and presets ('Last 30 days')".

   PERIOD.field(id, label)        → HTML for the trigger (label above, 288px)
   PERIOD.mount({ id, pops, today, max, get, set }) → builds the popover in
     `pops`, wires it, returns { update } — call update() after each render.
       get() → { start, end }   set(start, end) applies the new range
       max = most days a range may cover (90 = live's limit)

   Popover: presets on the left, two months on the right. Pick a preset, or
   click a start day and an end day. Days that would make the range longer
   than `max` grey out once a start day is picked (so live's
   "Date range must between 90 days." error can't happen).
   Clicks inside the popover stop at the popover, so TBL / page handlers
   don't close it while you pick.
   ===================================================================== */
(function () {
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const I = (n, c = "") => `<i data-lucide="${n}" class="icon ${c}"></i>`;
  const day = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const add = (d, n) => { const x = day(d); x.setDate(x.getDate() + n); return x; };
  const apart = (a, b) => Math.round(Math.abs(day(b) - day(a)) / 864e5);
  const same = (a, b) => !!a && !!b && day(a).getTime() === day(b).getTime();
  const dmy = d => `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}`;
  const dm = d => `${d.getDate()} ${MON[d.getMonth()]}`;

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
      <button class="ctl is-set" id="f-${id}" data-pop="pop-${id}" data-pop-align="left" aria-haspopup="dialog" aria-labelledby="lbl-${id} f-${id}">${I("calendar")}<span class="ctl__value"></span>${I("chevron-down", "ctl__chev")}</button></div>`;
  }

  function mount(o) {
    const max = o.max || 90;
    o.pops.insertAdjacentHTML("beforeend", `<div class="pop range" id="pop-${o.id}" role="dialog" aria-label="Pick dates" hidden></div>`);
    const pop = document.getElementById(`pop-${o.id}`);
    const trg = () => document.getElementById(`f-${o.id}`);
    let view, pending = null, hover = null;   // view = first day of the left month

    function monthHtml(first, side) {
      const y = first.getFullYear(), m = first.getMonth(), days = new Date(y, m + 1, 0).getDate();
      let g = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(d => `<span class="range__dow">${d}</span>`).join("");
      for (let i = 0; i < first.getDay(); i++) g += `<span></span>`;
      for (let n = 1; n <= days; n++) { const d = new Date(y, m, n); g += `<button type="button" class="range__day" data-t="${d.getTime()}" aria-label="${dmy(d)}">${n}</button>`; }
      return `<div class="range__month"><div class="range__head">
          ${side === "l" ? `<button type="button" class="icon-btn" data-nav="-1" aria-label="Previous month">${I("chevron-left")}</button>` : `<span class="range__navgap"></span>`}
          <span>${MONTH[m]} ${y}</span>
          ${side === "r" ? `<button type="button" class="icon-btn" data-nav="1" aria-label="Next month">${I("chevron-right")}</button>` : `<span class="range__navgap"></span>`}
        </div><div class="range__grid">${g}</div></div>`;
    }

    function draw() {
      const { start, end } = o.get();
      const right = new Date(view.getFullYear(), view.getMonth() + 1, 1);
      const pick = presets(o.today).find(p => same(p[1], start) && same(p[2], end));
      pop.innerHTML = `<div class="range__presets" role="group" aria-label="Quick picks">${presets(o.today).map((p, i) =>
          `<button type="button" class="pop__item" data-preset="${i}" aria-pressed="${pick && pick[0] === p[0]}">${p[0]}</button>`).join("")}</div>
        <div class="range__main"><div class="range__months">${monthHtml(view, "l")}${monthHtml(right, "r")}</div>
        <div class="range__note" id="range-note-${o.id}"></div></div>`;
      window.TBL && TBL.icons(pop);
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
        btn.disabled = !!pending && apart(pending, d) >= max;
      });
      pop.querySelectorAll("[data-preset]").forEach(b => { if (pending) b.setAttribute("aria-pressed", "false"); });
      pop.querySelector(".range__note").textContent = pending
        ? `Now pick the end date · up to ${max} days`
        : `${dates(cur.start, cur.end)} · ${apart(cur.start, cur.end) + 1} days. Pick a start and end date, up to ${max} days.`;
    }

    function open() {
      const { end } = o.get();
      pending = null; hover = null;
      view = new Date(end.getFullYear(), end.getMonth() - 1, 1);
      draw();
    }
    function close() { pending = null; hover = null; window.TBL && TBL.closePop(); }

    pop.addEventListener("click", e => {
      e.stopPropagation();   // keep TBL / page handlers from closing the popover mid-pick
      const nav = e.target.closest("[data-nav]");
      if (nav) { view = new Date(view.getFullYear(), view.getMonth() + (+nav.dataset.nav), 1); draw(); pop.querySelector(`[data-nav="${nav.dataset.nav}"]`).focus(); return; }
      const pre = e.target.closest("[data-preset]");
      if (pre) { const p = presets(o.today)[+pre.dataset.preset]; close(); o.set(p[1], p[2]); return; }
      const btn = e.target.closest(".range__day");
      if (!btn || btn.disabled) return;
      const d = new Date(+btn.dataset.t);
      if (!pending) { pending = d; hover = d; paint(); return; }
      let a = pending, b = d; if (b < a) [a, b] = [b, a];
      close(); o.set(a, b);
    });
    pop.addEventListener("mouseover", e => {
      const btn = e.target.closest(".range__day");
      if (!pending || !btn || btn.disabled) return;
      hover = new Date(+btn.dataset.t); paint();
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

  window.PERIOD = { field, mount, presets, dates };
})();
