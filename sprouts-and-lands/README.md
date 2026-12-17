# Sprouts and Lands — Official Promotional Website

Promotional website for **Sprouts and Lands**, a cozy, whimsical pixel-art adventure by Mosslight Studio (fictional game, built for the website development challenge).

## 🌐 Live website

**https://renisha18.github.io/sprouts-and-lands/**

## ✨ Features

- **Hero**: official logo, tagline, intro, rotating promo artwork, calls to action and a walking pixel-character parade
- **About the Game**: world, premise and the core gameplay loop
- **Character Showcase** (interactive): pick any of the 5 companions (Lily, Bob, Bat, Honey, Twinkle), switch between front / side / walk poses, hover to wave, click to make them hop and talk, or press **Go for a walk** to play an animated walk cycle
- **Game Features**: all four key features with artwork and hover animations
- **Environments**: all 4 environments in an interactive viewer with crossfade transitions, thumbnails and auto-play
- **Gameplay Gallery**: 4 screenshots with a lightbox (prev/next, dots, keyboard arrows, Esc, swipe on mobile)
- **Release Information**: 24 February 2027, 3:30 PM IST, Steam & Epic Games Store, Free, plus a live countdown
- **Pre-booking System**:
  - Full name, email, platform (Steam / Epic Games Store) and confirmation checkbox
  - Validates all required fields and email format
  - Generates a unique booking ID (`SAL-XXXX-XXXX`)
  - Saves bookings in `localStorage` so they persist after the browser is closed
  - Shows a confirmation screen with the booking ID
  - **Find my booking** tab retrieves booking details by ID
- **Footer**: branding, navigation, game info, social placeholders and copyright
- Fully responsive (desktop and mobile), mobile hamburger menu, reduced-motion support

## 🛠 Tech stack

- HTML5
- CSS3 (custom properties, grid, flexbox, keyframe animations)
- Vanilla JavaScript (ES6+)
- Browser `localStorage` for pre-booking records
- Hosted on GitHub Pages

Frontend only, with no backend, server or database and no build step.

## 🚀 Run locally

```bash
git clone https://github.com/renisha18/sprouts-and-lands.git
cd sprouts-and-lands
```

Then either:

- open `index.html` directly in Google Chrome, **or**
- serve the folder locally (recommended):

```bash
# Python
python3 -m http.server 8000
# or Node
npx serve .
```

and visit `http://localhost:8000`.

## 📁 Project structure

```
sprouts-and-lands/
├── index.html        # all page sections
├── style.css         # styles, animations, responsive rules
├── script.js         # interactions, gallery, countdown, pre-booking
├── README.md
└── assets/
    ├── img/          # logo, promo art, environments, gameplay (optimised WebP)
    ├── chars/        # character sprites split into front / side / walk poses
    └── fonts/        # Minecraft (titles) and DM Serif Text (body) from the asset pack
```

## 📝 Notes

- Pre-booking is simulated: no emails, payments or external services. The game is free.
- Bookings are stored in the browser, so a booking ID can only be retrieved in the same browser and on the same device where it was made.
- All artwork, fonts and colours come from the official challenge asset pack.
