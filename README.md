# Engineer in 5

A mobile-first engineering laboratory for a curious adult. Fourteen complete lesson flows combine predictions, technical explanations, experiments, calculations, design missions and retrieval practice. React + TypeScript + Vite; no account, backend, paid API, analytics or subscription.

## Run

```sh
npm ci
npm run dev -- --host 127.0.0.1
npm test
npm run build
npx playwright install --with-deps chromium
CI=true npm run test:e2e
```

Node 22 or 24 recommended. On this development host, the tests use the Chromium binary bundled by the reputable `@sparticuz/chromium` npm package because the system Chromium installation is incomplete. CI uses Playwright's standard Chromium. Nothing from `node_modules` belongs in the deployed site.

## Use

Start from Today, or choose any of the fourteen missions in Journey. No calendar lock prevents exploring ahead. Finish a mission to retain its simulation in your laboratory; upcoming models are available as previews. Dark/light themes, animation controls, local export/import, reset confirmation and a daily goal live in Settings.

Each lesson has eight stages: mystery → predict → discover → experiment → apply → mission → remember → debrief. Predictions must be answered before the simulator is revealed. Record a sentence explaining each experiment. Numerical answers accept rounding tolerance; hints and retries give explanatory feedback. Weekly missions require two different feasible designs. The earthquake mission requires the same structure to pass three excitation frequencies. Robotics records and checks a pick-and-place waypoint path. The CPU exposes nine fetch/decode/execute steps. The rescue challenge includes a grid route, payload lifting, obstacles and energy accounting.

The app does not score the semantic quality of free-text observations. It verifies the requested parameter and a nonempty explanatory sentence; this is a reflection exercise, not automatic natural-language grading.

## Android installation and offline use

1. Open the hosted HTTPS app in Chrome on Android.
2. Open Chrome's ⋮ menu → **Add to Home screen** → **Install**.
3. Keep the first launch online long enough for the lesson bundle to cache.
4. Reopen from the home-screen icon. All core lessons and simulations work offline; external scientific references need a connection.
5. Export progress before clearing Chrome data or changing phones. There is no cloud sync.

The service worker is generated from the finished build. Hashed asset caching works both at a domain root and under `/engineer-in-5/`. Existing clients finish their current version; closing and reopening activates a waiting update. Export files are versioned separately from the service-worker cache.

## Deployment

Source repository: `fabianllinares-cmd/engineer-in-5` (created private). Public publication requires the owner's explicit visibility approval. No live public URL is claimed in this delivery.

After approval for public source and hosting:

1. Change repository visibility to Public in GitHub Settings → General → Danger Zone.
2. In Settings → Pages, select **GitHub Actions** as the source.
3. Run **Validate and deploy** under Actions. It builds, runs unit and browser tests, uploads the static output and deploys only on a public repository.
4. Wait for the deployment job to finish and open its actual `page_url`. The expected default is `https://fabianllinares-cmd.github.io/engineer-in-5/`, but verify the returned URL before treating it as live.
5. On that exact URL, verify mobile navigation, manifest delivery, registration and offline reopening. The local production test covers the same subpath layout; it does not prove a remote deployment succeeded.

For another free static host, publish only the contents of `dist/` at an HTTPS path. No server rewrite is necessary because navigation is local application state, not route paths.

## Architecture

- `schema.ts`: reusable lesson, control, question and experiment contracts.
- `content.ts`: all fourteen curated lessons, independent of screen rendering.
- `models.ts`: deterministic equations, mission checks and quality scores.
- `ranges.ts`: declared parameter ranges for import validation.
- `Simulation.tsx`: reusable controls and functional SVG diagrams; CPU and waypoint checks.
- `RescueRoute.tsx`: obstacle-aware grid field test, time and energy accounting.
- `learning.ts`: versioned storage, concept records, streaks, adaptation and active-time rules.
- `reviews.ts`: deterministic transfer problems, alternating numerical variants by successful applications.
- `App.tsx`: dashboard, lesson orchestration, curriculum, sandbox, progress and settings.
- `style.css`: theme tokens, responsive layout and reduced-motion behaviour.
- `scripts/offline.mjs`: deterministic production cache manifest.
- `tests/`: independent numerical reference values and browser-driven lesson journeys.

Progress lives under localStorage key `engineer-in-5:v1`. Imports validate the version, core fields, lesson bounds, finite values and simulation ranges before replacing the current state. Invalid files leave existing data intact. The UI reports storage failures. Browser storage itself can still be removed by the browser or device.

## Learning and scores

First correct question resolution earns 15 XP; an optional stretch earns 40; completing a standard lesson earns 100, a weekly mission 150. Answer IDs prevent replay XP farming. Review success earns 10. Incorrect guesses and passive time award no XP. Streaks count days with completed lessons using the device's local date.

Concept mastery = clamp(60 × correct/attempts + 10 × min(4, successful applications) − min(20, 3 × hints), 0, 100). This transparent heuristic estimates practice strength, not expertise. Review spacing after success follows 1, 3, 7, 14 and 30 days; a missed first attempt returns sooner. Reviews use new contexts/numbers rather than the original question verbatim. It is not a psychometrically validated adaptive engine.

Adaptive difficulty offers a harder transfer task after at least four questions with ≥80% first-attempt accuracy in under four active minutes, or after the preceding lesson was reported too easy. Standard suppresses stretch; Stretch always offers it. A previous difficult rating adds guidance. Mandatory standard requirements remain stable. This MVP does not generate arbitrary new challenges or apply an IRT model.

A normal mission score reports the fraction of numerical constraints met. Integrated missions first require every constraint, then score the passing design on synthetic cost, energy, material/bracing and stability/force margin. A passing design can have a quality score below 100. Their design notebooks retain configurations for comparison.

## Documentation

- [Lesson schema and extension guide](docs/LESSON_SCHEMA.md)
- [Scientific source register](docs/REFERENCES.md)
- [Equations, assumptions, domains and reference designs](docs/MODELS.md)
- [Testing evidence](docs/TESTING.md)
- [Depth and duration assessment](docs/DURATION.md)
- [Prioritised expansion roadmap](docs/ROADMAP.md)
- [Known limitations](docs/LIMITATIONS.md)
- [Representative screenshots](docs/screenshots/)

Standard lessons target 5–7 minutes and integrated missions 10–15, but no human duration validation has occurred. Automated tests know answers and execute much faster; their timings are not learner timings. Review the duration report before drawing conclusions about pacing.
