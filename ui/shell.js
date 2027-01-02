// VAJRA shell: top bar, full-screen menu, page curtain, scroll reveals and press effects.
// It lives on document.body so Streamlit reruns never touch it, and talks to Python through one value: page.
const OUT = "cubic-bezier(.16,1,.3,1)", SWING = "cubic-bezier(.65,.05,0,1)";
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
const letters = (text) => `<span class="vj-roll" aria-hidden="true">${[...text].map((c, i) => `<span style="--i:${i}" data-c="${c === " " ? "\u00a0" : c}">${c === " " ? "&nbsp;" : c}</span>`).join("")}</span>`;

function build() {
  document.getElementById("vj")?.remove();
  const root = el("div"); root.id = "vj";
  root.innerHTML = `
    <header class="vj-bar"><button class="vj-mark" type="button" aria-label="VAJRA home">${letters("VAJRA")}</button>
      <div class="vj-tools"><button class="vj-ctl" type="button" aria-label="Controls"><i class="vj-ink"></i><svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M1 6h20M1 16h20"/><circle cx="7" cy="6" r="3" fill="var(--k)"/><circle cx="15" cy="16" r="3" fill="var(--k)"/></svg>${letters("Controls")}</button>
      <button class="vj-menu" type="button" aria-label="Menu" aria-expanded="false" aria-controls="vj-nav"><i></i><i></i></button></div></header>
    <nav class="vj-nav" id="vj-nav" aria-label="Pages" hidden><div class="vj-list"></div><div class="vj-pic" aria-hidden="true"></div></nav>
    <div class="vj-curtain" aria-hidden="true"><b></b><b></b><b></b><b></b><div class="vj-word"></div><div class="vj-load"><p></p><i></i></div></div>
    <div class="vj-fx" aria-hidden="true"></div><div class="vj-say" role="status"></div>`;
  document.body.append(root); return root;
}

