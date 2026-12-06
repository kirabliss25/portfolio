// ===========================================================
//  GLOBAL HEADER + NAVIGATION: edit this one file to update every page.
//  Each page has <header class="site-header" id="site-header"></header>
//  followed right away by this script, which fills it in.
// ===========================================================

// Menu items, in order. "file" is the page it links to.
const NAV = [
  { label: "Design", file: "design.html" },
  { label: "Illustration", file: "illustration.html" },
  { label: "About", file: "about.html" },
  { label: "Contact", file: "contact.html" },
];

(function () {
  const el = document.getElementById("site-header");
  if (!el) return;

  // Works out links from the site's main folder, so it works from any page (including /projects/)
  const root = new URL("../", document.currentScript.src).href;
  // Current page name, with or without ".html" (GitHub serves both /design and /design.html)
  const here = (location.pathname.split("/").pop() || "index").replace(/\.html$/, "") + ".html";
  const inProjects = location.pathname.includes("/projects/");

  const items = NAV.map(({ label, file }) => {
    const current = file === here || (inProjects && file === "design.html");
    return `<li><a href="${root}${file}"${current ? ' aria-current="page"' : ""}>${label}</a></li>`;
  }).join("");

  el.innerHTML = `
    <a class="logo" href="${root}index.html"><img src="${root}images/logo.png" alt="Kira Bliss" width="421" height="109"></a>
    <nav class="nav" aria-label="Main"><ul>${items}</ul></nav>`;
})();
