/* results.js — public results page (only meaningful after admin unlocks) */
(() => {
  const $  = (s, r = document) => r.querySelector(s);
  const t  = (k) => I18.t(k);
  const pick = (f) => I18.pick(f);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let _data = null;
  let _chart = null;

  document.addEventListener("DOMContentLoaded", boot);
  document.addEventListener("lang-changed", () => { if (_data) render(_data); });

  async function boot() {
    I18.init();
    $("#lang-toggle").addEventListener("click", () => I18.toggle());
    let res, body = null;
    try {
      res = await fetch("/api/results");
      try { body = await res.json(); } catch (_) {}
    } catch (e) { /* network */ }
    if (!res || !res.ok || !body) {
      $("#locked").hidden = false;
      return;
    }
    _data = body;
    render(body);
  }

  function render(data) {
    $("#unlocked").hidden = false;
    $("#locked").hidden = true;
    $("#total-votes").textContent = (data.votes || []).length;

    const counts = {};
    DESTINATIONS.forEach((d) => counts[d.id] = 0);
    (data.votes || []).forEach((v) => counts[v.destination_id] = (counts[v.destination_id] || 0) + 1);
    const sorted = DESTINATIONS.map((d) => ({ d, n: counts[d.id] || 0 }))
      .sort((a, b) => b.n - a.n);

    // Winner banner (only if at least one vote)
    const max = sorted[0]?.n || 0;
    const banner = $("#winner-banner");
    if (max > 0) {
      banner.hidden = false;
      $("#winner-emoji").textContent = sorted[0].d.emoji;
      $("#winner-name").textContent = pick(sorted[0].d.name);
    } else {
      banner.hidden = true;
    }

    // Bar chart
    if (_chart) _chart.destroy();
    _chart = new Chart($("#results-chart"), {
      type: "bar",
      data: {
        labels: sorted.map(({ d }) => d.emoji + " " + pick(d.name)),
        datasets: [{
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

    // Voter list
    const ul = $("#results-voters");
    ul.innerHTML = "";
    if (!data.votes?.length) {
      ul.innerHTML = `<li class="muted">${t("no_votes_yet")}</li>`;
      return;
    }
    data.votes.slice().sort((a, b) => a.created_at - b.created_at).forEach((v) => {
      const dest = DESTINATIONS.find((d) => d.id === v.destination_id);
      const who = v.voter_name || v.voter_label || v.voter_code;
      const fam = v.family_label ? ` <span class="muted">(${esc(v.family_label)})</span>` : "";
      const li = document.createElement("li");
      li.innerHTML = `
        <span class="who">${esc(who)}${fam}</span>
        <span class="what">→ ${dest ? dest.emoji + " " + esc(pick(dest.name)) : esc(v.destination_id)}</span>
        ${v.comment ? `<span class="comment">"${esc(v.comment)}"</span>` : ""}
      `;
      ul.appendChild(li);
    });
  }
})();
