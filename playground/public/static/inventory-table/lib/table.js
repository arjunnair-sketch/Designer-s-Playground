/* =====================================================================
   TABLE behaviours (vanilla JS, no build step)
   - icons:     <i data-lucide="name" class="icon ..."> → inline SVG
   - sticky:    shadows on frozen columns while scrolled
   - select:    row checkboxes, select-all (indeterminate), bulk toolbar
   - sort:      header buttons cycle asc → desc → off
   - expand:    detail rows
   - pop:       kebab / columns / filter menus
   - density:   compact · default · comfortable
   ===================================================================== */
(function () {
  const T = (window.TBL = window.TBL || {});

  /* Render only <i data-lucide> placeholders. (lucide.createIcons() also
     re-replaces SVGs it already drew, which swaps the element under the
     cursor mid-click and breaks buttons.) */
  T.icons = function (root) {
    if (!window.lucide) return;
    (root || document).querySelectorAll("i[data-lucide]").forEach(el => {
      const name = el.getAttribute("data-lucide");
      const node = window.lucide.icons[name.replace(/(^|-)([a-z0-9])/g, (m, a, b) => b.toUpperCase())];
      if (!node) return;
      const svg = window.lucide.createElement(node);
      svg.setAttribute("class", ("lucide lucide-" + name + " " + el.className).trim());
      svg.setAttribute("stroke-width", el.dataset.stroke || "1.75");
      svg.setAttribute("aria-hidden", "true");
      if (el.getAttribute("style")) svg.setAttribute("style", el.getAttribute("style"));
      el.replaceWith(svg);
    });
  };

  function setIcon(host, name) {
    const old = host.querySelector("svg, i[data-lucide]");
    const i = document.createElement("i");
    i.setAttribute("data-lucide", name);
    i.setAttribute("class", "icon");
    if (old) old.replaceWith(i); else host.appendChild(i);
    T.icons(host);
  }
  T.setIcon = setIcon;

  /* ---------- sticky column shadows ---------- */
  T.sticky = function (frame) {
    const sc = frame.querySelector(".tbl-scroll");
    if (!sc) return;
    const upd = () => {
      frame.classList.toggle("is-scrolled-x", sc.scrollLeft > 0);
      frame.classList.toggle("is-scroll-end", sc.scrollLeft + sc.clientWidth >= sc.scrollWidth - 1);
    };
    sc.addEventListener("scroll", upd, { passive: true });
    window.addEventListener("resize", upd);
    upd();
  };

  /* ---------- selection + bulk toolbar ---------- */
  T.select = function (frame) {
    const all = frame.querySelector(".cb[data-select-all]");
    const own = el => el.closest(".tbl-frame") === frame;   // ignore tables nested inside this one
    const rows = () => [...frame.querySelectorAll(".cb[data-select-row]")].filter(c => !c.disabled && own(c));
    const bar = frame.querySelector(".tbl-toolbar[data-bulk]");
    const sync = () => {
      const r = rows(), n = r.filter(c => c.checked).length;
      r.forEach(c => c.closest("tr").classList.toggle("is-selected", c.checked));
      if (all) { all.checked = n > 0 && n === r.length; all.indeterminate = n > 0 && n < r.length; }
      if (bar) {
        bar.hidden = n === 0;
        const def = frame.querySelector(".tbl-toolbar[data-default]");
        if (def) def.hidden = n > 0;
        bar.querySelectorAll("[data-bulk-count]").forEach(el => (el.textContent = n));
      }
      frame.dispatchEvent(new CustomEvent("tbl:select", { detail: { count: n } }));
    };
    frame.addEventListener("change", e => {
      if (!own(e.target)) return;
      if (e.target.matches("[data-select-all]")) rows().forEach(c => (c.checked = e.target.checked));
      if (e.target.matches("[data-select-all], [data-select-row]")) sync();
    });
    frame.addEventListener("click", e => {
      if (e.target.closest("[data-bulk-clear]")) { rows().forEach(c => (c.checked = false)); sync(); }
    });
    T._syncSelect = sync;
    sync();
  };

  /* ---------- sort (UI + DOM order) ---------- */
  T.sort = function (frame, onSort) {
    frame.addEventListener("click", e => {
      const btn = e.target.closest(".th-sort");
      if (!btn || btn.closest(".tbl-frame") !== frame || btn.closest(".th").classList.contains("is-disabled")) return;
      const th = btn.closest(".th");
      const cur = th.getAttribute("aria-sort") || "none";
      const next = cur === "none" ? "ascending" : cur === "ascending" ? "descending" : "none";
      frame.querySelectorAll(".th[aria-sort]").forEach(o => {
        if (o !== th && o.closest(".tbl-frame") === frame) { o.setAttribute("aria-sort", "none"); o.classList.remove("is-sorted"); setIcon(o.querySelector(".th-sort"), "arrow-up-down"); }
      });
      th.setAttribute("aria-sort", next);
      th.classList.toggle("is-sorted", next !== "none");
      setIcon(btn, next === "ascending" ? "arrow-up" : next === "descending" ? "arrow-down" : "arrow-up-down");
      if (onSort) { onSort(btn.dataset.key, next); return; }
      // generic DOM sort by column index + data-v
      const table = th.closest("table"), tb = table.tBodies[0];
      const idx = [...th.parentElement.children].indexOf(th);
      const groups = [...tb.rows].filter(r => !r.classList.contains("tr-detail")).map(r => {
        const d = r.nextElementSibling && r.nextElementSibling.classList.contains("tr-detail") ? r.nextElementSibling : null;
        return { r, d, i: +r.dataset.i || 0 };
      });
      const val = g => { const c = g.r.cells[idx]; const v = c && (c.dataset.v ?? c.textContent.trim()); return isNaN(+v) ? String(v).toLowerCase() : +v; };
      groups.sort((a, b) => next === "none" ? a.i - b.i : (val(a) > val(b) ? 1 : val(a) < val(b) ? -1 : 0) * (next === "ascending" ? 1 : -1));
      groups.forEach(g => { tb.appendChild(g.r); if (g.d) tb.appendChild(g.d); });
    });
  };

  /* ---------- expandable rows ---------- */
  T.expand = function (frame) {
    frame.addEventListener("click", e => {
      const b = e.target.closest(".expand-btn");
      if (!b || b.closest(".tbl-frame") !== frame) return;
      const tr = b.closest("tr"), det = tr.nextElementSibling;
      const open = !tr.classList.contains("is-expanded");
      tr.classList.toggle("is-expanded", open);
      b.setAttribute("aria-expanded", open);
      if (det && det.classList.contains("tr-detail")) det.hidden = !open;
    });
  };

  /* ---------- popovers ---------- */
  let openPop = null;
  function closePop() { if (openPop) { openPop.hidden = true; openPop._trigger && openPop._trigger.setAttribute("aria-expanded", "false"); openPop = null; } }
  // fixed positioning under (or above, if no room) the trigger; follows it on scroll
  function placePop(pop, trg) {
    const r = trg.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight || r.width === 0) { closePop(); return; }
    const w = pop.offsetWidth, h = pop.offsetHeight;
    let left = trg.dataset.popAlign === "left" ? r.left : r.right - w;
    left = Math.min(Math.max(8, left), window.innerWidth - w - 8);
    let top = r.bottom + 6;
    if (top + h > window.innerHeight - 8 && r.top - h - 6 > 8) top = r.top - h - 6;
    pop.style.position = "fixed";
    pop.style.left = left + "px";
    pop.style.top = top + "px";
  }
  document.addEventListener("click", e => {
    const trg = e.target.closest("[data-pop]");
    if (trg) {
      e.stopPropagation();
      const pop = document.getElementById(trg.dataset.pop);
      if (!pop) return;
      if (openPop === pop && pop._trigger === trg) { closePop(); return; }
      closePop();
      pop.hidden = false;
      pop._trigger = trg; trg.setAttribute("aria-expanded", "true");
      openPop = pop;
      placePop(pop, trg);
      return;
    }
    if (openPop && !e.target.closest(".pop")) closePop();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closePop(); });
  window.addEventListener("resize", closePop);
  document.addEventListener("scroll", () => { if (openPop) placePop(openPop, openPop._trigger); }, true);
  T.closePop = closePop;

  /* ---------- density ---------- */
  T.density = function (control, frames) {
    control.addEventListener("click", e => {
      const b = e.target.closest("[data-density-set]");
      if (!b) return;
      control.querySelectorAll("[data-density-set]").forEach(x => x.setAttribute("aria-pressed", x === b));
      (typeof frames === "function" ? frames() : frames).forEach(f => (f.dataset.density = b.dataset.densitySet));
    });
  };

  /* ---------- grouped header: the line that starts each group ----------
     Reads the colspans of thead > tr.tr-groups and gives the first cell of every
     group after the first .is-group-start, in the header and in every body row.
     Call again after re-rendering rows (sorting moves rows, so it keeps them). */
  T.groups = function (frame) {
    const table = frame.querySelector(".tbl-scroll > table") || frame.querySelector("table");
    const gr = table && table.tHead && table.tHead.querySelector("tr.tr-groups");
    if (!gr) return;
    const starts = new Set(); let col = 0;
    [...gr.cells].forEach((c, i) => { c.classList.toggle("is-group-start", i > 0); if (i > 0) starts.add(col); col += c.colSpan || 1; });
    const mark = row => { let x = 0; [...row.cells].forEach(c => { c.classList.toggle("is-group-start", starts.has(x)); x += c.colSpan || 1; }); };
    [...table.tHead.rows].filter(r => r !== gr).forEach(mark);
    [...table.tBodies].forEach(tb => [...tb.rows].forEach(r => { if (!r.classList.contains("tr-detail")) mark(r); }));
    if (table.tFoot) [...table.tFoot.rows].forEach(mark);
    // labels slide along on sideways scroll, stopping at the frozen columns' edge
    [...gr.cells].forEach(c => { if (c.textContent.trim() && !c.querySelector(".th-group__label")) c.innerHTML = `<span class="th-group__label">${c.innerHTML}</span>`; });
    const colRow = [...table.tHead.rows].find(r => r !== gr);
    const pin = colRow ? [...colRow.cells].filter(c => c.classList.contains("is-sticky-l")).reduce((w, c) => w + c.offsetWidth, 0) : 0;
    table.style.setProperty("--group-pin", pin + "px");
  };

  /* ---------- init everything on the page ---------- */
  T.init = function (root) {
    T.icons(root);
    (root || document).querySelectorAll(".tbl-frame[data-live]").forEach(f => { T.sticky(f); T.select(f); T.expand(f); T.groups(f); if (!f.hasAttribute("data-custom-sort")) T.sort(f); });
  };
})();
