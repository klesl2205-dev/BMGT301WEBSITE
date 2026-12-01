# Kyle Leslie portfolio

An original four-page static portfolio inspired by Aver. The website opens at `index.html`. The About, Beyond Finance, and Contact pages each have their own HTML file. Navigation, photographs, and styles use relative paths.

## Local preview

Open `index.html` in a browser with the entire site folder intact. For an HTTP preview, open Terminal in the site folder and run this command.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/) in your browser. Press Control+C in Terminal to stop the server.

## Editing

Edit the page HTML directly. Shared typography, layouts, and breakpoints live in `assets/style.css`. `assets/site.js` handles the phone menu, About photo stack, and footer animation control. Contact offers email, phone, and LinkedIn links. Update repeated header and footer links on all four pages when changing navigation.

Photos are optimized WebP copies. Outfit is included with its SIL Open Font License in `assets/fonts/`. Melodrama uses the foundry’s web font service when available. Offline, the display type falls back to a local serif. [Melodrama at Fontshare](https://www.fontshare.com/fonts/melodrama) · [Outfit at Google Fonts](https://fonts.google.com/specimen/Outfit)
