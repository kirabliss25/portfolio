# Kira Bliss — Portfolio

Plain HTML/CSS/JS. No build step: edit a file, upload it, done.

## Folder map
- `index.html`: Home (built from the Figma mockup)
- `design.html` + `projects/`: Design grid and one page per project (placeholder layout)
- `illustration.html`: gallery with the "rise from bottom" scroll animation
- `about.html`, `contact.html`: placeholder layouts until their mockups exist
- `css/style.css`: all styling. Colors and fonts live at the top.
- `js/gallery-list.js`: **the list of illustrations** (edit this to add work)
- `images/`: artwork. Files here were cropped from the mockup as stand-ins; replace them with clean Figma exports using the same file names.

## Add a new illustration
1. Put the image in `images/illustration/` (about 2000px long side, JPG or WebP).
2. Open `js/gallery-list.js` and add a line at the top:
   `{ file: "my-new-piece.jpg", title: "My New Piece" },`

## Add a new design project
1. Copy `projects/project-one.html`, rename it (e.g. `projects/acme-rebrand.html`) and change the text and images.
2. In `design.html`, copy one `<a class="project">` block and point it at the new page and thumbnail.

## Animated GIF headers
Export as GIF (or better, WebP/MP4 for smaller files) into `images/` and change the `src` on the
`hand-header` image. Spots are marked with `<!-- Swap for your animated GIF -->` comments.

## Contact form
Get a free access key at https://web3forms.com (enter kirabliss25@gmail.com) and paste it into
`contact.html` where it says `YOUR_WEB3FORMS_ACCESS_KEY`.

## Hidden mode → launch
While hidden, every page has `<meta name="robots" content="noindex, nofollow">` and `robots.txt`
blocks crawlers. At launch: delete that meta line from each page and update `robots.txt`.