class Shell {
  constructor() {
    this.root = build(); const q = (s) => this.root.querySelector(s);
    Object.assign(this, { bar: q(".vj-bar"), nav: q(".vj-nav"), list: q(".vj-list"), pic: q(".vj-pic"), curtain: q(".vj-curtain"), word: q(".vj-word"), load: q(".vj-load i"), loadText: q(".vj-load p"), fx: q(".vj-fx"), say: q(".vj-say"), btn: q(".vj-menu"), ctl: q(".vj-ctl") });
    this.layers = [...this.curtain.querySelectorAll("b")]; this.items = []; this.open = false; this.busy = false; this.stage = null;
    this.btn.onclick = (e) => { this.burst(e, this.btn); this.toggle(); };
    q(".vj-mark").onclick = () => this.go("Home");
    this.ctl.onclick = (e) => { this.flood(e, this.ctl); this.burst(e, this.ctl); this.sidebar(); };
    this.ctl.onpointerenter = (e) => this.flood(e, this.ctl);
    document.addEventListener("keydown", (e) => {
      if (!this.open) return; if (e.key === "Escape") { this.toggle(false); this.btn.focus(); }
      if (e.key === "Tab") { const f = [this.btn, ...this.list.querySelectorAll("button")], i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
    });
    // The home page lives in a frame of its own; it asks here to change page or the colour of the bar.
    addEventListener("message", (e) => { const d = e.data || {}; if (e.origin !== location.origin) return;
      if (d.vajra === "go" && this.items.some((i) => i.page === d.page)) this.go(d.page);
      if (d.vajra === "menu") this.toggle(true);
      if (d.vajra === "bar") this.bar.classList.toggle("away", !!d.away);
      if (d.vajra === "tone") this.root.classList.toggle("ink", !!d.ink);
      if (d.vajra === "mark") this.root.classList.toggle("nomark", !!d.hide);
      if (d.vajra === "load" && this.busy) this.progress(d.value, d.label); });
    addEventListener("message", (e) => { if (e.data?.vajra === "ready") { this.stage = e.source; this.readyAt?.(); if (!this.busy) this.show(); } });
    let last = 0; document.addEventListener("scroll", (e) => { const t = e.target; if (t.dataset?.testid !== "stMain") return; const y = t.scrollTop; if (Math.abs(y - last) > 6) { this.bar.classList.toggle("away", y > last && y > 140); this.bar.classList.toggle("solid", y > innerHeight * 0.8); last = y; } }, true);
    document.addEventListener("pointerdown", (e) => { const t = e.target.closest?.('summary,[data-testid="stSlider"] [data-rac]:has(>div>input),[role="option"],[data-testid="stSelectbox"],[data-testid="stSidebarCollapseButton"] button,[data-baseweb="select"]'); if (t) this.burst(e, t, 9); }, true);
    Feel.physical(this.btn, { pull: 0.34 }); Feel.physical(this.ctl); Feel.physical(q(".vj-mark"), { pull: 0.18, reach: 8 });
    Feel.reticle((t, b) => (b?.dataset.page ? "Open" : t.closest?.('[data-testid="stPlotlyChart"]') ? "Read values" : ""));
    // The intro can be skipped with a click or any key.
    const skip = () => this.skip?.(); addEventListener("keydown", skip); this.curtain.addEventListener("pointerdown", skip);
    this.reveals();
  }
  update({ page, groups, controls }, send) {
    if (page !== "Home" && this.page === "Home") { this.root.classList.remove("ink", "nomark"); this.bar.classList.remove("away"); } this.send = send; this.ctl.hidden = !controls; if (!this.busy) this.label(this.panelOpen());
    const key = JSON.stringify(groups); if (key !== this.key) { this.key = key; this.fill(groups); }
    this.list.querySelectorAll("button").forEach((b) => b.toggleAttribute("aria-current", b.dataset.page === page));
    if (this.page === undefined) { this.page = page; this.intro(page); return; }
    this.page = page; if (this.pending === page) this.arrived?.();
  }
  fill(groups) {
    this.items = groups.flatMap((g) => g.items); this.list.replaceChildren(); this.pic.replaceChildren(); let n = 0;
    for (const g of groups) {
      const s = el("section"); s.append(el("h2", "", g.name)); const u = el("ul");
      for (const it of g.items) {
        const li = el("li"), b = el("button", "", letters(it.label)); b.type = "button"; b.dataset.page = it.page; b.setAttribute("aria-label", it.label); b.style.setProperty("--n", n++);
        b.onpointerenter = b.onfocus = () => this.peek(it); b.onclick = (e) => { this.burst(e, b); this.go(it.page); }; li.append(b); u.append(li);
      }
      s.append(u); this.list.append(s);
    }
  }
  base() { const f = document.querySelector('iframe[title*="vajra_hangar"]'); if (f?.src) this.from = new URL(".", f.src).href; return this.from || new URL("component/vajra_ui.vajra_hangar/", document.baseURI).href; }
  // The photo opens through a curved mask that grows from the top edge.
  peek(it) {
    if (this.peeked === it.img || innerWidth < 900) return; this.peeked = it.img; const im = el("img"); im.alt = ""; im.src = this.base() + "menu/" + it.img + ".webp"; im.onerror = () => im.remove(); this.pic.append(im);
    const o = calm ? { duration: 1 } : { duration: 900, easing: SWING };
    im.animate([{ clipPath: "ellipse(100% 0% at 50% 0%)", transform: "scale(1.25)" }, { clipPath: "ellipse(150% 130% at 50% 0%)", transform: "scale(1)" }], o).finished.then(() => { while (this.pic.firstChild !== im && im.isConnected) this.pic.firstChild.remove(); }).catch(() => {});
  }
  toggle(on = !this.open) {
    if (on === this.open) return; this.open = on; this.btn.setAttribute("aria-expanded", on); this.btn.setAttribute("aria-label", on ? "Close menu" : "Menu"); this.root.classList.toggle("open", on); clearTimeout(this.hide);
    if (on) { this.nav.hidden = false; void this.nav.offsetWidth; this.nav.classList.add("in"); this.peeked = null; const it = this.items.find((i) => i.page === this.page) || this.items[0]; if (it) this.peek(it); this.list.querySelector("[aria-current]")?.focus({ preventScroll: true }); }
    else { this.nav.classList.remove("in"); this.hide = setTimeout(() => { this.nav.hidden = true; }, calm ? 0 : 800); }
  }
  // Streamlit exposes no state for its panel, so read it from where the panel is on screen.
  panelOpen() { const r = document.querySelector('[data-testid="stSidebar"]')?.getBoundingClientRect(); return !!r && r.width > 20 && r.right > 20; }
  sidebar() {
    const open = this.panelOpen(); document.querySelector(open ? '[data-testid="stSidebarCollapseButton"] button' : '[data-testid="stExpandSidebarButton"]')?.click();
    clearTimeout(this.sync); this.label(!open); this.sync = setTimeout(() => this.label(this.panelOpen()), 700);
  }
  label(open) { const t = open ? "Close" : "Controls"; if (this.ctl.getAttribute("aria-label") === t) return; this.ctl.setAttribute("aria-label", t); this.ctl.setAttribute("aria-expanded", open); this.ctl.querySelector(".vj-roll").outerHTML = letters(t); if (!calm) this.ctl.querySelectorAll(".vj-roll span").forEach((e, i) => e.animate([{ transform: "translateY(116%)" }, { transform: "none" }], { duration: 520, delay: i * 22, easing: OUT, fill: "backwards" })); }
  show() { try { this.stage?.postMessage({ vajra: "show" }, "*"); } catch { /* frame was replaced */ } }

  // The bar shows what has really finished: fonts, the 3D code, the model, the first frames.
  progress(v, text) {
    if (v < this.done) return; this.done = v; this.load.style.transform = `scaleX(${v})`; if (text && text !== this.loadText.textContent) { this.loadText.textContent = text; if (!calm) this.loadText.animate([{ transform: "translateY(100%)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 320, easing: OUT }); }
  }

  /* ---- page curtain: saffron, white and green sweep up, then the name lands on black ---- */
  spell(text) {
    this.word.innerHTML = [...text].map((c) => `<span><em>${c === " " ? "&nbsp;" : c}</em></span>`).join(""); this.word.style.fontSize = "100px";
    this.word.style.fontSize = Math.min(innerHeight * 0.34, (innerWidth * 0.9 / [...this.word.children].reduce((n, e) => n + e.offsetWidth, 1)) * 100) + "px";
  }
  async cover(text) {
    this.curtain.classList.add("on"); this.spell(text); this.say.textContent = "Opening " + text;
    const D = calm ? 1 : 820, step = calm ? 0 : 110;
    const a = this.layers.map((b, i) => b.animate([{ transform: "translateY(105%)" }, { transform: "translateY(0)" }], { duration: D, delay: i * step, easing: SWING, fill: "both" }));
    this.word.querySelectorAll("em").forEach((e, i) => e.animate([{ transform: "translateY(115%) rotate(10deg)" }, { transform: "none" }], { duration: calm ? 1 : 900, delay: calm ? 0 : 430 + i * 38, easing: OUT, fill: "both" }));
    this.done = -1; this.progress(0, "Opening page"); await a[a.length - 1].finished;
  }
  async uncover() {
    this.progress(1, "Ready"); await wait(calm ? 0 : 260);
    const em = [...this.word.querySelectorAll("em")]; em.forEach((e, i) => e.animate([{ transform: "none" }, { transform: "translateY(-118%) rotate(-8deg)" }], { duration: calm ? 1 : 560, delay: calm ? 0 : i * 24, easing: SWING, fill: "both" }));
    await wait(calm ? 0 : 260); this.show();
    const L = [...this.layers].reverse(), a = L.map((b, i) => b.animate([{ transform: "translateY(0)" }, { transform: "translateY(-105%)" }], { duration: calm ? 1 : 880, delay: calm ? 0 : i * 80, easing: SWING, fill: "both" }));
    await a[a.length - 1].finished; this.curtain.classList.remove("on"); this.say.textContent = "";
  }
  async intro(page) {
    this.busy = true; const it = this.items.find((i) => i.page === page); this.curtain.classList.add("on"); this.layers.forEach((b) => b.animate([{ transform: "translateY(0)" }, { transform: "translateY(0)" }], { duration: 1, fill: "both" }));
    try { await Promise.race([document.fonts.load('900 100px "Vajra Display"'), wait(700)]); } catch { /* fallback face */ }
    this.spell("VAJRA"); this.word.querySelectorAll("em").forEach((e, i) => e.animate([{ transform: "translateY(115%) rotate(10deg)" }, { transform: "none" }], { duration: calm ? 1 : 1000, delay: calm ? 0 : i * 70, easing: OUT, fill: "both" }));
    this.done = -1; this.progress(0.08, "Starting");
    const skipped = new Promise((r) => { this.skip = r; });
    await Promise.race([skipped, Promise.all([wait(calm ? 0 : 1300), this.stage || !it?.stage ? 0 : Promise.race([new Promise((r) => { this.readyAt = r; }), wait(8000)])])]); this.skip = null; await this.uncover(); this.busy = false;
  }
  async go(page) {
    if (!page || this.busy) return; if (page === this.page) { this.toggle(false); document.querySelector('[data-testid="stMain"]')?.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }); return; }
    this.busy = true; const it = this.items.find((i) => i.page === page);
    try {
      await this.cover(it.word); this.toggle(false); this.nav.hidden = true; this.bar.classList.remove("away", "solid"); document.querySelector('[data-testid="stMain"]')?.scrollTo(0, 0);
      if (this.panelOpen() && innerWidth < 900) this.sidebar();
      this.stage = null; const here = new Promise((r) => { this.arrived = r; }), ready = it.stage ? new Promise((r) => { this.readyAt = r; }) : here.then(() => wait(650));
      this.pending = page; this.send(page); await Promise.race([Promise.all([here, ready]), wait(9000)]); await wait(120); await this.uncover();
    } finally { this.pending = this.arrived = this.readyAt = null; this.busy = false; }
  }

  /* ---- press effects ---- */
  flood(e, b) { const r = b.getBoundingClientRect(), i = b.querySelector(".vj-ink"); i.style.left = (e.clientX || r.left + r.width / 2) - r.left + "px"; i.style.top = (e.clientY || r.top + r.height / 2) - r.top + "px"; }
  burst(e, t, n = 18) {
    if (calm) return; const r = t.getBoundingClientRect(), x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2, ring = el("i", "ring"); ring.style.cssText = `left:${x}px;top:${y}px`; this.fx.append(ring);
    ring.animate([{ transform: "translate(-50%,-50%) scale(.1)", opacity: 1 }, { transform: "translate(-50%,-50%) scale(1)", opacity: 0 }], { duration: 620, easing: OUT }).onfinish = () => ring.remove();
    for (let i = 0; i < n; i++) { const s = el("i", "spark"), a = (i / n) * 360 + Math.random() * 18, d = 34 + Math.random() * (n > 10 ? 120 : 52); s.style.cssText = `left:${x}px;top:${y}px;width:${8 + Math.random() * 20}px`; this.fx.append(s); s.animate([{ transform: `rotate(${a}deg) translateX(6px) scaleX(.3)` }, { transform: `rotate(${a}deg) translateX(${d}px) scaleX(1)`, offset: 0.45 }, { transform: `rotate(${a}deg) translateX(${d * 1.3}px) scaleX(0)` }], { duration: 420 + Math.random() * 300, easing: OUT }).onfinish = () => s.remove(); }
  }
  // Each block plays its entrance once. Nothing is hidden beforehand, so a missed event can never lose content.
  reveals() {
    if (calm) return; const seen = new WeakSet(), sel = '[data-testid="stMain"] :is(.section-header,.hud-card,.alert-box,[data-testid="stPlotlyChart"],[data-testid="stExpander"],[data-testid="stDataFrame"])';
    const io = new IntersectionObserver((list) => { for (const { isIntersecting, target: t } of list) { if (!isIntersecting) continue; io.unobserve(t); if (this.curtain.classList.contains("on")) continue;
      if (t.matches(".section-header")) t.animate([{ clipPath: "inset(0 0 100% 0)", transform: "translateY(70%) skewY(4deg)" }, { clipPath: "inset(-10% -10% -20% -10%)", transform: "none" }], { duration: 1000, easing: OUT });
      else if (t.matches('[data-testid="stPlotlyChart"]')) t.animate([{ clipPath: "ellipse(100% 0% at 50% 0%)", transform: "translateY(60px)" }, { clipPath: "ellipse(150% 140% at 50% 0%)", transform: "none" }], { duration: 1150, easing: SWING });
      else t.animate([{ opacity: 0, transform: "translateY(36px)" }, { opacity: 1, transform: "none" }], { duration: 800, easing: OUT }); } }, { rootMargin: "0px 0px -4% 0px" });
    const scan = () => document.querySelectorAll(sel).forEach((t) => { if (!seen.has(t)) { seen.add(t); io.observe(t); } }); let q = 0;
    new MutationObserver(() => { if (!q) q = setTimeout(() => { q = 0; scan(); }, 120); }).observe(document.body, { childList: true, subtree: true }); scan();
  }
}

export default function ({ data, setStateValue }) {
  const s = (window.__vajraShell ||= new Shell()); s.update(data, (page) => setStateValue("page", page));
}
