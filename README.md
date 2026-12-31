# Mothu.

Open `index.html` in a current browser to preview the site. No server, account, external font request or JavaScript build is needed to use the portfolio. All models are original illustrations. They are intended as visual introductions to the films, not measured historical reconstructions. The three film posters use concept artwork.

## Navigation

Scroll, choose Film index, or use the left and right arrow keys. Drag across an exhibit to turn it. Choose Disassemble or the + button to separate its parts. Escape closes a dialog or reassembles a model. The sound button starts the synthesized ambience. Phones use a vertical layout. With WebGL 2 unavailable, the same scenes and separated parts appear as rendered stills. Reduced motion disables automatic movement.

## Publish a monthly update

1. In the GitHub repository, upload a landscape image to the project root and edit `content.js`. Duplicate a film object including the comma between objects.
2. Change title, year, place, status, story and image. The optional `lines` pair controls a short title and its italic second line. Delete it for automatic wrapping. Remove `model` for a new project with only a poster. The current 3D models are `crown`, `helm` (the ship) and `capsule`.
3. Add the public HTTPS link in `video` when a film is ready. Set the HTTPS links in `socials` when you want them to be public. Empty links stay hidden. Remember that the source of this repository is public too.
4. Commit the files on main. GitHub Pages publishes the updated site automatically. If editing locally again, pull any changes made on GitHub first.

## Local release

In a checked-out repository with GitHub CLI signed in, run `bash publish.sh`. This checks the local build, pushes main without force to the signed-in account's existing public mothu repository, sets the Pages source to the root of main, and compares the published HTML, JavaScript, stylesheet and opening stills with the local commit. The source ZIP is suitable for preview and contains no Git history.

## Developer checks

- `node tests/logic.cjs` exercises the scripts and checks navigation, model data, local assets and fallback behavior using a simulated page.
- `npm install` and `npx playwright install chromium` install development tools on a fresh checkout. The website itself needs neither.
- `npm test` runs desktop, mobile and reduced-motion checks in Chromium and saves screenshots under `.previews/`. Publishing runs this automatically when Playwright is available. A failed browser assertion stops publication. An unavailable Chromium executable or blocked browser launch is reported and skipped.
- `npm run build` regenerates `objects.js` after changes to `src/`. The included bundle uses Three.js for geometry and a WebGL 2 renderer for the scene. See `THREE-LICENSE.txt` and the licenses in `fonts/`. The files in `stills/` are offline renders of the shaders and are independent of the JavaScript bundle.
