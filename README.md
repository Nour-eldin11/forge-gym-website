# FORGE Gym Website

A responsive one-page gym website built with Tailwind CSS, custom CSS, and vanilla JavaScript.

## Files

```text
index.html              Page content (GitHub Pages entry point)
css/tailwind.css        Compiled Tailwind CSS, committed for static hosting
css/tailwind.input.css  Tailwind source directives
css/styles.css          Custom effects and animations
js/script.js            Menu, timetable, FAQ, pricing, and form interactions
tailwind.config.js      Theme colors, fonts, and source scanning
package.json            Optional local build command
```

Open `index.html` directly or visit the GitHub Pages URL. The HTML links CSS and JS with relative `./` paths, so the site works under a project URL such as `/forge-gym-website/`. Tailwind CSS is compiled and checked into the repository: visitors do **not** need npm or the Tailwind CDN. Google Fonts and Unsplash images still require an internet connection; local fonts and dark backgrounds remain as fallbacks.

## Edit and rebuild

- Change page text, pricing, and sections in `index.html`.
- Change the timetable and interactions in `js/script.js`.
- Change theme colors or fonts in `tailwind.config.js`.
- Change custom effects in `css/styles.css`.

If you edit Tailwind classes or its configuration, run `npm install` and `npm run build:css`, then commit the updated `css/tailwind.css`.

The trial form is a **demo**: it does not send enquiries. Connect its submit handler in `js/script.js` to your own backend or form service before using it for real bookings. Coach profiles and prices are illustrative.
