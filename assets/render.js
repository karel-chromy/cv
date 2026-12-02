/* Renders page sections from window.PROFILE. */
(function () {
  const D = window.PROFILE;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = id => document.getElementById(id);
  const set = (id, html) => { const el = $(id); if (el) el.innerHTML = html; };

  /* shared contact bits */
  document.querySelectorAll("[data-email]").forEach(a => { a.href = "mailto:" + D.email; if (!a.dataset.keep) a.textContent = D.email; });
  document.querySelectorAll("[data-linkedin]").forEach(a => { if (D.linkedin) a.href = D.linkedin; else a.remove(); });

  /* ---------- homepage ---------- */
  set("snapshot", D.snapshot.map(s =>
    `<li><b>${esc(s.value)}${s.unit ? `<small>${esc(s.unit)}</small>` : ""}</b><p>${esc(s.text)}</p></li>`).join(""));

  set("capabilities", D.capabilities.map(c =>
    `<div class="row cap"><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p><ul>${c.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join(""));

  set("roles", D.roles.map(r => r.featured
    ? `<article class="row job feature"><div class="when"><span class="meta">${esc(r.period)}</span><span class="org">${esc(r.org)}</span></div>
       <div class="body"><h3>${esc(r.title)}</h3><p class="scope">${esc(r.scope)}</p><ul>${r.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div></article>`
    : `<article class="row job past"><div class="when"><span class="meta">${esc(r.period)}</span></div>
       <div class="body"><h3>${esc(r.title)}, ${esc(r.org)}</h3><p class="scope">${esc(r.scope)}</p></div></article>`).join(""));

  set("cases", D.cases.map(c =>
    `<article class="row case"><div class="lead"><span class="meta">${esc(c.tag)}</span><h3>${esc(c.title)}</h3></div>
     <div class="ccc">
       <div><span class="meta">Context</span><p>${esc(c.context)}</p></div>
       <div><span class="meta">Challenge</span><p>${esc(c.challenge)}</p></div>
       <div><span class="meta">My contribution</span><p>${esc(c.contribution)}</p></div>
       <div class="out"><span class="meta">Outcome</span><p>${esc(c.outcome)}</p></div>
     </div></article>`).join(""));

  set("expertise", D.expertise.map(e =>
    `<div class="row exp-row"><span class="meta">${esc(e.area)}</span><ul>${e.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join(""));

  set("education", D.education.map((e, i) =>
    `<div class="row edu-row"><span class="meta lbl">${i === 0 ? "Mathematical modelling" : ""}</span><h3>${esc(e.school)}</h3><p>${esc(e.detail)}</p><span class="meta">${esc(e.years)}</span></div>`).join("")
    + `<div class="row edu-row"><span class="meta lbl"></span><h3>Languages</h3><p>${esc(D.languages)}</p><span class="meta"></span></div>`);

  /* ---------- detailed experience page ---------- */
  set("history", D.history.map(h =>
    `<div class="row hist"><span class="meta">${esc(h.period)}</span><h3>${esc(h.title)}</h3><p>${esc(h.org)}</p></div>`).join(""));

  if ($("projects")) {
    const yrs = y => y[0] === y[1] ? String(y[0]) : y[0] + " – " + y[1];
    set("projects", D.areas.map(a => {
      const ps = D.projects.filter(p => p.a === a.id).sort((x, y) => y.y[1] - x.y[1] || y.y[0] - x.y[0]);
      if (!ps.length) return "";
      return `<div class="area-block"><div class="area-title"><h3>${esc(a.name)}</h3><span class="meta">${ps.length} ${ps.length > 1 ? "projects" : "project"}</span></div>
      ${ps.map(p => `<details class="prj"><summary><span class="meta yr">${yrs(p.y)}</span><span class="t">${esc(p.t)}</span><span class="c">${esc(p.c)}</span><span class="pl" aria-hidden="true">+</span></summary>
        <div class="pd"><div><p><strong style="color:var(--text);font-weight:500">${esc(p.r)}.</strong> ${esc(p.d)}</p>${p.p.length ? `<ul>${p.p.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}<div class="tech">${p.k.map(esc).join("  /  ")}</div></div></div></details>`).join("")}</div>`;
    }).join(""));
  }
  set("hist-tech", D.historicalTech.map(esc).join(" / "));
  set("updated", esc(D.updated));
  set("proj-count", String(D.projects.length));
})();
