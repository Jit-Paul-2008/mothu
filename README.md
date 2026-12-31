# Mothu.
Open index.html to preview. Run bash publish.sh from this folder for initial publication to a new or empty public mothu repository on your active GitHub account.

## Monthly updates
On GitHub upload your new landscape WebP image to the repository root. Edit content.js with the pencil icon. Duplicate the first film row including its trailing comma, then replace its fields. Use a full HTTPS YouTube URL for video or leave it empty. Add only public social links. Commit to main. GitHub Pages publishes changes automatically. If returning to local edits after browser edits, sync main first.

## Film details
Use model values crown, helm or capsule in content.js. Omit model for a still image. The interactive objects are illustrative and the backgrounds are AI-generated concept art. The viewer falls back to the artwork without WebGL. The sound button enables synthesized ambience.

The browser bundle objects.js is included. To change the viewer, install three@0.187.0 and esbuild locally and run npx esbuild src/objects.js --bundle --minify --outfile=objects.js. No build is needed for monthly film edits.
