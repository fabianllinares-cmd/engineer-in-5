# Outstanding limitations

This is a functional, playable first implementation, with explicit simplifications. It does not meet every aspirational detail of the brief at full fidelity.

- No human duration or educational-outcome study has taken place. Five-to-seven-minute and ten-to-fifteen-minute labels are estimates. A fast learner with prior knowledge may finish sooner. Optional stretch tasks add work but do not prove pacing.
- Engineering models are educational approximations. The bridge is a statics/chord-stress proxy, not a complete truss analysis. The integrated robot is not a coupled multibody vehicle, arm and terrain simulation.
- Diagrams are functional SVG schematics. Gear teeth are schematic profiles; pitch radii and rotation rates track ratios, but involute contact mechanics are not modelled. Building sway illustrates a computed response, not a time-history integration. Refrigerant and battery arrows show direction without resolving thermodynamic state or electrochemistry.
- Electronics is a binary MOSFET and logic lab. BJT behaviour is explained but there is no quantitative analogue amplification simulator.
- Battery charge mode reverses the schematic flow. There is no time-evolving state-of-charge or charging-current model.
- CPU programs contain three editable instructions (LOAD, ADD, MUL) with visible phases and an 8-bit register. There is no free instruction editor, conditional branch, editable binary gate builder or full RAM bus.
- The robot arm checks sampled end-effector paths, not whole-link collisions or dynamic torque. The rescue mission has manual deterministic grid controls and energy accounting; it does not implement autonomous localisation/perception/planning.
- Bridge and earthquake material figures, integrated-machine budgets, operating limits and bank costs are exercise specifications, not certified real equipment or current vendor prices.
- Bank availability is an independence calculation alongside an injected-fault service metric. Automatic failover is idealised; no real queueing distribution, transactions, consistency, lag or data-loss model is implemented.
- Several controls are sliders; topology switches, fault injection, a stepped CPU, waypoint recording and a grid route provide variation. Drag-and-drop circuit composition is not implemented.
- Text observations are recorded but are not semantically graded. Spaced review uses a finite curated bank; after enough repetitions, a variant will recur. Adaptive difficulty is a transparent rule-based heuristic with a single stretch task per lesson, not unlimited generated content.
- The discipline map is a compact grid with progress bars, not a graph with prerequisite edges. No mastery is awarded to untaught materials science.
- Device-local storage has no cloud backup. Export/import is implemented. Clearing browser data removes progress. The schema validates core data and parameter bounds, but has not been fuzz-tested against every hostile JSON shape.
- Browser tests emulate touch and Android-sized screens. A real Android installation prompt, device-specific battery saver behaviour, TalkBack and physical touch hardware have not been tested.
- Public hosting remains pending explicit approval for public source visibility. A local production subpath/offline test is not a public deployment verification.

Recommended first improvements: human pacing tests, independent engineering review, richer diagnosis/optimisation problems, and physical Android testing before expanding to 100 days. See the prioritised roadmap.
