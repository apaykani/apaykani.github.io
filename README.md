# Paykani Research Group website

The project uses a custom Jekyll layout within the supplied al-folio setup. It targets the root of apaykani.github.io, with no subdirectory prefix. The homepage, navigation and styles use the original P logo and locally hosted Source fonts.

## Editing

- Change the homepage in `_pages/about.md` and shared navigation and footer in `_layouts/group.html`.
- Edit `_pages/team.md`, `_pages/research.md`, `_pages/funding.md` and `_pages/join.md` for people, research, projects and vacancies. The previous /funding/ link redirects to /projects/.
- Add dated news in `_data/news.yml` in descending order. Five entries appear on the homepage. Upcoming events are separate in `_pages/news.md`.
- Edit `_bibliography/papers.bib` for the bibliography. Jekyll Scholar renders the list using `_layouts/group_entry.html`. Keep the existing citation keys for links from research pages.
- Edit `_data/highlights.yml` for the six illustrated features. Run the export below after changing highlights or the underlying citations. Commit the regenerated `_includes/cards.html` and `_pages/highlight-*.md` files. Remove any obsolete highlight files when retiring a feature.
- Styles and interactions are in `assets/css/group.css` and `assets/js/group.js`. The homepage uses a canvas animation in `assets/js/plume.js` and a motion-free fallback in `assets/img/flame-field.webp`. The homepage uses `assets/img/reactive-flow-modelling.svg` and `assets/img/motor-cooling.svg`. The Research page uses the matching `-labelled.svg` files. To regenerate all four drawings, edit `_tools/draw.mjs` and run `node _tools/draw.mjs` here. The drawings illustrate the concepts and contain no research data.

## Static preview

From the repository root, run these commands with Python 3.10 or later.

```sh
python -m pip install PyYAML lxml
python _tools/export.py
python _tools/check.py
python -m http.server 8000 --directory _preview
```

Visit http://localhost:8000/ in your browser. The preview script handles the current pages, article and conference entries with one field per line, named journal strings and the Markdown used in the news file. If you add other Liquid tags or BibTeX constructs, update the preview script too. The checks cover this snapshot of 14 papers and 6 highlights. Change the expected totals in the checker when adding content.

## GitHub Pages

Use a working branch. Include the hidden .github folder. Compare changes with the latest repository before merging so that newer edits are preserved. The provided GitHub Actions workflow builds pull requests and deploys the main or master branch to gh-pages. For a local Jekyll test, install Ruby 3.3, Bundler, ImageMagick and Node.js, then run the following from the project root.

```sh
npm ci
bundle install
bundle exec jekyll serve
```

Check the site at http://localhost:4000/. Confirm the publication list, paper links, dark mode and navigation after the theme build. The independent static export was tested, but the Ruby theme build remains unverified.
