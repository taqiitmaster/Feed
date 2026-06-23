# FEED — Foundation for Engineering Education Development

The official website for FEED, a non-profit foundation run by alumni of UET Lahore.
Built with **React + Vite**.

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Project structure

```
index.html                 Vite entry (fonts + favicon)
public/feed-logo.png        Favicon
src/
  main.jsx                  App bootstrap
  App.jsx                   All page sections
  index.css                 Full stylesheet (logo-matched theme)
  data.js                   Content: members, services, docs, FAQs, timeline
  useScrollEffects.js       Scroll-reveal animation hook
  components/
    Header.jsx              Sticky nav + mobile menu
    Footer.jsx
    Icon.jsx                Inline stroke icons
  assets/                   Logo + committee photos
```

## Editing content

- **Committee members / photos** — edit `src/data.js` (`members`). Add a photo to
  `src/assets/`, import it, and set `photo:` on the member (or use `initials:`).
- **Document links** — edit the `docGroups` array in `src/data.js`. Each `view`
  is a Google Drive `/preview` link; the files must be shared as
  "Anyone with the link" to open.
- **Bank / IBAN** — the `IBAN` constant in `src/data.js`.
- **Contact email / phone** — currently placeholders in `src/App.jsx`
  (the Contact section). The contact form is a demo; wire it to your email
  service or a form handler (e.g. Formspree) to receive messages.
- **Theme colours** — CSS variables at the top of `src/index.css`
  (`--navy`, `--gold`, `--teal`, etc.), sampled from the FEED logo.
