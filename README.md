# Ventana

A demo landing page for a studio that doesn't exist. I use it to show layout,
responsive behaviour and the kind of code I write.

Live: https://YOUR_USERNAME.github.io/ventana/

## What's here

Three files and no build step:

- `index.html`
- `styles.css` (hand-written, no preprocessor)
- `script.js` (mobile nav and the contact form)

No frameworks, no CDN, no web fonts, no analytics. Typography is Georgia plus
whatever sans the system provides.

## Running it

Open `index.html` in a browser. If you'd rather have a real server,
`python3 -m http.server` from this folder works.

## The contact form

It isn't connected to anything. `script.js` has the fetch call commented out.
Drop in a Formspree ID or a Worker URL, then remove the "not wired up" line
from `index.html`.

## Deploying

Push to a public repo, then Settings → Pages → Deploy from a branch →
`main` / `root`.

## To do

- [ ] Real endpoint for the form
- [ ] Dark mode
- [ ] Check the hero card on Safari
