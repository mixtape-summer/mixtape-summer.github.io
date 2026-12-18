/* miXtape — page behavior. Content lives in js/content.js */
(() => {
  const C = window.MIXTAPE;
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, attrs = {}, html = "") => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    if (html) n.innerHTML = html;
    return n;
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Ticker (duplicated for seamless loop) ---------- */
  const items = C.ticker.map((t) => `<span>${esc(t)}</span>`).join("");
  $("#ticker").innerHTML = items + items;

  /* ---------- About: typewriter into Notepad ---------- */
  const about = $("#about-text");
  const paras = C.about;
  const typeAbout = () => {
    if (reduced) { about.innerHTML = paras.map((p) => `<p>${esc(p)}</p>`).join("") + '<span class="caret"></span>'; return; }
    let pi = 0, ci = 0, p = el("p");
    about.append(p);
    const caret = el("span", { class: "caret" });
    p.append(caret);
    const step = () => {
      if (pi >= paras.length) return;
      const txt = paras[pi];
      const chunk = txt.slice(ci, ci + 3);
      caret.before(document.createTextNode(chunk));
      ci += 3;
      if (ci >= txt.length) {
        pi++; ci = 0;
        if (pi < paras.length) { p = el("p"); about.append(p); p.append(caret); }
      }
      setTimeout(step, 14);
    };
    step();
  };
  const aboutObs = new IntersectionObserver((es) => {
    if (es[0].isIntersecting) { typeAbout(); aboutObs.disconnect(); }
  }, { threshold: 0.3 });
  aboutObs.observe(about);

  /* ---------- Lineup ---------- */
  $("#top-n").textContent = C.lineup.length;
  $("#lineup").innerHTML = C.lineup.map((m) => `
    <div class="member">
      <div class="pic"><img src="assets/img/${esc(m.photo)}_sm.jpg" alt="${esc(m.name)}, ${esc(m.role)}" style="object-position:${esc(m.pos || "50% 30%")}" loading="lazy"></div>
      <div class="name">${esc(m.name)}</div>
      <div class="role">${esc(m.role)}</div>
      <div class="mood">Mood: ${esc(m.mood || "rockin'")}</div>
      <span class="online">ONLINE NOW!</span>
    </div>`).join("");

  /* ---------- J-card ---------- */
  $("#sides").innerHTML = C.sides.map((s) => `
    <div class="side">
      <span class="side-label">${esc(s.label)}</span>
      <h3>${esc(s.title)}</h3>
      <ol>${s.songs.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>
    </div>`).join("");

  /* ---------- VHS clips + CRT ---------- */
  const video = $("#tv-video"), osd = $("#tv-osd"), stat = $("#tv-static"), shelf = $("#shelf");
  const spineColors = ["#ffe14d", "#ff2bd6", "#22e4ff", "#b6ff3b", "#ff8a1f"];
  let osdTimer;
  const showOSD = (t, hold) => {
    osd.textContent = t; osd.style.opacity = 1;
    clearTimeout(osdTimer);
    if (!hold) osdTimer = setTimeout(() => (osd.style.opacity = 0), 1800);
  };
  const loadClip = (i, play) => {
    const c = C.clips[i];
    video.src = `assets/video/${c.file}.mp4`;
    video.poster = `assets/video/${c.file}.jpg`;
    shelf.querySelectorAll(".vhs").forEach((b, j) => b.setAttribute("aria-current", j === i ? "true" : "false"));
    stat.classList.remove("on"); void stat.offsetWidth; stat.classList.add("on");
    showOSD(`CH ${String(i + 1).padStart(2, "0")}`);
    if (play) video.play().catch(() => {});
  };
  C.clips.forEach((c, i) => {
    const b = el("button", { class: "vhs", type: "button", role: "listitem", style: `--spine:${spineColors[i % spineColors.length]}` },
      `<img class="vhs-thumb" src="assets/video/${esc(c.file)}.jpg" alt="" loading="lazy"><span>${esc(c.label)}</span><span class="vhs-rt">SP</span>`);
    b.addEventListener("click", () => loadClip(i, true));
    shelf.append(b);
  });
  if (C.clips.length) loadClip(0, false);
  video.addEventListener("play", () => showOSD("PLAY ▶"));
  video.addEventListener("pause", () => showOSD("PAUSE ❚❚", true));
  video.addEventListener("ended", () => {
    const cur = [...shelf.children].findIndex((b) => b.getAttribute("aria-current") === "true");
    loadClip((cur + 1) % C.clips.length, true);
  });

  /* ---------- Gallery + lightbox ---------- */
  const gallery = $("#gallery");
  const full = [];
  C.photos.forEach((p, i) => {
    full.push({ src: `assets/img/${p.file}.jpg`, alt: p.alt });
    const fig = el("figure", { class: "shot", tabindex: "0", role: "button", "aria-label": `Open photo: ${p.alt}` },
      `<img src="assets/img/${esc(p.file)}_sm.jpg" alt="${esc(p.alt)}" loading="lazy">${p.date ? `<span class="stamp">${esc(p.date)}</span>` : ""}`);
    fig.addEventListener("click", () => openLB(i));
    fig.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLB(i); } });
    gallery.append(fig);
  });
  const lb = $("#lightbox"), lbImg = $("#lb-img");
  let lbIdx = 0, lbList = full, lastFocus;
  const showLB = () => { lbImg.src = lbList[lbIdx].src; lbImg.alt = lbList[lbIdx].alt; };
  const openLB = (i, list = full) => { lastFocus = document.activeElement; lbList = list; lbIdx = i; showLB(); lb.hidden = false; $(".lb-close").focus(); document.body.style.overflow = "hidden"; };
  const closeLB = () => { lb.hidden = true; document.body.style.overflow = ""; lastFocus && lastFocus.focus(); };
  const navLB = (d) => { lbIdx = (lbIdx + d + lbList.length) % lbList.length; showLB(); };
  $(".lb-close").onclick = closeLB;
  $(".lb-prev").onclick = () => navLB(-1);
  $(".lb-next").onclick = () => navLB(1);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLB(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLB();
    if (e.key === "ArrowLeft") navLB(-1);
    if (e.key === "ArrowRight") navLB(1);
  });
  document.querySelectorAll(".zoomable").forEach((img) =>
    img.addEventListener("click", () => openLB(0, [{ src: img.dataset.full, alt: img.alt }])));

  /* ---------- Shows ---------- */
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const upcoming = C.shows
    .filter((s) => new Date(s.date + "T23:59:59") >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
  const fmt = (d) => new Date(d + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" }).toUpperCase();
  $("#shows-list").innerHTML = upcoming.length
    ? upcoming.map((s) => `<div class="show"><span>${fmt(s.date)}</span><span>${esc(s.venue)}</span><span>${esc(s.city || "")}</span>${s.link ? `<a href="${esc(s.link)}" target="_blank" rel="noopener">INFO ›</a>` : "<span></span>"}</div>`).join("")
    : `<div class="show-empty">NEW DATES LOADING<span class="blink">_</span><small>Want miXtape at your thing? Scroll down and book us.</small></div>`;

  /* ---------- Booking IM ---------- */
  const mailBtn = $("#mail-btn");
  if (C.email) {
    mailBtn.href = `mailto:${C.email}?subject=${encodeURIComponent("Booking miXtape")}`;
  } else {
    mailBtn.hidden = true;
  }
  $("#socials").innerHTML = C.socials.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join("");
  const chat = [
    ["them", "miXtape", "hey!! u there?"],
    ["you", "next_party_host", "ya whats up"],
    ["them", "miXtape", "u need a band 4 ur wedding / bar / block party / reunion?? 🎸"],
    ["you", "next_party_host", "omg maybe… what do u play"],
    ["them", "miXtape", "80s, 90s, 2000s. all the hits. everyone dances. guaranteed* :)"],
    ["them", "miXtape", C.email ? `email us → ${C.email} and tell us the date!!` : "send us a message and tell us the date!!"],
  ];
  const log = $("#im-log");
  const runChat = () => {
    let i = 0;
    const next = () => {
      if (i >= chat.length) return;
      const [cls, who, msg] = chat[i++];
      const typing = el("p", { class: "typing" }, `${esc(who)} is typing…`);
      log.append(typing);
      setTimeout(() => {
        typing.remove();
        log.append(el("p", {}, `<span class="who ${cls}">${esc(who)}:</span> ${esc(msg)}`));
        next();
      }, reduced ? 0 : 500 + msg.length * 12);
    };
    next();
  };
  const imObs = new IntersectionObserver((es) => { if (es[0].isIntersecting) { runChat(); imObs.disconnect(); } }, { threshold: 0.4 });
  imObs.observe(log);
  $("#buddy-count").textContent = C.lineup.length;
  $("#buddy-count").nextSibling.textContent = `/${C.lineup.length})`;
  $("#buddies").innerHTML = C.lineup.map((m) => `<li><span class="dot dot-on"></span>${esc(m.role.split(" ")[0].toLowerCase())}_${esc(m.name.split(" ")[0].toLowerCase())}</li>`).join("");

  /* ---------- Reveal on scroll ---------- */
  const rev = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rev.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll("[data-reveal]").forEach((n) => rev.observe(n));

  /* ---------- HUD clock, taskbar clock, tape counter ---------- */
  const t0 = Date.now();
  const hudTime = $("#hud-time"), clock = $("#clock"), counter = $("#counter");
  const now = new Date();
  $("#hud-date").textContent = now.toLocaleDateString("en-US", { month: "short", day: "2-digit" }).toUpperCase().replace(" ", ".") + " " + now.getFullYear();
  $("#year").textContent = now.getFullYear();
  const tick = () => {
    const s = Math.floor((Date.now() - t0) / 1000);
    hudTime.textContent = `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
    clock.textContent = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  };
  tick(); setInterval(tick, 1000);
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    counter.textContent = String(Math.round((scrollY / Math.max(max, 1)) * 999)).padStart(3, "0");
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- Taskbar active section ---------- */
  const links = [...document.querySelectorAll(".task-items a")];
  const secObs = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${e.target.id}`));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section").forEach((s) => secObs.observe(s));

  /* ---------- Konami code → radical mode ---------- */
  const code = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let k = 0;
  addEventListener("keydown", (e) => {
    k = e.key === code[k] ? k + 1 : e.key === code[0] ? 1 : 0;
    if (k === code.length) { document.body.classList.toggle("radical"); k = 0; }
  });
})();
