// ===========================================================
//  GLOBAL FOOTER: edit this one file to update every page.
//  Each page has <footer class="site-footer" id="site-footer"></footer>
//  and this script fills it in.
// ===========================================================

const FOOTER = {
  name: "KIRA BLISS",
  tagline: "Graphic Designer ✶ Illustrator ✶ Muralist",
  instagram: "https://www.instagram.com/kbliss.creates/",
  linkedin: "https://www.linkedin.com/in/kira-bliss-0625",
};

(function () {
  const el = document.getElementById("site-footer");
  if (!el) return;

  // Finds the images folder correctly from any page, including pages inside /projects/
  const star = new URL("../images/footer-star.gif", document.currentScript.src).href;
  const year = new Date().getFullYear();

  el.innerHTML = `
    <img class="footer-star" src="${star}" alt="" width="145" height="138">
    <p class="footer-name">${FOOTER.name}</p>
    <p class="footer-meta">${FOOTER.tagline}</p>
    <p class="footer-meta">${year} Kira Bliss. All Rights Reserved.</p>
    <ul class="socials">
      <li><a href="${FOOTER.instagram}" aria-label="Instagram" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3" fill="currentColor"/></svg>
      </a></li>
      <li><a href="${FOOTER.linkedin}" aria-label="LinkedIn" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm7 0h3.8v1.6h.06c.53-1 1.84-2.06 3.8-2.06 4.06 0 4.8 2.67 4.8 6.15V21h-4v-4.94c0-1.18-.02-2.7-1.64-2.7-1.65 0-1.9 1.28-1.9 2.6V21H10V9.75Z"/></svg>
      </a></li>
    </ul>`;
})();
