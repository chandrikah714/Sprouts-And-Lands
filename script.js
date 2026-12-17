/* Sprouts and Lands — promotional site
   Plain JavaScript, no build step, frontend only. */
(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const CHAR_PATH = "assets/chars/";

  /* ---------- Data ---------- */
  const CHARACTERS = [
    { id: "lily", name: "Lily", colour: "Pink", swatch: "#f2b8c6", role: "The Gardener",
      desc: "Lily never goes anywhere without her watering can. Gentle and patient, she can coax a sleepy seed into a blooming flower with nothing but a sprinkle and a smile.",
      lines: ["Time to water!", "Bloom, little one!", "Hi there! 🌸", "Smell the flowers!"] },
    { id: "bob", name: "Bob", colour: "Light Blue", swatch: "#bfe0f5", role: "The Collector",
      desc: "Calm and curious, Bob carries a woven basket everywhere and fills it with shiny seeds, smooth pebbles and anything else that catches his eye along the riverbank.",
      lines: ["Ooh, a shiny seed!", "Basket's almost full!", "Hello, friend!", "Let's go to the stream."] },
    { id: "bat", name: "Bat", colour: "Black", swatch: "#8f8aa6", role: "The Night Scout",
      desc: "Quiet and clever, Bat loves twilight best. With glowing eyes and a lucky golden bell, Bat finds the glowing sprouts and mushrooms that only appear under the stars.",
      lines: ["The stars are out…", "*jingle jingle*", "Follow the glow.", "Shh… listen."] },
    { id: "honey", name: "Honey", colour: "Yellow", swatch: "#f4d27a", role: "The Digger",
      desc: "Sunny, bubbly and always first to the next field, Honey loves a good dig. Give Honey a shovel and a patch of soil and a whole new grove will be planted by sunset.",
      lines: ["Dig dig dig!", "Sunshine time! ☀️", "Race you there!", "Found something!"] },
    { id: "twinkle", name: "Twinkle", colour: "Rainbow", swatch: "linear-gradient(90deg,#f4a0a0,#f4d27a,#a8d88a,#93c6e6,#b9a2e0)", role: "The Lantern Keeper",
      desc: "Nobody quite knows where Twinkle came from. Carrying a little lantern, this shimmering friend lights the way through dark forests and leaves a trail of colour behind.",
      lines: ["✨ Twinkle twinkle ✨", "Follow my light!", "Colours everywhere!", "Magic is near."] },
  ];

  const WORLDS = [
    { img: "assets/img/env1.webp", name: "Sunbrook Hills", desc: "Rolling green hills, a lazy stream and a great old tree. Your very first garden starts here under a bright morning sky." },
    { img: "assets/img/env2.webp", name: "Lantern Grove", desc: "A twilight forest garden strung with glowing lanterns, where moon-bloom sprouts and luminous mushrooms wake after dark." },
    { img: "assets/img/env3.webp", name: "Windmill Terraces", desc: "Stepped farm fields, a creaky windmill and a little barn. The perfect place to grow big harvests and build your nursery." },
    { img: "assets/img/env4.webp", name: "Willow Lake", desc: "A still lake at dusk with a wooden jetty, a weeping willow and a waterfall — the coziest spot to rest after a long day." },
  ];

  const SHOTS = [
    { src: "assets/img/play1.webp", cap: "Quest: Sprout 3 Seedlings — tap to water and watch them grow" },
    { src: "assets/img/play2.webp", cap: "Seed Select — choose Green Sprout, Sun Sprout or Moon Bloom" },
    { src: "assets/img/play3.webp", cap: "Twilight Gathering Event — harvest together under the great tree" },
    { src: "assets/img/play4.webp", cap: "Construction & Decorate — build a Sprout Nursery and unlock new land" },
  ];

  /* Preload character frames so pose swaps never flicker */
  CHARACTERS.forEach(c => ["front", "side", "walk"].forEach(p => { const i = new Image(); i.src = `${CHAR_PATH}${c.id}-${p}.png`; }));

  /* ---------- Nav ---------- */
  const navToggle = $("#navToggle"), navLinks = $("#navLinks");
  navToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open);
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  $$("a", navLinks).forEach(a => a.addEventListener("click", () => {
    navLinks.classList.remove("open"); navToggle.setAttribute("aria-expanded", "false");
  }));
  // highlight the current section in nav
  const navMap = new Map($$("a[href^='#']", navLinks).map(a => [a.getAttribute("href").slice(1), a]));
  const sectionObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting && navMap.has(e.target.id)) {
        navMap.forEach(a => a.classList.remove("is-current"));
        navMap.get(e.target.id).classList.add("is-current");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => sectionObs.observe(s));

  /* ---------- Reveal on scroll ---------- */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); } });
  }, { threshold: 0.12 });
  $$(".reveal").forEach(el => revealObs.observe(el));

  /* ---------- Hero slideshow ---------- */
  const slides = $$(".hero__slides img");
  let slideIdx = 0;
  setInterval(() => {
    slides[slideIdx].classList.remove("is-active");
    slideIdx = (slideIdx + 1) % slides.length;
    slides[slideIdx].classList.add("is-active");
  }, 6000);

  /* ---------- Hero walking parade (animated walk cycle) ---------- */
  const walker = $(".walker");
  let paradeChar = 0;
  function parade() {
    const c = CHARACTERS[paradeChar];
    paradeChar = (paradeChar + 1) % CHARACTERS.length;
    const w = window.innerWidth, size = walker.offsetWidth || 88;
    const duration = Math.max(7000, w * 8);
    let frame = 0, start = null;
    function step(t) {
      if (!start) start = t;
      const p = Math.min((t - start) / duration, 1);
      walker.style.transform = `translateX(${p * (w + size * 2)}px) translateY(${frame % 2 ? -4 : 0}px)`;
      const f = Math.floor((t - start) / 220);
      if (f !== frame) { frame = f; walker.src = `${CHAR_PATH}${c.id}-${f % 2 ? "walk" : "side"}.png`; }
      if (p < 1) requestAnimationFrame(step); else setTimeout(parade, 600);
    }
    requestAnimationFrame(step);
  }
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) parade();

  /* ---------- Character showcase ---------- */
  const select = $(".char-select"), sprite = $("#charSprite"), bubble = $("#charBubble"), view = $(".char-stage__view");
  const poseBtns = $$(".pose-btns [data-pose]"), walkBtn = $("#walkBtn");
  let current = 0, pose = "front", walking = false, bubbleTimer;

  CHARACTERS.forEach((c, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.setAttribute("role", "tab"); b.id = `char-${c.id}`;
    b.style.setProperty("--c", c.swatch.startsWith("linear") ? "#e7d7f5" : c.swatch);
    b.innerHTML = `<img src="${CHAR_PATH}${c.id}-front.png" alt="" />${c.name}`;
    b.addEventListener("click", () => showChar(i));
    select.appendChild(b);
  });
  // arrow-key navigation between characters
  select.addEventListener("keydown", e => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const n = (current + (e.key === "ArrowRight" ? 1 : -1) + CHARACTERS.length) % CHARACTERS.length;
      showChar(n); select.children[n].focus();
    }
  });

  function setPose(p) {
    pose = p;
    sprite.src = `${CHAR_PATH}${CHARACTERS[current].id}-${p}.png`;
    poseBtns.forEach(b => b.classList.toggle("is-active", b.dataset.pose === p));
  }
  function say(text) {
    bubble.textContent = text; bubble.classList.add("show");
    clearTimeout(bubbleTimer); bubbleTimer = setTimeout(() => bubble.classList.remove("show"), 1800);
  }
  function showChar(i) {
    if (walking) return;
    current = i; const c = CHARACTERS[i];
    [...select.children].forEach((b, j) => b.setAttribute("aria-selected", j === i));
    $("#charName").textContent = c.name;
    $("#charColour").textContent = c.colour;
    $("#charColour").style.setProperty("--c", c.swatch);
    $("#charRole").textContent = c.role;
    $("#charDesc").textContent = c.desc;
    sprite.alt = `${c.name}, the ${c.colour.toLowerCase()} companion`;
    const info = $(".char-stage__info"); info.classList.remove("fade-swap"); void info.offsetWidth; info.classList.add("fade-swap");
    setPose("front");
    hop(); say(`Hi, I'm ${c.name}!`);
  }
  function hop() {
    sprite.classList.remove("hop"); void sprite.offsetWidth; sprite.classList.add("hop");
  }
  sprite.addEventListener("animationend", e => { if (e.animationName === "hop") sprite.classList.remove("hop"); });

  poseBtns.forEach(b => b.addEventListener("click", () => { if (!walking) { setPose(b.dataset.pose); hop(); } }));

  // hover → wave (switch to walk pose briefly), click → hop + speech
  view.addEventListener("mouseenter", () => { if (!walking && pose === "front") sprite.src = `${CHAR_PATH}${CHARACTERS[current].id}-walk.png`; });
  view.addEventListener("mouseleave", () => { if (!walking) setPose(pose); });
  view.addEventListener("click", () => {
    if (walking) return;
    const lines = CHARACTERS[current].lines;
    hop(); say(lines[Math.floor(Math.random() * lines.length)]);
  });

  // walk across the stage and back using alternating side/walk frames
  walkBtn.addEventListener("click", () => {
    if (walking) return;
    walking = true; walkBtn.disabled = true; sprite.classList.add("walking");
    const c = CHARACTERS[current];
    const range = (view.clientWidth - sprite.offsetWidth) / 2 - 10;
    const path = [[0, range], [range, -range], [-range, 0]]; // right, all the way left, back to centre
    const legDur = [1400, 2600, 1400];
    let leg = 0, start = null, frame = -1;
    say("Off we go!");
    function step(t) {
      if (start === null) start = t;
      const [from, to] = path[leg];
      const p = Math.min((t - start) / legDur[leg], 1);
      const x = from + (to - from) * p;
      const dir = to > from ? 1 : -1;
      const f = Math.floor((t - start) / 180);
      if (f !== frame) { frame = f; sprite.src = `${CHAR_PATH}${c.id}-${f % 2 ? "walk" : "side"}.png`; }
      sprite.style.transform = `translateX(${x}px) translateY(${f % 2 ? -5 : 0}px) scaleX(${dir})`;
      if (p < 1) return requestAnimationFrame(step);
      leg++; start = null; frame = -1;
      if (leg < path.length) return requestAnimationFrame(step);
      sprite.style.transform = ""; sprite.classList.remove("walking");
      walking = false; walkBtn.disabled = false; setPose("front"); hop(); say("That was fun!");
    }
    requestAnimationFrame(step);
  });
  showChar(0);

  /* ---------- Environments ---------- */
  const worldTabs = $(".worlds__tabs"), worldImg = $("#worldImg");
  let worldIdx = 0, worldTimer;
  WORLDS.forEach((w, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.setAttribute("role", "tab"); b.setAttribute("aria-label", w.name);
    b.innerHTML = `<img src="${w.img}" alt="" loading="lazy" /><span>${w.name}</span>`;
    b.addEventListener("click", () => { showWorld(i); restartWorldTimer(); });
    worldTabs.appendChild(b);
  });
  function showWorld(i) {
    worldIdx = i; const w = WORLDS[i];
    [...worldTabs.children].forEach((b, j) => b.setAttribute("aria-selected", j === i));
    worldImg.classList.add("swap");
    setTimeout(() => {
      worldImg.src = w.img; worldImg.alt = w.name;
      $("#worldName").textContent = w.name; $("#worldDesc").textContent = w.desc;
      worldImg.onload = () => worldImg.classList.remove("swap");
      if (worldImg.complete) worldImg.classList.remove("swap");
    }, 220);
  }
  function restartWorldTimer() { clearInterval(worldTimer); worldTimer = setInterval(() => showWorld((worldIdx + 1) % WORLDS.length), 7000); }
  showWorld(0); restartWorldTimer();

  /* ---------- Gallery lightbox ---------- */
  const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap"), lbDots = $("#lbDots");
  let lbIdx = 0, lastFocus = null;
  SHOTS.forEach((_, i) => {
    const d = document.createElement("button"); d.type = "button"; d.setAttribute("aria-label", `Screenshot ${i + 1}`);
    d.addEventListener("click", () => showShot(i)); lbDots.appendChild(d);
  });
  function showShot(i) {
    lbIdx = (i + SHOTS.length) % SHOTS.length;
    lbImg.style.animation = "none"; void lbImg.offsetWidth; lbImg.style.animation = "";
    lbImg.src = SHOTS[lbIdx].src; lbImg.alt = `Gameplay screenshot ${lbIdx + 1}`;
    lbCap.textContent = `${lbIdx + 1} / ${SHOTS.length} — ${SHOTS[lbIdx].cap}`;
    [...lbDots.children].forEach((d, j) => d.classList.toggle("is-active", j === lbIdx));
  }
  function openLb(i) { lastFocus = document.activeElement; lb.hidden = false; document.body.style.overflow = "hidden"; showShot(i); $("#lbClose").focus(); }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ""; lastFocus && lastFocus.focus(); }
  $$(".shot").forEach(s => s.addEventListener("click", () => openLb(+s.dataset.index)));
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", () => showShot(lbIdx - 1));
  $("#lbNext").addEventListener("click", () => showShot(lbIdx + 1));
  lb.addEventListener("click", e => { if (e.target === lb || e.target.tagName === "FIGURE") closeLb(); });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") showShot(lbIdx - 1);
    if (e.key === "ArrowRight") showShot(lbIdx + 1);
  });
  let touchX = null;
  lb.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) showShot(lbIdx + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  /* ---------- Countdown ---------- */
  const RELEASE = new Date("2027-02-24T15:30:00+05:30").getTime();
  const pad = n => String(n).padStart(2, "0");
  function tick() {
    let diff = Math.max(0, RELEASE - Date.now());
    if (diff === 0) { $("#countdown").innerHTML = '<p class="center" style="grid-column:1/-1;font-family:var(--title)">Out now — free on Steam &amp; Epic Games Store!</p>'; return; }
    const d = Math.floor(diff / 864e5); diff %= 864e5;
    const h = Math.floor(diff / 36e5); diff %= 36e5;
    const m = Math.floor(diff / 6e4); const s = Math.floor((diff % 6e4) / 1000);
    $("#cdD").textContent = pad(d); $("#cdH").textContent = pad(h); $("#cdM").textContent = pad(m); $("#cdS").textContent = pad(s);
    setTimeout(tick, 1000);
  }
  tick();

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ---------- Pre-booking (localStorage) ---------- */
  const STORE_KEY = "sproutsAndLands.bookings";
  const store = {
    all() { try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; } },
    save(rec) {
      const all = this.all(); all[rec.id] = rec;
      try { localStorage.setItem(STORE_KEY, JSON.stringify(all)); return true; } catch { return false; }
    },
    get(id) { return this.all()[id] || null; },
  };

  function makeId() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I to avoid confusion
    const existing = store.all();
    let id;
    do {
      const bytes = new Uint8Array(8);
      (window.crypto || window.msCrypto).getRandomValues(bytes);
      const s = [...bytes].map(b => chars[b % chars.length]).join("");
      id = `SAL-${s.slice(0, 4)}-${s.slice(4)}`;
    } while (existing[id]);
    return id;
  }

  const EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
  const bookForm = $("#bookForm"), confirmBox = $("#confirmation"), lookupForm = $("#lookupForm");

  function setErr(name, msg) {
    const el = $(`.err[data-for="${name}"]`); if (el) el.textContent = msg || "";
    const input = bookForm.elements[name] || lookupForm.querySelector(`#${name}`);
    if (input && input.classList) input.classList.toggle("invalid", !!msg);
  }

  function validate() {
    const f = bookForm.elements;
    const name = f.fullName.value.trim().replace(/\s+/g, " ");
    const email = f.email.value.trim();
    const platform = (bookForm.querySelector('input[name="platform"]:checked') || {}).value;
    const confirmed = f.confirm.checked;
    const errs = {};
    if (!name) errs.fullName = "Please enter your full name.";
    else if (name.length < 2) errs.fullName = "Name must be at least 2 characters.";
    else if (!/^[\p{L}][\p{L} .'-]*$/u.test(name)) errs.fullName = "Use letters, spaces, apostrophes or hyphens only.";
    if (!email) errs.email = "Please enter your email address.";
    else if (!EMAIL_RE.test(email)) errs.email = "Please enter a valid email address (e.g. you@example.com).";
    if (!platform) errs.platform = "Please choose Steam or Epic Games Store.";
    if (!confirmed) errs.confirm = "Please tick the box to confirm your pre-booking.";
    ["fullName", "email", "platform", "confirm"].forEach(k => setErr(k, errs[k]));
    return { ok: !Object.keys(errs).length, data: { name, email, platform }, errs };
  }

  // live re-validation once a field has been touched
  ["fullName", "email"].forEach(n => bookForm.elements[n].addEventListener("input", () => { if ($(`.err[data-for="${n}"]`).textContent) validate(); }));
  bookForm.addEventListener("change", e => { if (e.target.name === "platform" || e.target.name === "confirm") setErr(e.target.name, ""); });

  function detailsHTML(r) {
    const when = new Date(r.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    return `<dt>Booking ID</dt><dd><b>${esc(r.id)}</b></dd>
      <dt>Name</dt><dd>${esc(r.name)}</dd>
      <dt>Email</dt><dd>${esc(r.email)}</dd>
      <dt>Platform</dt><dd>${esc(r.platform)}</dd>
      <dt>Edition</dt><dd>Free</dd>
      <dt>Release</dt><dd>24 Feb 2027, 3:30 PM IST</dd>
      <dt>Booked on</dt><dd>${esc(when)}</dd>
      <dt>Status</dt><dd>Confirmed ✓</dd>`;
  }

  bookForm.addEventListener("submit", e => {
    e.preventDefault();
    const { ok, data, errs } = validate();
    if (!ok) { bookForm.elements[Object.keys(errs)[0]]?.focus?.(); toast("Please fix the highlighted fields."); return; }
    const rec = { id: makeId(), name: data.name, email: data.email.toLowerCase(), platform: data.platform, createdAt: new Date().toISOString() };
    if (!store.save(rec)) { toast("Couldn't save — browser storage is unavailable."); return; }
    $("#confId").textContent = rec.id;
    $("#confDetails").innerHTML = detailsHTML(rec);
    bookForm.hidden = true; confirmBox.hidden = false;
    confirmBox.scrollIntoView({ behavior: "smooth", block: "center" });
    toast("Pre-booking confirmed! 🌱");
  });

  $("#newBooking").addEventListener("click", () => {
    bookForm.reset(); confirmBox.hidden = true; bookForm.hidden = false; bookForm.elements.fullName.focus();
  });
  $("#copyId").addEventListener("click", async () => {
    const id = $("#confId").textContent;
    try { await navigator.clipboard.writeText(id); toast("Booking ID copied!"); }
    catch { toast(`Your ID: ${id}`); }
  });

  // tabs: Pre-book / Find my booking
  const tabs = $$(".tab");
  tabs.forEach(t => t.addEventListener("click", () => {
    tabs.forEach(x => x.classList.toggle("is-active", x === t));
    const showLookup = t.dataset.panel === "lookupForm";
    lookupForm.hidden = !showLookup;
    if (showLookup) { bookForm.hidden = true; confirmBox.hidden = true; $("#lookupId").focus(); }
    else { lookupForm.hidden = true; bookForm.hidden = !confirmBox.hidden ? true : false; if (confirmBox.hidden) bookForm.hidden = false; }
  }));

  lookupForm.addEventListener("submit", e => {
    e.preventDefault();
    const raw = $("#lookupId").value.trim().toUpperCase().replace(/\s+/g, "");
    const out = $("#lookupResult");
    if (!raw) { setErr("lookupId", "Please enter your booking ID."); out.innerHTML = ""; return; }
    if (!/^SAL-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(raw)) { setErr("lookupId", "Booking IDs look like SAL-XXXX-XXXX."); out.innerHTML = ""; return; }
    setErr("lookupId", "");
    const rec = store.get(raw);
    out.innerHTML = rec
      ? `<dl class="details">${detailsHTML(rec)}</dl>`
      : `<p class="miss">No booking found for <b>${raw}</b> in this browser. Bookings can only be found on the same browser and device where they were made.</p>`;
  });
})();
