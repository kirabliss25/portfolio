// ===========================================================
//  ILLUSTRATION COLLECTIONS: the three tiles at the top of the
//  Illustration page. Each one opens its own project page.
//
//  Each collection has three parts:
//    title: shows on the lavender hover
//    image: the tile image, saved in  images/illustration/collections/
//    page:  its page in the projects/ folder
//           (leave it as "" until the page exists; the tile stays
//            hidden until you fill this in)
//
//  To add a collection: copy a line, paste it in the order you
//  want, and change the three parts. Keep the commas.
//  To hide one for a while, add  hidden: true  to its line.
//  Tile images look best around 900 × 1100 px (a bit taller than wide).
// ===========================================================
window.COLLECTIONS = [
  { title: "Peachtober 2025", image: "peachtober-2025.jpg", page: "peachtober-2025.html" },
  // Example for the next one (remove the // at the start of the line to use it):
  // { title: "Collection Name", image: "collection-name.jpg", page: "collection-name.html" },
];

// ---------- Nothing to edit below this line ----------
(function () {
  const el = document.querySelector("[data-collections]");
  if (!el || !window.COLLECTIONS) return;
  window.COLLECTIONS.filter((c) => c.page && !c.hidden).forEach(({ title, image, page }) => {
    const tile = document.createElement("a");
    tile.className = "collection-tile";
    tile.href = "projects/" + page;
    const img = document.createElement("img");
    img.src = "images/illustration/collections/" + image;
    img.alt = "";
    img.loading = "lazy";
    const label = document.createElement("span");
    label.className = "tile-title";
    label.textContent = title;
    tile.append(img, label);
    el.appendChild(tile);
  });
})();
