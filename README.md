<div align="center">

![Robot](./readme-assets/title-robot-city.png)

# Robot City

![Website](https://img.shields.io/website?style=for-the-badge&url=https%3A%2F%2Falejandrovela-dev.github.io%2Frobot-city%2F)
![W3C Validation](https://img.shields.io/w3c-validation/default?style=for-the-badge&targetUrl=https%3A%2F%2Falejandrovela-dev.github.io%2Frobot-city)
![GitHub](https://img.shields.io/github/license/alejandrovela-dev/robot-city?style=for-the-badge)

A browser hidden-object game built with _React_, _Vite_ & _Firebase_

**[Robot City (Live Preview)](https://alejandrovela-dev.github.io/robot-city/)**

![Robot City](./readme-assets/description-robot-city.webp)

Art by [Egor Klyuchnyk](https://chekavo.artstation.com/)

**[Technologies](#technologies) • [Features](#features) • [How validation works](#how-validation-works) • [Running locally](#running-locally) • [Design](#design) • [Credits](#credits) • [Contact](#contact)**

</div>

## Technologies

- [React](https://reactjs.org/) - JavaScript library for building user interfaces.
- [Vite](https://vite.dev/) - Development server and production bundler.
- [Firebase / Cloud Firestore](https://firebase.google.com/) - Free-tier backend for robot coordinates and the global leaderboard.
- [bad-words](https://www.npmjs.com/package/bad-words) - JavaScript profanity filter.
- [Figma](https://www.figma.com/) - UI design and prototyping.

## Features

### 🔎 Robot location checking

Robot coordinates are stored in Cloud Firestore and fetched each time the player picks a robot for a spot on the illustration. The hitbox comparison itself happens in the browser using relative coordinates, so it works across screen sizes and scrolling positions.

![Location checking](./readme-assets/feature-server-side-checks.webp)

### 📈 Global leaderboard

_Robot City_ listens to the best 5 scores in real time from _Cloud Firestore_. When a player finishes, the game checks whether the result qualifies as a top score and asks if it may be recorded.

![Leaderboard](./readme-assets/feature-leaderboard.webp)

### ❗ Profanity filter for player names

Player names are checked in the browser with [bad-words](https://www.npmjs.com/package/bad-words) before a game starts, and names already shown on the leaderboard cannot be reused. Because a top score can stay on the leaderboard for a long time, a server-side dictionary would be ideal for a competitive game; for this small free project the filter is a light UX guard only.

![Profanity Filter](./readme-assets/feature-profanity-filter.webp)

### 📱 Responsive design

Flexbox/grid layout and media queries keep the app usable on small devices and landscape orientations. Robot locations use relative coordinates and the artwork keeps its original high-quality 1920px WebP (with a 1280px variant selected via `srcset` on narrower screens) so the characters stay easy to identify.

![Responsive Design](./readme-assets/feature-responsive.webp)

## How validation works

Robot City is designed to stay on Firebase's free Spark plan, so it is intentionally a **casual game without a trusted server**:

- **Firestore Security Rules** ([`firestore.rules`](./firestore.rules)) make `robots` read-only for clients and make `scores` append-only. A score can only be created with a non-empty `playerName` (≤ 24 characters) and a numeric `playerTime` between 0 and 24 hours; clients can never edit or delete existing scores.
- The leaderboard only queries the five fastest scores, so old entries do not need to be deleted and clients no longer delete documents.
- **Hitbox checks, top-score comparisons, duplicate-name checks and the profanity filter run in the browser.** A determined player could inspect the network requests to find robot coordinates or write directly to the Firestore REST API within the allowed schema, so scores are validated for *shape*, not for *honest play*. Preventing that would require Cloud Functions (Blaze plan) and server-side timing, which this project deliberately avoids to remain free and simple.

To apply the rules, either paste `firestore.rules` into the Firestore Rules tab in the Firebase console or run:

```bash
npx firebase deploy --only firestore:rules --project <your-firebase-project-id>
```

The Firestore database needs two collections:

- `robots`: one document per robot id with `relX`, `relY`, `marginX` and `marginY` number fields.
- `scores`: created automatically when a top score is submitted.

## Running locally

```bash
npm install
cp .env.example .env   # then fill in your Firebase web app values
npm run dev            # start Vite dev server
npm test               # run unit tests (Vitest)
npm run build          # production build in dist/
npm run preview        # preview the production build
npm run deploy         # predeploy builds, then publishes dist/ to gh-pages
```

> Note: the original Create React App setup was replaced with Vite to keep dependencies small and the toolchain current. Environment variables still use the `REACT_APP_*` prefix; see `vite.config.js`.

## Design

### 🎨 UI Prototype designed on Figma

Based on my experience, prototyping allows a more straightforward implementation. Even though the final status may differ from the original design in personal projects, it is definitely worth it in terms of time optimization. I don't consider myself a designer, but creating challenging interfaces is a great way to ~~hate yourself~~ polish your CSS skills.

  <img src="./readme-assets/design-figma-prototype.png" width="400" alt="Figma prototype">

## Credits

Robot City was designed by illustrator and concept artist [Egor Klyuchnyk](https://chekavo.artstation.com/).

This project is an assignment from [TheOdinProject](https://www.theodinproject.com).

## Contact

Created by [@AlejandroVela](alejandroveladev@gmail.com) - feel free to contact me!
