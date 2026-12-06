// Kira Bliss — site scripts

// 1a) Design page: builds the tiles from js/projects-list.js
const designEl = document.querySelector("[data-design-grid]");
if (designEl && window.PROJECTS) {
  // Skips projects with no page yet, and any marked hidden: true
  window.PROJECTS.filter((p) => p.page && !p.hidden).forEach(({ title, image, page }) => {
    const tile = document.createElement(page ? "a" : "div");
    tile.className = "design-tile";
    if (page) tile.href = "projects/" + page;
    const img = document.createElement("img");
    img.src = "images/design/" + image;
    img.alt = "";
    img.loading = "lazy";
    const label = document.createElement("span");
    label.className = "tile-title";
    label.textContent = title;
    tile.append(img, label);
    designEl.appendChild(tile);
  });
}

// 1b) Illustration gallery: builds from js/gallery-list.js and deals the
//     images into columns left to right (3 on desktop, 2 on phones)
const galleryEl = document.querySelector("[data-gallery]");
if (galleryEl && window.ILLUSTRATIONS) {
  const figs = window.ILLUSTRATIONS.map(({ file, title }) => {
    const fig = document.createElement("figure");
    fig.className = "rise";
    const img = document.createElement("img");
    img.src = "images/illustration/" + file;
    img.alt = title || "Illustration by Kira Bliss";
    img.loading = "lazy";
    fig.appendChild(img);
    return fig;
  });
  let current = 0;
  const layout = () => {
    const n = window.innerWidth >= 900 ? 3 : 2;
    if (n === current) return;
    current = n;
    galleryEl.innerHTML = "";
    const cols = Array.from({ length: n }, () => {
      const c = document.createElement("div");
      c.className = "gallery-col";
      galleryEl.appendChild(c);
      return c;
    });
    figs.forEach((f, i) => cols[i % n].appendChild(f));
  };
  layout();
  window.addEventListener("resize", layout);
}

// 2) "Rise from bottom" animation for anything with class="rise"
const risers = document.querySelectorAll(".rise");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  risers.forEach((el) => io.observe(el));
} else {
  risers.forEach((el) => el.classList.add("is-visible"));
}

// 3) Contact form — sends through Web3Forms without leaving the page
const form = document.querySelector("[data-contact-form]");
if (form) {
  const status = form.querySelector(".form-status");
  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    status.textContent = "Sending…";
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (data.success) {
        form.reset();
        status.textContent = "Thanks! Your note is on its way. I'll be in touch soon.";
      } else {
        status.textContent = "Hmm, that didn't send. Please try again or email me directly below.";
      }
    } catch {
      status.textContent = "Hmm, that didn't send. Please try again or email me directly below.";
    }
  });
}

// 4) Keep the footer year current
document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
