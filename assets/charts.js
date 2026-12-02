/* Charts for the Career in data page. Plain SVG, no dependencies. */
(function () {
  const D = window.PROFILE, C = D.career;
  const AREAS = [
    { id: "lead",   name: "Leadership and delivery",      color: "#A5B4FC" },
    { id: "pharma", name: "Pharma and healthcare",        color: "#C9CCD6" },
    { id: "tech",   name: "Technology and services",      color: "#6E7BC4" },
    { id: "ecom",   name: "E-commerce and retail",        color: "#8A8F9C" },
    { id: "public", name: "Public sector",                color: "#E4E4E7" },
    { id: "telco",  name: "Telecommunications",           color: "#5D616C" },
    { id: "fmcg",   name: "Consumer goods and research",  color: "#41444D" }
  ];
  const ORDER = ["fmcg", "telco", "ecom", "public", "tech", "pharma", "lead"];
  const A = Object.fromEntries(AREAS.map(a => [a.id, a]));
  const YEARS = Object.keys(C.byYear).map(Number);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = id => document.getElementById(id);
  const pct = v => Math.round(v * 100) + " %";

  /* ---------- key facts ---------- */
  const rs = C.roleShift, sumW = rs.reduce((s, r) => s + r[1], 0), sumC = rs.reduce((s, r) => s + r[2], 0);
  const industries = new Set(D.projects.map(p => p.a).filter(a => a !== "lead")).size;
  $("facts").innerHTML = [
    [YEARS[YEARS.length - 1] - YEARS[0], "years", "of records, since 2009"],
    [D.projects.length, "projects", "across " + industries + " industries"],
    [pct(rs[1][1] / sumW), "", "of my career spent hands-on in engineering, architecture and analysis"],
    [pct(rs[0][2] / sumC), "", "of 2026 spent on leadership and delivery management"]
  ].map(([v, u, t]) => `<li><b>${v}${u ? `<small>${u}</small>` : ""}</b><p>${t}</p></li>`).join("");

  /* ---------- 1. industry mix, 100 % stacked area ---------- */
  function mono(pts) {
    const n = pts.length, t = new Array(n), s = [];
    for (let i = 0; i < n - 1; i++) s.push((pts[i + 1][1] - pts[i][1]) / (pts[i + 1][0] - pts[i][0]));
    for (let i = 1; i < n - 1; i++) { const a = s[i - 1], b = s[i]; t[i] = a * b <= 0 ? 0 : (Math.sign(a) + Math.sign(b)) * Math.min(Math.abs(a), Math.abs(b), .25 * Math.abs(a + b)); }
    t[0] = s[0] * .5; t[n - 1] = s[n - 2] * .5;
    let d = ""; for (let i = 0; i < n - 1; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], dx = (x1 - x0) / 3; d += `C${x0 + dx},${y0 + dx * t[i]} ${x1 - dx},${y1 - dx * t[i + 1]} ${x1},${y1}`; }
    return d;
  }
  const share = YEARS.map(y => { const d = C.byYear[y], tot = Object.values(d).reduce((a, b) => a + b, 0); return Object.fromEntries(ORDER.map(a => [a, (d[a] || 0) / tot])); });
  let focus = null;
  function mix() {
    const el = $("mix"), W = el.clientWidth, narrow = W < 640, H = narrow ? 260 : 380, m = { l: 0, r: 0, t: 8, b: 34 };
    const x = i => m.l + i * (W - m.l - m.r) / (YEARS.length - 1), y = v => m.t + (1 - v) * (H - m.t - m.b);
    let acc = YEARS.map(() => 0), paths = "";
    ORDER.forEach(a => {
      const lo = YEARS.map((_, i) => [x(i), y(acc[i])]);
      acc = acc.map((v, i) => v + share[i][a]);
      const hi = YEARS.map((_, i) => [x(i), y(acc[i])]), rev = lo.slice().reverse();
      paths += `<path class="layer${focus && focus !== a ? " dim" : ""}" data-a="${a}" fill="${A[a].color}" d="M${hi[0][0]},${hi[0][1]}${mono(hi)}L${rev[0][0]},${rev[0][1]}${mono(rev)}Z"/>`;
    });
    let grid = "";
    [0, .25, .5, .75, 1].forEach(v => grid += `<line x1="0" x2="${W}" y1="${y(v)}" y2="${y(v)}" class="gl"/>`);
    let ax = ""; YEARS.forEach((yr, i) => { if (narrow && i % 3) return; ax += `<text x="${x(i)}" y="${H - 10}" text-anchor="${i === 0 ? "start" : i === YEARS.length - 1 ? "end" : "middle"}">${yr}</text>`; });
    el.innerHTML = `<svg width="${W}" height="${H}" role="img" aria-label="Share of effort by industry per year, 2009 to 2026">${paths}${grid}<line class="guide" y1="${m.t}" y2="${H - m.b}" opacity="0"/>${ax}<rect class="hit" x="0" y="0" width="${W}" height="${H - m.b}" fill="transparent"/></svg><div class="ctip" role="status"></div>`;
    const svg = el.querySelector("svg"), tip = el.querySelector(".ctip"), guide = svg.querySelector(".guide"), hit = svg.querySelector(".hit");
    hit.addEventListener("mousemove", e => {
      const r = svg.getBoundingClientRect(), i = Math.max(0, Math.min(YEARS.length - 1, Math.round((e.clientX - r.left) / ((W) / (YEARS.length - 1)))));
      guide.setAttribute("x1", x(i)); guide.setAttribute("x2", x(i)); guide.setAttribute("opacity", 1);
      const rows = ORDER.slice().reverse().filter(a => share[i][a] > .004);
      tip.innerHTML = `<span class="meta">${YEARS[i]}</span>` + rows.map(a => `<div><i style="background:${A[a].color}"></i><span>${A[a].name}</span><b>${pct(share[i][a])}</b></div>`).join("");
      tip.style.opacity = 1; let lx = x(i) + 16; if (lx > W - 280) lx = x(i) - 286; tip.style.left = lx + "px"; tip.style.top = "12px";
    });
    hit.addEventListener("mouseleave", () => { tip.style.opacity = 0; guide.setAttribute("opacity", 0); });
  }
  $("mix-legend").innerHTML = ORDER.slice().reverse().map(a => `<button type="button" data-a="${a}" aria-pressed="false"><i style="background:${A[a].color}"></i>${A[a].name}</button>`).join("");
  $("mix-legend").querySelectorAll("button").forEach(b => b.onclick = () => {
    focus = focus === b.dataset.a ? null : b.dataset.a;
    $("mix-legend").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.a === focus)));
    mix();
  });

  /* ---------- 2. role shift ---------- */
  $("shift").innerHTML = rs.map(([n, w, c]) => {
    const pw = w / sumW, pc = c / sumC;
    return `<div class="row shift-row"><span class="sl">${esc(n)}</span><div class="sb">
      <div class="sline"><span class="meta">Career</span><div class="strack"><span style="width:${pw / .8 * 100}%;background:#5D616C"></span></div><b>${pct(pw)}</b></div>
      <div class="sline now"><span class="meta">2026</span><div class="strack"><span style="width:${pc / .8 * 100}%;background:#A5B4FC"></span></div><b>${pct(pc)}</b></div></div></div>`;
  }).join("");

  /* ---------- 3. projects over time ---------- */
  const T0 = 2009, T1 = 2027, pos = v => (v - T0) / (T1 - T0) * 100;
  let area = "all";
  const areasUsed = AREAS.filter(a => D.projects.some(p => p.a === a.id));
  $("proj-filter").innerHTML = `<button type="button" data-a="all" aria-pressed="true">All</button>` + areasUsed.map(a => `<button type="button" data-a="${a.id}" aria-pressed="false"><i style="background:${a.color}"></i>${a.name}</button>`).join("");
  $("proj-filter").querySelectorAll("button").forEach(b => b.onclick = () => { area = b.dataset.a; $("proj-filter").querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b))); gantt(); });
  const ticks = [2009, 2012, 2015, 2018, 2021, 2024].map(y => `<span style="left:${pos(y)}%">${y}</span>`).join("");
  const gridl = [2009, 2012, 2015, 2018, 2021, 2024, 2027].map(y => `<i style="left:${pos(y)}%"></i>`).join("");
  function gantt() {
    const ps = D.projects.filter(p => area === "all" || p.a === area).sort((a, b) => a.y[0] - b.y[0] || a.y[1] - b.y[1]);
    $("proj-count").textContent = ps.length + (ps.length === 1 ? " project" : " projects");
    $("gantt").innerHTML = `<div class="g-axis"><span></span><div class="g-ticks">${ticks}</div></div>` + ps.map(p =>
      `<div class="g-row"><span class="g-l"><b>${esc(p.t)}</b><span>${esc(p.c)}</span></span><span class="g-t">${gridl}<em style="left:${pos(p.y[0])}%;width:${pos(p.y[1] + 1) - pos(p.y[0])}%;background:${A[p.a].color}" title="${p.y[0]}–${p.y[1]}"></em></span></div>`).join("");
  }
  gantt();

  /* ---------- 4. technology over time ---------- */
  const tech = C.tech.map(([name, alias]) => {
    const ps = D.projects.filter(p => p.k.some(k => alias.includes(k)));
    return ps.length ? { name, y0: Math.min(...ps.map(p => p.y[0])), y1: Math.max(...ps.map(p => p.y[1])), n: ps.length } : null;
  }).filter(Boolean).sort((a, b) => a.y0 - b.y0 || a.y1 - b.y1);
  $("tech").innerHTML = `<div class="g-axis"><span></span><div class="g-ticks">${ticks}</div></div>` + tech.map(t =>
    `<div class="g-row tech-row"><span class="g-l"><b>${esc(t.name)}</b><span>${t.y0 === t.y1 ? t.y0 : t.y0 + " – " + t.y1}, ${t.n} ${t.n > 1 ? "projects" : "project"}</span></span><span class="g-t">${gridl}<em style="left:${pos(t.y0)}%;width:${pos(t.y1 + 1) - pos(t.y0)}%"></em></span></div>`).join("");

  /* responsive redraw */
  let lastW = 0, rt;
  new ResizeObserver(() => { const w = $("mix").clientWidth; if (w === lastW) return; lastW = w; clearTimeout(rt); rt = setTimeout(mix, 40); }).observe($("mix"));
})();
