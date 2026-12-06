# Kira Bliss — Portfolio

Plain HTML/CSS/JS. No build step: edit a file, upload it, done.

## Folder map
- `index.html`, `about.html`, `design.html`, `illustration.html`, `contact.html`: the main pages
- `projects/`: one page per design project (`blissful-habits.html` is the finished example,
  `project-template.html` is a blank starter)
- `css/style.css`: all styling. Colors and fonts live at the top.
- `js/header.js`: logo + menu for every page
- `js/footer.js`: footer for every page
- `js/projects-list.js`: **the tiles on the Design page**
- `js/gallery-list.js`: **the images on the Illustration page**
- `images/`: artwork. Everything here was cropped from the Figma mockups as a stand-in.
  Replace with full-quality exports using the **same file names** and nothing else needs changing.

## Add a design project
1. **Featured image:** save it in `images/design/` (best at 1200 × 1294 px, the same shape as the tiles).
2. **Tile:** open `js/projects-list.js` and copy a line, e.g.
   `{ title: "Loyal Sons Barber Shop", image: "loyal-sons.jpg", page: "" },`
   The `title` is what shows on the lavender hover. Lines are in the order the tiles appear.
3. **Project page:** copy `projects/project-template.html`, rename it (e.g. `loyal-sons.html`),
   fill in the title, details and description, and point the images at a folder like
   `images/projects/loyal-sons/`.
4. Put the page's file name in the tile's `page` (e.g. `page: "loyal-sons.html"`). Until then the
   tile shows but isn't clickable.

### Project page image rows (mix and match)
- `p-row cols-2`: two images side by side
- `p-row cols-3`: three across (add `keep` to stay three-across on phones)
- `p-row cols-3 spaced`: three across with extra room (good for spot illustrations)
- `p-row feature`: one big image with a stack on the right
- `p-row` alone: one full-width image
- Add `class="rise"` to any image to get the rise-from-bottom animation.
- The colored link band uses `--accent` in the page's `<body>` tag (Blissful Habits uses `#B9E4ED`).

## Add an illustration
1. Put the image in `images/illustration/`.
2. Open `js/gallery-list.js` and add a line at the top:
   `{ file: "my-new-piece.jpg", title: "Short description" },`
The gallery deals images left to right into 3 columns (2 on phones), so the top line is the top-left image.

## Header, menu and footer
Edit `js/header.js` (menu items) or `js/footer.js` (tagline, social links) and every page updates.

## Animated GIF headers
Export into `images/` and change the `src` on the `hand-header` image. Spots are marked with
`<!-- Swap for your animated GIF -->` comments.

## Contact form
Get a free access key at https://web3forms.com (enter kirabliss25@gmail.com) and paste it into
`contact.html` where it says `YOUR_WEB3FORMS_ACCESS_KEY`.

## Hidden mode → launch
While hidden, every page has `<meta name="robots" content="noindex, nofollow">` and `robots.txt`
blocks crawlers. At launch: delete that meta line from each page and update `robots.txt`.
