<div align="center">

<img src="./social-portrait-v2.jpg" alt="Tran Bao Duy — Graduation 2026" width="850">

# TBD — The Graduation Collection

*Beyond the Degree.*

**TRAN BAO DUY · SOFTWARE ENGINEERING · CLASS OF 2026**

[![Live exhibition](https://img.shields.io/badge/Live-Exhibition-D6BC88?style=for-the-badge)](https://duytb-uef.github.io/tbd-graduation/)
![HTML](https://img.shields.io/badge/HTML5-Static-151515?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-151515?style=for-the-badge)

</div>

## About

A personal digital graduation exhibition celebrating a milestone in my Software Engineering journey. The collection brings together 22 photographs through a cinematic, luxury editorial experience.

> One chapter ends. Another begins.

## Live exhibition

**[Explore the collection →](https://duytb-uef.github.io/tbd-graduation/)**

## Experience

| Feature | Description |
| --- | --- |
| Cinematic premiere | Animated monogram and curtain-opening sequence |
| Hero slideshow | Rotating cover photographs with manual navigation |
| Motion gallery | Scroll-driven horizontal photo sequence |
| Editorial gallery | Asymmetric layouts and interactive CSS perspective |
| Photo viewer | Full-screen dialog, keyboard navigation, swipe, zoom and downloads |
| Grand finale | Animated photo wall, golden particles and personal credits |
| Responsive design | Layouts adapted for desktop and mobile |
| Accessibility | Keyboard controls and reduced-motion support |
| Social preview | Dedicated landscape portrait cover and Open Graph metadata |

## Technology

Built with HTML5, CSS3 and vanilla JavaScript. Typography uses Cormorant Garamond and Manrope with local font fallbacks. Hosted on GitHub Pages without a framework or build step.

## Project structure

```text
tbd-graduation/
├── index.html              # Main exhibition
├── album.js                # Photo order and hero selection
├── images/                 # Original photographs
├── luxury.css              # Editorial styling
├── signature.css           # Signature visual identity
├── cinematic.js            # Intro, slideshow and reveal effects
├── edition.js              # Editorial sections and filmstrip
├── couture.js              # Interactive gallery and viewer enhancements
├── premiere.js             # Curtain intro and scroll-driven gallery
├── finale.js               # Closing sequence and particles
├── social-portrait-v2.jpg   # Social sharing cover
└── README.md
```

## Run locally

Clone the repository and serve it using a local HTTP server:

```bash
git clone https://github.com/duytb-uef/tbd-graduation.git
cd tbd-graduation
python -m http.server 8000
```

Open http://localhost:8000 in your browser. Python is only needed for this optional local server; the website itself has no build dependencies.

## Album maintenance

Place photographs in `images/` and update the `photos` and `hero` arrays in `album.js`. Keep paths relative to the repository root. Preserve the original image files for downloads. Update the initial hero image and social preview metadata when changing the cover.

## Deployment

GitHub Pages serves the static website from the root of the `main` branch. Changes pushed to that branch are published after a successful Pages deployment.

## Author

**Tran Bao Duy** — Software Engineering, Class of 2026.

[GitHub](https://github.com/duytb-uef)

## Photography

The photographs are personal graduation memories. Please obtain permission before reusing or redistributing them.

---

<div align="center">

*Moments made timeless.*

**TBD. / 2026**

</div>
