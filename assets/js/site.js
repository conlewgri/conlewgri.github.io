/* Shared behaviour: rendering portfolio content, video embeds, lightbox, reveal-on-scroll. */
(function () {
  const data = window.PORTFOLIO || { projects: [], videos: [], photos: [] };

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- Projects ----------
  function projectCard(p) {
    const media = p.image
      ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">`
      : `<div class="placeholder">${esc(p.title)}</div>`;
    const meta = [p.org, p.year].filter(Boolean).map(esc).join(" · ");
    const tags = (p.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("");
    const link = p.link
      ? `<div class="card-foot"><a class="text-link" href="${esc(p.link)}" target="_blank" rel="noopener">View project →</a></div>`
      : "";
    return `<article class="card reveal">
      <div class="card-media">${media}</div>
      <div class="card-body">
        ${meta ? `<div class="card-meta">${meta}</div>` : ""}
        <h3 class="h3">${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        ${tags ? `<div class="tags">${tags}</div>` : ""}
        ${link}
      </div>
    </article>`;
  }

  // ---------- Videos ----------
  function videoCard(v, i) {
    let frame;
    if (v.src) {
      frame = `<video controls playsinline preload="metadata" ${v.poster ? `poster="${esc(v.poster)}"` : ""} src="${esc(v.src)}"></video>`;
    } else {
      const thumb = v.poster || (v.youtube ? `https://i.ytimg.com/vi/${esc(v.youtube)}/hqdefault.jpg` : "");
      frame = `<button class="video-poster" data-video="${i}" aria-label="Play ${esc(v.title)}">
          ${thumb ? `<img src="${thumb}" alt="" loading="lazy">` : `<div class="placeholder"></div>`}
          <span class="play"></span>
        </button>`;
    }
    return `<article class="card reveal">
      <div class="video-frame${v.vertical ? " vertical" : ""}">${frame}</div>
      <div class="card-body">
        <h3 class="h3">${esc(v.title)}</h3>
        ${v.description ? `<p>${esc(v.description)}</p>` : ""}
      </div>
    </article>`;
  }

  function embedUrl(v) {
    if (v.youtube) return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtube)}?autoplay=1&rel=0`;
    if (v.vimeo) return `https://player.vimeo.com/video/${encodeURIComponent(v.vimeo)}?autoplay=1`;
    return "";
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-video]");
    if (!btn) return;
    const v = data.videos[+btn.dataset.video];
    const url = v && embedUrl(v);
    if (!url) return;
    const iframe = document.createElement("iframe");
    iframe.src = url;
    iframe.title = v.title;
    iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    iframe.allowFullscreen = true;
    btn.replaceWith(iframe);
  });

  // ---------- Photos + lightbox ----------
  function photoTile(p, i) {
    return `<button class="photo reveal" data-photo="${i}" aria-label="Open photo${p.caption ? ": " + esc(p.caption) : ""}">
      <img src="${esc(p.src)}" alt="${esc(p.caption || "")}" loading="lazy">
      ${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ""}
    </button>`;
  }

  let lb, lbIndex = 0;
  function openLightbox(i) {
    lbIndex = i;
    if (!lb) {
      lb = document.createElement("div");
      lb.className = "lightbox";
      lb.setAttribute("role", "dialog");
      lb.setAttribute("aria-modal", "true");
      lb.innerHTML = `<img alt=""><p></p>
        <button class="lb-close" aria-label="Close">×</button>
        <button class="lb-prev" aria-label="Previous">‹</button>
        <button class="lb-next" aria-label="Next">›</button>`;
      lb.addEventListener("click", (e) => {
        if (e.target === lb || e.target.classList.contains("lb-close")) closeLightbox();
        if (e.target.classList.contains("lb-prev")) step(-1);
        if (e.target.classList.contains("lb-next")) step(1);
      });
      document.body.appendChild(lb);
    }
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    showPhoto();
    lb.querySelector(".lb-close").focus();
  }
  function showPhoto() {
    const p = data.photos[lbIndex];
    lb.querySelector("img").src = p.src;
    lb.querySelector("img").alt = p.caption || "";
    lb.querySelector("p").textContent = p.caption || "";
    const multi = data.photos.length > 1;
    lb.querySelector(".lb-prev").hidden = !multi;
    lb.querySelector(".lb-next").hidden = !multi;
  }
  function step(d) {
    lbIndex = (lbIndex + d + data.photos.length) % data.photos.length;
    showPhoto();
  }
  function closeLightbox() {
    lb.hidden = true;
    document.body.style.overflow = "";
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-photo]");
    if (t) openLightbox(+t.dataset.photo);
  });
  document.addEventListener("keydown", (e) => {
    if (!lb || lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  // ---------- Mount points ----------
  const $ = (sel) => document.querySelector(sel);

  const featured = $("#featured-projects");
  if (featured) {
    const list = data.projects.filter((p) => p.featured).slice(0, 3);
    featured.innerHTML = (list.length ? list : data.projects.slice(0, 3)).map(projectCard).join("");
  }

  const emptyMsg = (what) => `<p class="empty">No ${what} added yet.</p>`;
  const pj = $("#pf-projects"), vd = $("#pf-videos"), ph = $("#pf-photos");
  if (pj) pj.innerHTML = data.projects.length ? data.projects.map(projectCard).join("") : emptyMsg("projects");
  if (vd) vd.innerHTML = data.videos.length ? data.videos.map(videoCard).join("") : emptyMsg("videos");
  if (ph) ph.innerHTML = data.photos.length ? data.photos.map(photoTile).join("") : emptyMsg("photos");

  // Filters on the portfolio page
  const filters = document.querySelectorAll(".filter");
  if (filters.length) {
    const counts = { all: data.projects.length + data.videos.length + data.photos.length, projects: data.projects.length, videos: data.videos.length, photos: data.photos.length };
    filters.forEach((f) => {
      f.insertAdjacentHTML("beforeend", `<span class="count">${counts[f.dataset.filter]}</span>`);
      f.addEventListener("click", () => applyFilter(f.dataset.filter));
    });
    function applyFilter(key) {
      filters.forEach((f) => f.setAttribute("aria-pressed", String(f.dataset.filter === key)));
      document.querySelectorAll(".pf-group").forEach((g) => {
        g.hidden = key !== "all" && g.dataset.group !== key;
      });
      if (history.replaceState) history.replaceState(null, "", key === "all" ? location.pathname : "#" + key);
    }
    const initial = location.hash.slice(1);
    applyFilter(counts[initial] !== undefined ? initial : "all");
  }

  // ---------- Reveal on scroll ----------
  const els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach((el) => io.observe(el));
  } else {
    els.forEach((el) => el.classList.add("in"));
  }

  const yr = $("#year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
