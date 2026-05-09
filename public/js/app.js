/* app.js — Family Fall Trip Vote — voting frontend.
   Depends on: i18n.js, destinations.js, climate.js, Leaflet, Chart.js
*/
(() => {
  // ─────────────────────────── constants
  const SS_TOKEN = "fft_voter_token";          // stores "<code>:<password>"
  const SS_NAME  = "fft_voter_name";
  const TILES_URL = "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png";
  const TILES_ATTR = '© <a href="https://openstreetmap.org/copyright">OSM</a> · © <a href="https://carto.com/">CARTO</a>';
  const TRIP_DAYS = [8, 9, 10, 11];

  // ─────────────────────────── state
  let voter = null;            // { code, family_label, voter_label }
  let myVote = null;
  let votingOpen = true;
  let resultsUnlocked = false;
  let overviewMap = null;
  const charts = new Map();
  const miniMaps = new Map();
  let pendingVoteDest = null;

  // dodge state
  const dodgyBtns = new Set();   // un-authenticated → these buttons run away
  let tauntCount = 0;
  let lastDodgeAt = 0;

  // ─────────────────────────── helpers
  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const t  = (k) => I18.t(k);
  const pick = (f) => I18.pick(f);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt$ = (n) => "$" + Number(n).toLocaleString();

  function authToken() {
    return voter?._token || sessionStorage.getItem(SS_TOKEN) || "";
  }

  async function api(path, init = {}) {
    const headers = { "Content-Type": "application/json", ...(init.headers || {}) };
    const tok = authToken();
    if (tok) headers["Authorization"] = "Bearer " + tok;
    let res, body = null;
    try {
      res = await fetch(path, { ...init, headers });
      try { body = await res.json(); } catch (_) {}
    } catch (e) {
      return { ok: false, status: 0, body: { error: String(e) } };
    }
    return { ok: res.ok, status: res.status, body: body || {} };
  }

  let toastTimer;
  function toast(msg, isError = false) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.toggle("error", !!isError);
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.hidden = true, 3500);
  }

  // ─────────────────────────── boot
  document.addEventListener("DOMContentLoaded", boot);
  document.addEventListener("lang-changed", () => renderAll());

  async function boot() {
    I18.init();
    $("#lang-toggle").addEventListener("click", () => I18.toggle());
    $("#auth-form").addEventListener("submit", onAuthSubmit);
    $("#signout-btn").addEventListener("click", onSignOut);

    // Modal handlers
    $$("[data-close-modal]").forEach((el) => el.addEventListener("click", closeVoteModal));
    $("#vm-confirm").addEventListener("click", submitVote);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !$("#vote-modal").hidden) closeVoteModal();
    });

    // Global dodge: chase cursor on any unauthenticated button
    document.addEventListener("pointermove", onPointerMove, { passive: true });

    // Pre-fill code from ?u= and password from ?p= (optional)
    const params = new URLSearchParams(location.search);
    const u = (params.get("u") || params.get("code") || "").trim().toUpperCase();
    const p = params.get("p") || params.get("pw") || "";
    if (u) $("#auth-code").value = u;
    if (p) $("#auth-pw").value = p;

    // Try existing session
    const saved = sessionStorage.getItem(SS_TOKEN);
    if (saved) {
      const ok = await tryUseToken(saved);
      if (!ok) sessionStorage.removeItem(SS_TOKEN);
    }

    // Render destinations regardless of auth state
    renderAll();

    // If we have URL code+pw and no session yet, attempt auto-verify
    if (!voter && u && p) {
      autoVerify(u, p);
    }
  }

  async function tryUseToken(token) {
    voter = { _token: token };
    const r = await api("/api/me");
    if (!r.ok) { voter = null; return false; }
    applyMe(token, r.body);
    return true;
  }

  async function autoVerify(code, pw) {
    const errEl = $("#auth-error");
    errEl.hidden = true;
    const r = await api("/api/verify", {
      method: "POST",
      body: JSON.stringify({ code, password: pw }),
    });
    if (!r.ok) {
      errEl.textContent = t("code_invalid");
      errEl.hidden = false;
      return;
    }
    const token = code + ":" + pw;
    sessionStorage.setItem(SS_TOKEN, token);
    applyMe(token, r.body);
    renderAll();
    toast("✅ " + r.body.voter_label);
  }

  async function onAuthSubmit(e) {
    e.preventDefault();
    const code = $("#auth-code").value.trim().toUpperCase();
    const pw = $("#auth-pw").value;
    const errEl = $("#auth-error");
    errEl.hidden = true;
    if (!code || !pw) return;

    const submitBtn = $("#auth-form button[type=submit]");
    submitBtn.disabled = true;
    submitBtn.textContent = "…";
    const r = await api("/api/verify", {
      method: "POST",
      body: JSON.stringify({ code, password: pw }),
    });
    submitBtn.disabled = false;
    submitBtn.textContent = t("code_submit");
    if (!r.ok) {
      errEl.textContent = t("code_invalid");
      errEl.hidden = false;
      return;
    }
    const token = code + ":" + pw;
    sessionStorage.setItem(SS_TOKEN, token);
    applyMe(token, r.body);
    renderAll();
    toast("✅ " + r.body.voter_label);
    // Smooth scroll to the destinations
    document.querySelector("#destinations")?.scrollIntoView({ behavior: "smooth" });
  }

  function applyMe(token, body) {
    voter = {
      _token: token,
      code:         body.code,
      family_label: body.family_label,
      voter_label:  body.voter_label,
    };
    myVote = body.vote || null;
    votingOpen = !!body.voting_open;
    resultsUnlocked = !!body.results_unlocked;
  }

  function onSignOut() {
    sessionStorage.removeItem(SS_TOKEN);
    voter = null;
    myVote = null;
    tauntCount = 0;
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ─────────────────────────── render: top-level
  function renderAll() {
    renderAuthPanel();
    renderVotedBanner();
    renderOverviewMap();
    renderCompareTable();
    renderCards();
  }

  function renderAuthPanel() {
    const out = $("#auth-out");
    const inn = $("#auth-in");
    if (voter) {
      out.hidden = true;
      inn.hidden = false;
      $("#voter-label").textContent  = voter.voter_label;
      $("#family-label").textContent = voter.family_label;
    } else {
      out.hidden = false;
      inn.hidden = true;
    }
  }

  function renderVotedBanner() {
    const banner = $("#voted-banner");
    if (!voter || !myVote) { banner.hidden = true; return; }
    const dest = DESTINATIONS.find((d) => d.id === myVote.destination_id);
    $("#voted-name").textContent = dest ? pick(dest.name) : myVote.destination_id;
    banner.hidden = false;
    const changeBtn = $("#voted-change");
    changeBtn.style.display = votingOpen ? "" : "none";
    changeBtn.onclick = () => {
      const card = document.querySelector(`.dest-card[data-id="${CSS.escape(myVote.destination_id)}"]`);
      card?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
  }

  // ─────────────────────────── render: overview map
  function renderOverviewMap() {
    if (overviewMap) { overviewMap.remove(); overviewMap = null; }
    const map = L.map("overview-map", {
      scrollWheelZoom: false,
      zoomControl: true,
      attributionControl: true,
    });
    overviewMap = map;
    L.tileLayer(TILES_URL, { attribution: TILES_ATTR, subdomains: "abcd", maxZoom: 18 }).addTo(map);

    const allLatLng = [ORIGIN.coords];

    L.marker(ORIGIN.coords, {
      icon: L.divIcon({
        className: "origin-marker",
        html: `<div style="background:#1c2541;color:#fff;padding:5px 11px;border-radius:999px;font-size:12px;font-weight:600;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.3)">🏠 ${esc(pick(ORIGIN.name))}</div>`,
        iconSize: [0, 0], iconAnchor: [50, 12],
      }),
    }).addTo(map);

    DESTINATIONS.forEach((d) => {
      const m = L.marker(d.coords, {
        icon: L.divIcon({
          className: "dest-marker",
          html: `<div style="background:${d.accent};color:#fff;padding:6px 11px;border-radius:999px;font-size:13px;font-weight:700;white-space:nowrap;box-shadow:0 2px 10px rgba(0,0,0,.25);cursor:pointer;border:2px solid #fff">${d.emoji} ${esc(pick(d.name))}</div>`,
          iconSize: [0, 0], iconAnchor: [60, 14],
        }),
      }).addTo(map);
      m.on("click", () => {
        document.querySelector(`.dest-card[data-id="${CSS.escape(d.id)}"]`)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      allLatLng.push(d.coords);
      if (d.secondaryCoords) allLatLng.push(d.secondaryCoords);
    });

    map.fitBounds(allLatLng, { padding: [40, 40] });
  }

  // ─────────────────────────── render: comparison table
  function renderCompareTable() {
    const tbody = $("#compare-body");
    tbody.innerHTML = "";
    DESTINATIONS.forEach((d) => {
      const cmp = CLIMATE_COMPARISON.find((c) => c.id === d.id);
      const travelHtml = d.travel.mode === "fly"
        ? `<span class="pill fly">✈ ${t("fly_label")}</span> ${d.travel.flightHours}${t("hours")} · ${fmt$(d.travel.flightLow)}–${fmt$(d.travel.flightHigh).slice(1)}/pax`
        : `<span class="pill drive">🚗 ${t("drive_label")}</span> ${d.travel.driveHours}${t("hours")} · ${d.travel.driveMiles}${t("miles")}`;
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><div class="name-cell"><span class="em">${d.emoji}</span><span>${esc(pick(d.name))}</span></div></td>
        <td>${travelHtml}</td>
        <td>${cmp.highF}°F</td>
        <td>${cmp.lowF}°F</td>
        <td>${cmp.rainInches}″</td>
        <td>${fmt$(d.budgetFamily4.low)}–${(d.budgetFamily4.high).toLocaleString()}</td>
      `;
      tr.style.cursor = "pointer";
      tr.addEventListener("click", () => {
        document.querySelector(`.dest-card[data-id="${CSS.escape(d.id)}"]`)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      tbody.appendChild(tr);
    });
  }

  // ─────────────────────────── render: destination cards
  function renderCards() {
    const root = $("#destinations");
    root.innerHTML = "";
    charts.forEach((c) => c.destroy());
    charts.clear();
    miniMaps.forEach((m) => m.remove());
    miniMaps.clear();
    dodgyBtns.clear();

    const tpl = $("#dest-card-tpl");

    DESTINATIONS.forEach((d) => {
      const node = tpl.content.firstElementChild.cloneNode(true);
      node.dataset.id = d.id;
      node.style.setProperty("--accent", d.accent);

      const banner = $(".dest-banner", node);
      banner.style.background = d.gradient;
      $(".dest-emoji", node).textContent = d.emoji;
      $(".dest-name", node).textContent = pick(d.name);
      $(".dest-tagline", node).textContent = pick(d.tagline);

      renderStats(d, node);
      renderTravelDetail(d, node);
      renderActivities(d, node);

      $(".pack-line", node).textContent = "🎒 " + t("pack_label") + ": " + pick(d.weather.pack);

      renderCost(d, node);

      const calloutsBox = $(".dest-callouts", node);
      calloutsBox.innerHTML = "";
      (d.callouts || []).forEach((c) => {
        const el = document.createElement("div");
        el.className = "callout " + (c.type || "tip");
        el.innerHTML = (c.type === "warn" ? "⚠️ " : "💡 ") + esc(pick(c));
        calloutsBox.appendChild(el);
      });

      const voteBtn = $(".vote-btn", node);
      const isCurrent = !!voter && myVote?.destination_id === d.id;
      voteBtn.dataset.current = isCurrent ? "1" : "0";
      $(".vote-btn-default", voteBtn).hidden = isCurrent;
      $(".vote-btn-current", voteBtn).hidden = !isCurrent;

      // Capture-phase click handler — runs BEFORE bubble-phase modal opener.
      voteBtn.addEventListener("click", (e) => {
        if (!voter) {
          e.preventDefault();
          e.stopImmediatePropagation();
          jumpButton(voteBtn, true);
          tauntFlight();
          return;
        }
        if (!votingOpen) {
          e.preventDefault();
          e.stopImmediatePropagation();
          toast(t("voted_locked"));
          return;
        }
      }, true);

      // Bubble-phase modal opener — only fires when the capture-phase didn't stop.
      voteBtn.addEventListener("click", () => {
        if (!voter || !votingOpen) return;
        openVoteModal(d);
      });

      // Register for cursor-dodge if not authenticated
      if (!voter) dodgyBtns.add(voteBtn);

      root.appendChild(node);
    });

    I18.apply();
    lazyInitMapsAndCharts();
  }

  function renderStats(d, node) {
    const wrap = $(".dest-stats", node);
    wrap.innerHTML = "";
    const make = (icon, html) => {
      const s = document.createElement("span");
      s.className = "stat";
      s.innerHTML = `<span class="stat-icon">${icon}</span><span>${html}</span>`;
      wrap.appendChild(s);
    };
    if (d.travel.mode === "fly") {
      make("✈️", `<strong>${d.travel.flightHours}${t("hours")}</strong> ${t("flight_time")} · ${d.travel.flightDirect ? t("direct_flight") : t("one_stop")}`);
      if (d.travel.onArrivalDriveHours) {
        make("🚗", `+${d.travel.onArrivalDriveHours}${t("hours")} ${t("onward_drive")}`);
      }
      make("💺", `${fmt$(d.travel.flightLow)}–${(d.travel.flightHigh).toLocaleString()} ${t("estimated_rt")}`);
    } else {
      make("🚗", `<strong>${d.travel.driveHours}${t("hours")}</strong> ${t("drive_time")} · ${d.travel.driveMiles}${t("miles")}`);
    }
    const cmp = CLIMATE_COMPARISON.find((c) => c.id === d.id);
    make("☀️", `${cmp.highF}°F / ${cmp.lowF}°F`);
    make("💵", `${fmt$(d.budgetFamily4.low)}–${(d.budgetFamily4.high).toLocaleString()}`);
  }

  function renderTravelDetail(d, node) {
    const box = $(".dest-travel-detail", node);
    const lines = [];
    if (d.travel.mode === "fly") {
      lines.push(`<div class="travel-row"><span class="icon">✈️</span><span><strong>PHL → ${d.travel.airportCode}</strong> · ${pick(d.travel.airportName)} · ~${d.travel.flightHours}${t("hours")}</span></div>`);
      if (d.travel.flightCarriers) {
        lines.push(`<div class="travel-row"><span class="icon">🛫</span><span class="muted">${esc(d.travel.flightCarriers)}</span></div>`);
      }
      if (d.travel.onArrivalDriveHours) {
        lines.push(`<div class="travel-row"><span class="icon">🚗</span><span>${t("onward_drive")}: <strong>${d.travel.onArrivalDriveHours}${t("hours")}</strong> · ${d.travel.onArrivalDriveMiles}${t("miles")}</span></div>`);
      }
    } else {
      lines.push(`<div class="travel-row"><span class="icon">🚗</span><span><strong>${d.travel.driveHours}${t("hours")}</strong> · ${d.travel.driveMiles}${t("miles")} ${t("drive_label").toLowerCase()}</span></div>`);
    }
    if (d.travel.driveAlternative) {
      lines.push(`<div class="travel-row"><span class="icon">🚆</span><span class="muted">${esc(pick(d.travel.driveAlternative))}</span></div>`);
    }
    if (d.travel.notes) {
      lines.push(`<p class="muted" style="margin:8px 0 0;font-size:13px">${esc(pick(d.travel.notes))}</p>`);
    }
    box.innerHTML = lines.join("");
  }

  function renderActivities(d, node) {
    ["adults", "girl8", "toddlers"].forEach((p) => {
      const ul = $(`.persona-block[data-persona="${p}"] .act-list`, node);
      ul.innerHTML = "";
      (d.activities[p] || []).forEach((a) => {
        const li = document.createElement("li");
        li.innerHTML = `<span class="a-icon">${a.icon || "•"}</span><span>${esc(pick(a))}</span>`;
        ul.appendChild(li);
      });
    });
  }

  function renderCost(d, node) {
    const flightCell = $(".cost-flight", node);
    if (d.travel.flightLow > 0) {
      flightCell.hidden = false;
      $(".cost-val", flightCell).textContent = `${fmt$(d.travel.flightLow)}–${(d.travel.flightHigh).toLocaleString()}`;
    } else {
      flightCell.hidden = true;
    }
    const hotelCell = $(".cost-hotel", node);
    if (d.id === "cruise") {
      $(".cost-val", hotelCell).textContent = "—";
      $(".cost-label", hotelCell).textContent = pick({ en: "Cabin all-in (per person)", zh: "船舱全包(单人)" });
    } else {
      $(".cost-val", hotelCell).textContent = `${fmt$(d.hotel.perNightLow)}–${(d.hotel.perNightHigh).toLocaleString()}`;
    }
    $(".cost-total .cost-val", node).textContent =
      `${fmt$(d.budgetFamily4.low)}–${(d.budgetFamily4.high).toLocaleString()}`;

    const ul = $(".hotel-examples", node);
    ul.innerHTML = "";
    (d.hotel.examples || []).forEach((ex) => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${esc(pick(ex))}</span><span class="price">${esc(ex.price)}</span>`;
      ul.appendChild(li);
    });
    if (d.hotel.notes) {
      const li = document.createElement("li");
      li.style.borderBottom = "none";
      li.innerHTML = `<span class="muted" style="font-size:13px">${esc(pick(d.hotel.notes))}</span>`;
      ul.appendChild(li);
    }
  }

  // ─────────────────────────── DODGE: button runs from cursor when un-auth'd
  function onPointerMove(e) {
    if (voter || dodgyBtns.size === 0) return;
    // throttle slightly to avoid too-jittery moves
    const now = performance.now();
    if (now - lastDodgeAt < 60) return;
    for (const btn of dodgyBtns) {
      const r = btn.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = cx - e.clientX, dy = cy - e.clientY;
      const dist = Math.hypot(dx, dy);
      if (dist < 110) {
        const norm = dist || 1;
        const parentRect = btn.parentElement.getBoundingClientRect();
        const maxX = Math.max(40, (parentRect.width - r.width) / 2 - 6);
        const maxY = 65;
        let mx = (dx / norm) * Math.min(140, maxX) + (Math.random() - 0.5) * 28;
        let my = (dy / norm) * 50  + (Math.random() - 0.5) * 18;
        mx = Math.max(-maxX, Math.min(maxX, mx));
        my = Math.max(-maxY, Math.min(maxY, my));
        btn.style.transition = "transform .18s cubic-bezier(.34,1.6,.5,1)";
        btn.style.transform  = `translate(${mx}px, ${my}px) rotate(${mx > 0 ? 7 : -7}deg)`;
        lastDodgeAt = now;
      }
    }
  }

  function jumpButton(btn, big = false) {
    const r = btn.getBoundingClientRect();
    const parentRect = btn.parentElement.getBoundingClientRect();
    const maxX = Math.max(40, (parentRect.width - r.width) / 2 - 6);
    const range = big ? maxX : Math.min(maxX, 140);
    const mx = (Math.random() < .5 ? -1 : 1) * (range * (0.55 + Math.random() * 0.45));
    const my = (Math.random() - 0.5) * (big ? 80 : 55);
    btn.style.transition = "transform .26s cubic-bezier(.34,2,.5,1)";
    btn.style.transform  = `translate(${mx}px, ${my}px) rotate(${mx > 0 ? 14 : -14}deg) scale(.94)`;
    setTimeout(() => {
      const ex = (Math.random() < .5 ? -1 : 1) * (range * 0.5);
      const ey = (Math.random() - 0.5) * (big ? 50 : 35);
      btn.style.transform = `translate(${ex}px, ${ey}px) rotate(${ex > 0 ? -5 : 5}deg)`;
    }, 260);
  }

  function tauntFlight() {
    tauntCount++;
    const phrases = ["dodge_taunt_1", "dodge_taunt_2", "dodge_taunt_3", "dodge_hint"];
    const k = phrases[Math.min(tauntCount - 1, phrases.length - 1)];
    toast(t(k));
  }

  // ─────────────────────────── lazy init: mini-maps + charts
  function lazyInitMapsAndCharts() {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const card = e.target;
        const id = card.dataset.id;
        const d = DESTINATIONS.find((x) => x.id === id);
        if (!d) return;
        if (!miniMaps.has(id)) initMiniMap(d, card);
        if (!charts.has(id)) initClimateChart(d, card);
        if (miniMaps.has(id) && charts.has(id)) obs.unobserve(card);
      });
    }, { rootMargin: "240px 0px" });
    $$(".dest-card").forEach((c) => obs.observe(c));
  }

  function initMiniMap(d, card) {
    const el = $(".dest-mini-map", card);
    if (!el || !el.offsetParent) return;
    const map = L.map(el, {
      scrollWheelZoom: false,
      dragging: false,
      doubleClickZoom: false,
      touchZoom: false,
      boxZoom: false,
      keyboard: false,
      zoomControl: false,
      attributionControl: true,
    });
    miniMaps.set(d.id, map);
    L.tileLayer(TILES_URL, { attribution: TILES_ATTR, subdomains: "abcd", maxZoom: 18 }).addTo(map);

    L.circleMarker(ORIGIN.coords, {
      radius: 7, color: "#1c2541", weight: 3, fillColor: "#fff", fillOpacity: 1,
    }).bindTooltip("🏠 " + pick(ORIGIN.name), { permanent: false, direction: "top" }).addTo(map);

    L.circleMarker(d.coords, {
      radius: 9, color: d.accent, weight: 3, fillColor: d.accent, fillOpacity: 0.85,
    }).bindTooltip(d.emoji + " " + pick(d.name), { permanent: false, direction: "top" }).addTo(map);

    L.polyline([ORIGIN.coords, d.coords], {
      color: d.accent, weight: 3, opacity: 0.7,
      dashArray: d.travel.mode === "fly" ? "8,6" : null,
    }).addTo(map);

    if (d.secondaryCoords) {
      L.circleMarker(d.secondaryCoords, {
        radius: 7, color: d.accent, weight: 2, fillColor: "#fff", fillOpacity: 1,
      }).bindTooltip(pick(d.secondaryLabel), { permanent: false }).addTo(map);
      L.polyline([d.coords, d.secondaryCoords], {
        color: d.accent, weight: 2, opacity: 0.7, dashArray: "4,4",
      }).addTo(map);
    }

    const bounds = [ORIGIN.coords, d.coords];
    if (d.secondaryCoords) bounds.push(d.secondaryCoords);
    map.fitBounds(bounds, { padding: [20, 20] });
    setTimeout(() => map.invalidateSize(), 100);
  }

  function initClimateChart(d, card) {
    const canvas = $(".climate-chart", card);
    if (!canvas) return;
    const climate = CLIMATE[d.id];
    if (!climate) return;

    const labels = Array.from({ length: 31 }, (_, i) => "Oct " + (i + 1));
    const datasets = [];

    const tripBg = (i) => TRIP_DAYS.includes(i) ? "#1c2541" : d.accent;
    const tripBgLow = (i) => TRIP_DAYS.includes(i) ? "#1c2541" : "rgba(28,37,65,.45)";

    datasets.push({
      label: pick(climate.primary.label) + " — High °F",
      data: climate.primary.highF,
      borderColor: d.accent,
      backgroundColor: d.accent + "30",
      tension: 0.35,
      pointRadius: (ctx) => TRIP_DAYS.includes(ctx.dataIndex) ? 5 : 2,
      pointBackgroundColor: (ctx) => tripBg(ctx.dataIndex),
      borderWidth: 2,
      fill: false,
    });
    datasets.push({
      label: pick(climate.primary.label) + " — Low °F",
      data: climate.primary.lowF,
      borderColor: "rgba(28,37,65,.55)",
      borderDash: [4, 3],
      backgroundColor: "rgba(28,37,65,.10)",
      tension: 0.35,
      pointRadius: (ctx) => TRIP_DAYS.includes(ctx.dataIndex) ? 4 : 1.5,
      pointBackgroundColor: (ctx) => tripBgLow(ctx.dataIndex),
      borderWidth: 1.5,
      fill: false,
    });

    if (climate.secondary) {
      datasets.push({
        label: pick(climate.secondary.label) + " — High °F",
        data: climate.secondary.highF,
        borderColor: "#7a4a0c",
        backgroundColor: "rgba(122,74,12,.10)",
        tension: 0.35,
        pointRadius: 1.5,
        borderWidth: 2,
        borderDash: [],
        fill: false,
      });
      datasets.push({
        label: pick(climate.secondary.label) + " — Low °F",
        data: climate.secondary.lowF,
        borderColor: "#7a4a0c",
        backgroundColor: "rgba(122,74,12,.05)",
        tension: 0.35,
        pointRadius: 1.5,
        borderWidth: 1.5,
        borderDash: [4, 3],
        fill: false,
      });
    }

    const tripBandPlugin = {
      id: "tripBand_" + d.id,
      beforeDatasetsDraw(chart) {
        const meta = chart.getDatasetMeta(0);
        const startPt = meta?.data?.[TRIP_DAYS[0]];
        const endPt   = meta?.data?.[TRIP_DAYS[TRIP_DAYS.length - 1]];
        if (!startPt || !endPt) return;
        const left  = startPt.x;
        const right = endPt.x;
        const { ctx, chartArea } = chart;
        ctx.save();
        ctx.fillStyle = "rgba(255,107,107,0.10)";
        ctx.fillRect(left, chartArea.top, right - left, chartArea.bottom - chartArea.top);
        ctx.strokeStyle = "rgba(192,57,43,.55)";
        ctx.setLineDash([4, 3]);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(left, chartArea.top); ctx.lineTo(left, chartArea.bottom);
        ctx.moveTo(right, chartArea.top); ctx.lineTo(right, chartArea.bottom);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#c0392b";
        ctx.font = "600 11px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("✈ " + t("weather_trip_band"), (left + right) / 2, chartArea.top + 14);
        ctx.restore();
      },
    };

    const chart = new Chart(canvas, {
      type: "line",
      data: { labels, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        plugins: {
          legend: { position: "bottom", labels: { boxWidth: 14, font: { size: 11 } } },
          tooltip: {
            callbacks: {
              title: (items) => items[0].label,
              label: (ctx) => `${ctx.dataset.label}: ${ctx.formattedValue}°F`,
            },
          },
          title: {
            display: true,
            text: `${pick(climate.primary.label)} · ${climate.primary.rainInches}″ Oct rain — ${pick(climate.primary.rainNote)}`,
            font: { size: 12, weight: "normal" },
            color: "#7a7e95",
            padding: { bottom: 6 },
          },
        },
        scales: {
          y: { ticks: { callback: (v) => v + "°F" }, grid: { color: "#eee" } },
          x: { grid: { display: false }, ticks: { maxTicksLimit: 8, font: { size: 11 } } },
        },
      },
      plugins: [tripBandPlugin],
    });
    charts.set(d.id, chart);
  }

  // ─────────────────────────── voting flow
  function openVoteModal(d) {
    pendingVoteDest = d;
    $("#vm-dest").textContent = pick(d.name);
    $("#vm-name").value = sessionStorage.getItem(SS_NAME) || voter?.voter_label || "";
    $("#vm-comment").value = "";
    $("#vm-error").hidden = true;
    $("#vote-modal").hidden = false;
    setTimeout(() => $("#vm-name").focus(), 50);
  }
  function closeVoteModal() {
    $("#vote-modal").hidden = true;
    pendingVoteDest = null;
  }

  async function submitVote() {
    if (!pendingVoteDest || !voter) return;
    const name = $("#vm-name").value.trim();
    const comment = $("#vm-comment").value.trim();
    if (name) sessionStorage.setItem(SS_NAME, name);
    const btn = $("#vm-confirm");
    btn.disabled = true;
    btn.textContent = t("vote_voting");
    const r = await api("/api/vote", {
      method: "POST",
      body: JSON.stringify({
        destination_id: pendingVoteDest.id,
        voter_name: name || voter.voter_label,
        comment,
      }),
    });
    btn.disabled = false;
    btn.textContent = t("confirm_vote");
    if (!r.ok) {
      $("#vm-error").textContent = r.body?.error || t("vote_error");
      $("#vm-error").hidden = false;
      return;
    }
    myVote = {
      destination_id: pendingVoteDest.id,
      voter_name: name || voter.voter_label,
      comment,
    };
    closeVoteModal();
    toast(t("vote_thanks"));
    renderVotedBanner();
    renderCards();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
})();
