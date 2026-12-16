# Lesson schema and extension guide

`src/schema.ts` is authoritative. A lesson supplies stable day and question IDs, title, discipline, mystery, 4–5 connected concepts, equations, defaults, typed controls, ≥3 distinct experiments, predictions, calculation problems, retrieval checks, a mission, three applications, assumptions, sources, a tested feasible solution and a stretch problem.

```ts
interface Lesson {
  day: number;
  title: string;
  discipline: string;
  icon: string;
  mystery: string;
  concepts: { name: string; text: string }[];
  equation: string;
  defaults: Record<string, number>;
  controls: Control[];
  experiments: Experiment[];
  questions: Question[];
  mission: string;
  applications: string[];
  assumptions: string;
  solution: Record<string, number>;
  advanced: Question;
  source: string[];
}
```

`Question`: stable ID, shared concept key, prompt, numeric answer, unit, optional choices, progressive hint, explanatory feedback, optional tolerance. Choices encode zero-based numeric indices. Question positions 0–1 are predictions, 2–3 are application problems, and 4 onward are retrieval/transfer. Keep at least three retrieval items. The same concept key joins evidence across disciplines.

`Experiment`: title, task, parameter key/target and a reference explanation. The user must set the requested parameter and write an observation before recording. This is intentionally a concise benchmark rather than arbitrary interactions counted as learning. Different targets should explore different engineering relationships.

`Control`: key, label, unit, min/max/step and optional ordered segmented-control labels. The model operates on numerical values. Continuous ranges use touch sliders; topology and failure controls use buttons; richer stateful interactions belong in their own components.

`Result`: metrics with values/units, named requirement checks, pass flag, quality score and named intermediate values. The pure mathematical function must not access the DOM, React state or localStorage.

## Add Day 15

1. Write explicit learning outcomes and one central engineering question. Choose the simplest model that preserves the relationships being taught.
2. Check references, units, bounds and limitations. Add the source to the register.
3. Add a content entry with stable concept keys. Do not copy obvious questions solely to reach a count.
4. Add a pure model function and dispatch entry. For a larger curriculum, replace the switch with a typed model registry; keep a common result contract.
5. Add a diagram and any specialised interaction component. Rendering must consume model outputs, not invent hidden numerical values.
6. Add parameter ranges for validation. Verify slider steps can express the required mission designs.
7. Write a feasible reference configuration and at least one meaningfully different feasible alternative. Check conservation laws at boundaries.
8. Add transfer variants for each newly assessed concept in `reviews.ts`.
9. Extend the curriculum total and roadmap bounds beyond 14 in the navigation. Persistence currently accepts lesson IDs through 100. Do not award disciplines with no taught content.
10. Run model reference tests, invalid-input tests, full browser completion, mobile overflow, keyboard accessibility and production offline tests. Update the duration assessment with actual human observations when available.

Future schema evolution should make stage definitions data-driven instead of relying on the current positions in `questions`. Preserve IDs or migrate old records explicitly. Never silently clear progress to fix a migration.
