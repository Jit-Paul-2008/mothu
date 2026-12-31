# Mothu.

Open `index.html` to preview the portfolio. The website runs directly from disk and on GitHub Pages. It includes the fonts, illustrations and 3D models. The models are artistic interpretations of the subjects. The three film posters are concept artwork.

## Explore the films

Scroll, choose **Film index** or press the left and right arrows to switch films. Drag across a model to turn it. **Disassemble** separates its parts. Use the plus sign on phones. Escape reassembles a model or closes an open story. Sound starts only when you enable it.

**Explore film** opens a short sequence for each project. Use Continue, the arrow keys, a horizontal swipe or the mouse wheel. **About & contact** opens the closing scene. Hover over a link or focus it with Tab to change the particle monogram. Contact links open in a new tab.

With WebGL 2 unavailable, the site uses rendered stills of the assembled and separated models. Reduced motion disables automatic camera movement and transitions.

## Publish a monthly update

1. Upload your landscape poster to the project root and edit `content.js`. Copy a film entry, including the comma between entries.
2. Edit the title, year, place, status, story and image. Remove `model` for a film with only a poster. The built-in 3D models are `crown`, `helm` for the ship and `capsule`. Remove `lines` for a title that wraps automatically.
3. Each optional `scenes` entry contains the heading, date or location, and a short paragraph. Delete the array to use just the opening synopsis.
4. Add the public URL in `video` once the film is available. Until then, the story links to the channel. Update profile URLs in `socials`. Empty links stay hidden. A direct WhatsApp URL makes the contact number public in the page source and Git history.
5. Commit the changes on main. GitHub Pages publishes them automatically. If you edit on GitHub, pull those changes before editing locally again.

The share preview uses `cover.jpg`. Update the absolute image URL in `index.html` if you change domains.

## Local release

From a checked-out repository with GitHub CLI signed in, run `bash publish.sh`. This tests the local site and pushes main without force to the signed-in account's existing public mothu repository. It configures Pages to serve the root of main and verifies the deployed HTML, JavaScript, CSS, cover and opening renders. The source ZIP is suitable for preview and contains no Git history.

## Development

- `node tests/logic.cjs` exercises the scripts with a simulated page. It checks the scene buffers, navigation, story controls, social links and motion settings with and without WebGL.
- `npm install` and `npx playwright install chromium` install development tools on a fresh checkout. The site does not need these tools to run.
- `npm test` checks a local preview with reduced motion, then phone and desktop views using a simulated HTTPS address under `/mothu/`. Playwright serves these requests from disk and checks both title fonts. Screenshots and `browser.log` are in `.previews/`. Publishing runs these checks automatically when Playwright is present. Failed assertions stop publication. An unavailable Chromium executable or blocked launch is reported and skipped.
- After changing model topology, run `blender -b -noaudio --factory-startup --python-exit-code 1 -P tools/bake.py` to recalculate the vertex lighting in `src/light.js`. Blender's ray casts are an offline step. The bake depends on the installed version of Three.js.
- `npm run build` rebuilds `objects.js` after any changes to `src/`. See `THREE-LICENSE.txt` and the licenses in `fonts/`. The fallback images in `stills/` are separate offline renders of the shaders.

## Story references

The dates of Mary’s correspondence come from [The National Archives](https://cdn.nationalarchives.gov.uk/documents/on-the-record-s8e1-treason-people.pdf). The evacuation sequence follows the [Italian marine casualty investigation](https://www.sintef.no/globalassets/project/hfc/documents/costa_concordia_-_full_investigation_report.pdf). NASA documents the [Apollo 1 ground test](https://www.nasa.gov/missions/apollo/55-years-ago-tragedy-on-the-launch-pad/) and [the subsequent changes to the spacecraft](https://www.nasa.gov/wp-content/uploads/static/history/SP-4029/Apollo_01a_Summary.htm).
