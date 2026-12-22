# Jose Falconi-Cavallini, portfolio

Live at https://jfalconi-cavallini.github.io/Portfolio_Website/

A walk through my story, jobs and projects, told by a cartoon of me. Plain HTML, CSS and JavaScript, with no framework, hosted on GitHub Pages.

## Editing

- `build.py` holds the words: story stops, projects, dates and links.
- `template.html` holds the page layout and styles.
- `js/walk.js` draws the character and the scenes. `js/main.js` runs scrolling, the menu, the portfolio and the contact form.
- `index.html` is generated, so don't edit it by hand.

After a change, rebuild and preview:

```bash
python3 build.py
python3 -m http.server
```

Then open http://localhost:8000. When you change a script, raise the `?v=` number in `template.html` so visitors get the new file.
