# Testing report

Date: 16 December 2026. Development environment: Node 24, Linux, Playwright with bundled headless Chromium. Tests run against real React rendering at touch-enabled mobile dimensions and a separately served production build.

| Check | Result |
|---|---|
| TypeScript and Vite production build | Passed |
| Unit tests | 65 passed |
| End-to-end tests | 21 passed |
| Full lesson paths | All 14 passed through UI, including calculations, experiments and design evidence |
| Mission feasibility | All 14 reference designs satisfy numerical checks |
| Independent model reference values | Gears, circuits, supports, COP, hydraulics, switch losses, lift, robotics, batteries, dynamics, CPU and bank tested |
| Parameter boundaries | Finite outputs at minimum and maximum control settings across all 14 models |
| Defensive input checks | Nonfinite inputs, zero physical denominators, unsupported model and invalid imported parameters tested |
| Learning logic | First attempt vs retry, hint/mastery accounting, review intervals, adaptation and local-date streaks tested |
| Active time | Unit checks exclude background/inactivity and clamp long event gaps |
| Persistence | Each lesson refresh retains completion; theme refresh and exported/imported state exercised |
| Export/import | Valid round trip and invalid version rejection passed |
| Offline PWA | Production subpath /engineer-in-5/ cached and reopened with browser networking offline |
| Offline interaction | Systems laboratory selected and used from cached app |
| Manifest | 192/512 PNG icons and standalone manifest present; parsed in production test |
| Mobile layout | No horizontal overflow at 360, 393 and 412 CSS-pixel widths on home; each complete journey also checks mobile overflow |
| Touch | Browser contexts emulate touch and mobile; all lesson control interactions exercised |
| Reduced motion | OS preference disables gear animation |
| Accessibility | axe WCAG A/AA audit on home and assessment screens found zero violations |
| Screenshots | Android home, lesson, banking lab and desktop captured from rendered app and visually inspected |
| Primary mobile action | Start button appears above the bottom navigation in the tested 393×851 viewport |
| Review journey | Fresh transfer calculation records evidence and clears due review |
| Remote deployment | Not performed; explicit public-source approval pending |
| Real Android installation / TalkBack | Not tested on physical hardware |
| Human completion durations | Not measured |

## Reproduction

```sh
npm ci
npm test
npm run build
npx playwright install --with-deps chromium
CI=true npm run test:e2e
```

`tests/unit/models.test.ts` contains independent expected values rather than snapshotting the implementation. `tests/e2e/lessons.spec.ts` uses the real UI for all stages; exact known solutions drive the test, not invented user state. One review fixture intentionally seeds a due concept. `tests/e2e/offline.spec.ts` serves `dist` from a subpath, waits for service-worker control, turns networking off, reloads and explores a model.

Raw full-run evidence is saved in `e2e-results.json`. Per-lesson automated timings are extracted in the duration assessment. This report does not imply every accessibility screen, every malicious import, every OS/browser or every physical failure scenario has been exhaustively tested.

## Issues corrected during QA

A multi-frequency earthquake design failed its lowest-frequency scenario; the reference design was changed and checked at all three frequencies. A weekly hydraulic helper could exceed its supply-power budget at high lift speeds; the force is now power-limited and conservation is unit-tested. Invalid label nesting changed segmented button names; controls now use explicit groups and pressed states. The mobile CTA was below the first viewport; content now precedes the illustration. Browser-runner setup was corrected for the host’s missing system Chromium and multiprocess context handling.

