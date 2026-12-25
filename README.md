# WadeeOS — Personal Portfolio Website

Source code for my personal portfolio website, designed as a retro-Linux desktop environment (**WadeeOS**) inside a subtle CRT viewport over a pixelated sky wallpaper. Built with zero frameworks or build steps for instant loading across desktop and mobile.

**Live Site:** [wadeemu.me](https://wadeemu.me)

## Features

- **Desktop Window Manager (`windows.js`, `drag.js`):** Draggable, stackable application windows for **Projects**, **Career**, **Homelab**, **Terminal**, **CamRPS**, and **Resume.pdf**, plus a responsive icon-grid layout on mobile screens.
- **Interactive Shell (`terminal.js`):** Working command-line interface supporting commands like `help`, `whoami`, `ls projects`, `cat resume`, and opening desktop apps directly from the prompt.
- **Filterable Project Deck (`projects.js`):** Interactive flip cards showcasing my systems, AI/web, and game development work with category filtering (`All`, `Systems`, `AI & Web`, `Games`).
- **Opt-In CamRPS Embed (`camrps.js`):** Launches my browser-based TensorFlow.js webcam game inside an OS window while keeping the camera strictly off until the user clicks **Start Camera**.
- **Accessible Reader View (`reader.js`):** One-click toggle in the taskbar that flattens the desktop environment into a standard, single-column scrollable page.
- **Fluid Viewport Scaling (`os.css`):** Responsive `rem`/`em` sizing paired with a custom SVG curved CRT bezel and scanline overlay.

## Project Structure

```text
├── assets/
│   ├── certs/          # Data analytics & technical certification badges
│   ├── wallpaper/      # Pixel-art sky & cloud background
│   ├── Wadee_Resume.pdf
│   └── resume.png
├── css/
│   ├── reset.css       # Cross-browser base reset
│   └── os.css          # WadeeOS layout, CRT framing, window styles & fluid scaling
├── js/
│   ├── camrps.js       # Opt-in webcam game loader
│   ├── clock.js        # Live taskbar clock
│   ├── drag.js         # Pointer-based window dragging
│   ├── projects.js     # Category filters & 3D card flip logic
│   ├── reader.js       # Desktop OS / Reader View mode toggle
│   ├── terminal.js     # Interactive CLI commands & history
│   ├── viewer.js       # Lightbox image viewer for certificate badges
│   └── windows.js      # Window state & z-index stacking
├── CNAME               # Custom domain configuration (wadeemu.me)
└── index.html          # Main semantic markup & window templates
```

## Tech Stack

- **Frontend:** HTML5, CSS3 (Grid/Flexbox, 3D transforms, SVG CRT overlay), Vanilla JavaScript (ES6+)
- **Icons:** Font Awesome 6
- **Hosting:** GitHub Pages with custom domain (`wadeemu.me`)
