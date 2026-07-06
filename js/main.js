// Shared rendering logic across pages

function chipHTML(cat){
  return `<span class="chip cat-${cat}"><span class="dot"></span>${CATEGORY_LABELS[cat]}</span>`;
}

// Assigns a visual rhythm to grid tiles so the layout isn't a flat repeat
function sizeClassForIndex(i){
  const pattern = ["wide", "small", "tall", "small", "wide", "small", "tall", "small", "wide", "small", "small"];
  return pattern[i % pattern.length];
}

function renderCard(project, index){
  const sizeClass = sizeClassForIndex(index);
  return `
    <a class="card ${sizeClass}" href="project.html?slug=${project.slug}" data-cat="${project.category}">
      <img src="${project.cover}" alt="${project.title}" loading="eager" decoding="async">
      <div class="card-overlay">
        ${chipHTML(project.category)}
        <h3>${project.title}</h3>
        <div class="loc">${project.location} · ${project.year}</div>
      </div>
    </a>
  `;
}

function renderGrid(containerId, projects){
  const el = document.getElementById(containerId);
  if(!el) return;
  el.innerHTML = projects.map((p, i) => renderCard(p, i)).join("");
}

function initFilterBar(){
  const bar = document.getElementById("filter-bar");
  if(!bar) return;
  const buttons = bar.querySelectorAll(".filter-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.cat;
      const filtered = cat === "ALL" ? PROJECTS : PROJECTS.filter(p => p.category === cat);
      renderGrid("work-grid", filtered);
    });
  });
}

function renderProjectPage(){
  const container = document.getElementById("project-root");
  if(!container) return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("slug");
  const project = getProjectBySlug(slug);

  if(!project){
    container.innerHTML = `
      <div class="wrap" style="padding:80px 0;">
        <p>We couldn't find that project.</p>
        <a href="work.html" class="back">&larr; Back to work</a>
      </div>`;
    return;
  }

  document.title = `${project.title} — Miguel Angel Santivañez López`;

  const idx = PROJECTS.findIndex(p => p.slug === slug);
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  container.innerHTML = `
    <section class="project-hero">
      <div class="wrap">
        <a class="back" href="work.html">&larr; All work</a>
        ${chipHTML(project.category)}
        <h1>${project.title}</h1>
        <div class="meta-grid">
          <div><h4>Location</h4><p>${project.location}</p></div>
          <div><h4>Year</h4><p>${project.year}</p></div>
          <div><h4>Program</h4><p>${project.program}</p></div>
          <div><h4>Role</h4><p>${project.role}</p></div>
        </div>
      </div>
    </section>

    <section class="project-gallery">
      <div class="wrap">
        ${project.images.map(src => `<img src="${src}" alt="${project.title} drawing or render" loading="eager" decoding="async">`).join("")}
      </div>
    </section>

    <section class="wrap">
      <div class="project-body">
        <div class="lede">
          ${project.description.map(p => `<p>${p}</p>`).join("")}
        </div>
        <aside class="credits-box">
          <h4>Credits</h4>
          <p>${project.credits}</p>
          <h4>Category</h4>
          <p>${chipHTML(project.category)}</p>
        </aside>
      </div>
    </section>

    <nav class="project-nav">
      <div class="wrap" style="display:flex; justify-content:space-between; width:100%;">
        <a href="project.html?slug=${prev.slug}">&larr; ${prev.title}</a>
        <a href="project.html?slug=${next.slug}">${next.title} &rarr;</a>
      </div>
    </nav>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  renderGrid("work-grid", PROJECTS);
  renderGrid("featured-grid", PROJECTS.slice(0, 6));
  initFilterBar();
  renderProjectPage();
});
