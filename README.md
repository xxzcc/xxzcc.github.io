# Chenchen Zhang

Static source for [xxzcc.github.io](https://xxzcc.github.io/). Serve the repository root with GitHub Pages. There is no build step.

## Preview

Open `index.html` directly, or run `python3 -m http.server 8000 --bind 127.0.0.1` and visit [localhost](http://127.0.0.1:8000/).

## Maintain the page

- Edit research highlights, papers, model releases, news and experience in `index.html`. Keep existing paper and model IDs stable for shared links.
- Add each paper to the Publications list as a native `details` element with ID `paper-<slug>`. Use space-separated filter names in `data-cat`. The `primary` filter includes sole, first and co-first authorship.
- For a featured paper, add a short article in Selected research with `data-key="<slug>"` and link to `#paper-<slug>`. The script derives the Other papers list from those keys. Update static counts and the date alongside any revised citation figures.
- Define each diagram once as `fig-<slug>` at the end of `index.html`. Reuse it in both lists with SVG `use`. The shared view box is `0 0 200 116`. The jade, clay and blue palettes adapt to dark mode.
- Adjust layout and theme in `assets/css/main.css`. Navigation, filtering, theme preference and the interactive trace live in `assets/js/main.js`. Newsreader is provided locally under the [SIL Open Font License](assets/fonts/OFL.txt).
- Update `sitemap.xml` after significant content changes.

Before publishing, check a narrow mobile viewport, dark mode and direct links such as [the orchestration example](https://xxzcc.github.io/#paper-orchestration-traces). Check that selecting Code and then opening a survey from Selected research reveals the paper.
