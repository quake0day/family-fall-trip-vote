/* admin.js — admin dashboard */
(() => {
  const SS_TOKEN = "fft_admin_token";
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const t  = (k) => I18.t(k);
  const pick = (f) => I18.pick(f);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let token = null;
  let chart = null;
  let _cache = null;

  async function api(path, init = {}) {
    const headers = { "Content-Type": "application/json", ...(init.headers || {}) };
    if (token) headers["Authorization"] = "Bearer " + token;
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

  document.addEventListener("DOMContentLoaded", boot);
  document.addEventListener("lang-changed", () => { if (token) renderAll(); });

  async function boot() {
    I18.init();
    $("#lang-toggle").addEventListener("click", () => I18.toggle());

    const saved = sessionStorage.getItem(SS_TOKEN);
    if (saved) {
      token = saved;
      const r = await api("/api/admin/results");
      if (r.ok) { enterApp(r.body); return; }
      sessionStorage.removeItem(SS_TOKEN);
      token = null;
    }
    $("#admin-login-form").addEventListener("submit", onLogin);
  }

  async function onLogin(e) {
    e.preventDefault();
    const pw = $("#admin-pw").value;
    const errEl = $("#admin-error");
    errEl.hidden = true;
    const r = await api("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ password: pw }),
    });
    if (!r.ok || !r.body.token) { errEl.hidden = false; return; }
    token = r.body.token;
    sessionStorage.setItem(SS_TOKEN, token);
    const data = await api("/api/admin/results");
    if (!data.ok) { errEl.hidden = false; return; }
    enterApp(data.body);
  }

  function enterApp(data) {
    $("#admin-gate").hidden = true;
    $("#admin-app").hidden = false;
    $("#admin-signout").addEventListener("click", () => {
      sessionStorage.removeItem(SS_TOKEN);
      location.reload();
    });
    $("#toggle-unlock").addEventListener("click", () => toggleSetting("results_unlocked"));
    $("#toggle-voting").addEventListener("click", () => toggleSetting("voting_open"));
    $("#export-csv").addEventListener("click", exportCsv);
    $("#add-voter-form").addEventListener("submit", addVoter);
    renderAll(data);
  }

  async function renderAll(data) {
    if (!data) {
      const r = await api("/api/admin/results");
      if (!r.ok) return toast("Auth lost — re-login", true);
      data = r.body;
    }
    _cache = data;
    renderStatus(data);
    renderSummary(data);
    renderSettings(data);
    renderVotes(data);
    renderVoters(data);
  }

  function renderStatus(data) {
    const total = data.votes?.length || 0;
    const cap = data.voters?.length || 0;
    $("#admin-status").innerHTML = `📊 <strong>${total}</strong> / ${cap} ${pick({ en: "voters", zh: "人已投" })}`;
  }

  function renderSummary(data) {
    const counts = {};
    DESTINATIONS.forEach((d) => counts[d.id] = 0);
    (data.votes || []).forEach((v) => { counts[v.destination_id] = (counts[v.destination_id] || 0) + 1; });

    const sorted = DESTINATIONS.map((d) => ({ d, n: counts[d.id] || 0 }))
      .sort((a, b) => b.n - a.n);

    const ul = $("#admin-summary-list");
    ul.innerHTML = "";
    const max = sorted[0]?.n || 0;
    sorted.forEach(({ d, n }) => {
      const li = document.createElement("li");
      if (n === max && max > 0) li.classList.add("lead");
      li.innerHTML = `<span>${d.emoji} ${esc(pick(d.name))}</span><span class="count">${n}</span>`;
      ul.appendChild(li);
    });

    const ctx = $("#admin-chart");
    if (chart) chart.destroy();
    chart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: sorted.map(({ d }) => d.emoji + " " + pick(d.name)),
        datasets: [{
          label: t("results_total"),
          data: sorted.map(({ n }) => n),
          backgroundColor: sorted.map(({ d }) => d.accent),
          borderRadius: 8,
        }],
      },
      options: {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { ticks: { precision: 0 }, beginAtZero: true, grid: { color: "#eee" } },
          y: { grid: { display: false } },
        },
      },
    });
  }

  function renderSettings(data) {
    const unlocked = !!data.settings?.results_unlocked;
    const open = !!data.settings?.voting_open;

    $("#setting-results-label").innerHTML = unlocked
      ? `🔓 ${pick({ en: "Public results page is LIVE", zh: "结果页面**已公开**" })}`
      : `🔒 ${pick({ en: "Public results page hidden", zh: "结果页面未公开" })}`;
    $("#toggle-unlock").textContent = unlocked ? t("admin_relock") : t("admin_unlock");

    $("#setting-voting-label").innerHTML = open
      ? `🗳️ ${t("admin_voting_open")}`
      : `🚫 ${t("admin_voting_closed")}`;
    $("#toggle-voting").textContent = open ? t("admin_close_voting") : t("admin_open_voting");
  }

  async function toggleSetting(key) {
    const cur = !!_cache?.settings?.[key];
    const r = await api("/api/admin/settings", {
      method: "POST",
      body: JSON.stringify({ key, value: cur ? "0" : "1" }),
    });
    if (!r.ok) return toast(r.body?.error || "Update failed", true);
    toast("✅");
    renderAll();
  }

  function renderVotes(data) {
    const tbody = $("#votes-body");
    tbody.innerHTML = "";
    const voterByCode = Object.fromEntries((data.voters || []).map((p) => [p.code, p]));
    (data.votes || []).slice().sort((a, b) => b.created_at - a.created_at).forEach((v) => {
      const dest = DESTINATIONS.find((d) => d.id === v.destination_id);
      const p = voterByCode[v.voter_code] || { voter_label: "?", family_label: "?" };
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><strong>${esc(p.voter_label)}</strong>${v.voter_name && v.voter_name !== p.voter_label ? `<br><span class="muted">"${esc(v.voter_name)}"</span>` : ""}</td>
        <td>${esc(p.family_label)}</td>
        <td>${dest ? dest.emoji + " " + esc(pick(dest.name)) : esc(v.destination_id)}</td>
        <td>${esc(v.comment || "")}</td>
        <td class="muted">${new Date(v.created_at * 1000).toLocaleString()}</td>
      `;
      tbody.appendChild(tr);
    });
    if (!data.votes?.length) {
      tbody.innerHTML = `<tr><td colspan="5" class="muted" style="text-align:center;padding:18px">${t("no_votes_yet")}</td></tr>`;
    }
  }

  function renderVoters(data) {
    const tbody = $("#voters-body");
    tbody.innerHTML = "";
    const voted = new Set((data.votes || []).map((v) => v.voter_code));
    (data.voters || []).forEach((p) => {
      const link = `${location.origin}/?u=${encodeURIComponent(p.code)}`;
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${esc(p.family_label)}</td>
        <td>${esc(p.voter_label)}</td>
        <td class="code">${esc(p.code)}</td>
        <td class="code">${esc(p.password)}</td>
        <td>${voted.has(p.code) ? "✅" : "—"}</td>
        <td>
          <button class="ghost-btn copy-btn" data-link="${esc(link)}" data-pw="${esc(p.password)}" type="button">${t("admin_copy_link")}</button>
        </td>
        <td>
          <button class="ghost-btn del-btn" data-code="${esc(p.code)}" type="button">${t("admin_delete")}</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
    $$("#voters-body .copy-btn").forEach((b) => b.addEventListener("click", () => {
      const link = b.getAttribute("data-link");
      const pw   = b.getAttribute("data-pw");
      const text = `${link}\n${pick({ en: "Password:", zh: "密码:" })} ${pw}`;
      navigator.clipboard?.writeText(text);
      toast("📋 " + t("admin_link_copied"));
    }));
    $$("#voters-body .del-btn").forEach((b) => b.addEventListener("click", async () => {
      const code = b.getAttribute("data-code");
      if (!confirm(t("admin_delete_q") + "\n\n" + code)) return;
      const r = await api("/api/admin/voters", {
        method: "DELETE",
        body: JSON.stringify({ code }),
      });
      if (!r.ok) return toast(r.body?.error || "Delete failed", true);
      toast("🗑️");
      renderAll();
    }));
  }

  async function addVoter(e) {
    e.preventDefault();
    const family_label = $("#new-family").value.trim();
    const voter_label  = $("#new-voter").value.trim();
    const password     = $("#new-pw").value.trim();
    const code         = $("#new-code").value.trim().toUpperCase();
    if (!family_label || !voter_label || !password) return;
    const r = await api("/api/admin/voters", {
      method: "POST",
      body: JSON.stringify({ family_label, voter_label, password, code: code || null }),
    });
    if (!r.ok) return toast(r.body?.error || "Failed", true);
    $("#new-family").value = "";
    $("#new-voter").value = "";
    $("#new-pw").value = "";
    $("#new-code").value = "";
    toast("✅ " + r.body.code);
    renderAll();
  }

  function exportCsv() {
    const data = _cache;
    if (!data?.votes?.length) return toast("No votes to export", true);
    const voterByCode = Object.fromEntries((data.voters || []).map((p) => [p.code, p]));
    const head = ["voter_code", "family_label", "voter_label", "voter_name", "destination_id", "destination_name", "comment", "created_at"];
    const rows = [head.join(",")];
    data.votes.forEach((v) => {
      const p = voterByCode[v.voter_code] || {};
      const dest = DESTINATIONS.find((d) => d.id === v.destination_id);
      const row = [
        v.voter_code,
        p.family_label || "",
        p.voter_label  || "",
        v.voter_name   || "",
        v.destination_id,
        dest ? dest.name.en : "",
        (v.comment || "").replace(/\n/g, " "),
        new Date(v.created_at * 1000).toISOString(),
      ].map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",");
      rows.push(row);
    });
    const blob = new Blob([rows.join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "family-fall-trip-vote-" + new Date().toISOString().slice(0, 10) + ".csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }
})();
