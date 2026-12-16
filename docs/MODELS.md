# Models, equations and limitations

SI units are used internally, with explicit conversions from rpm, mm, L/min, MPa, kN, Wh and degrees. All outputs are steady-state or nominal estimates unless stated otherwise. See `src/models.ts` for executable formulas.

## Day 1 — Small motor. Heavy load.

R = R₁R₂ · nout = nin/R · τout = τin R η · P = τnπ/30 · F = τ/r · v = nπr/30

### Parameter domain

| Parameter | Unit | Range | Default |
|---|---|---|---|
| First reduction (`ratio`) | × | 1–12 (step 1) | 3 |
| Second reduction (`stage`) | × | 1–6 (step 1) | 1 |
| Motor speed (`rpm`) | rpm | 300–3000 (step 100) | 1500 |
| Motor torque (`torque`) | N·m | 1–5 (step 0.5) | 2 |
| Efficiency per stage (`eff`) | % | 60–100 (step 1) | 90 |
| Drum radius (`radius`) | m | 0.02–0.1 (step 0.005) | 0.05 |

### Assumptions and limitations

Steady rotation; rigid teeth; constant motor torque and speed; stage efficiency independent of load. No start-up acceleration, braking, rope layering or motor torque-speed curve. Gear outline is schematic, not an involute contact analysis.

### Feasible reference design

```json
{
  "ratio": 10,
  "stage": 4,
  "rpm": 1500,
  "torque": 2,
  "eff": 90,
  "radius": 0.05
}
```
The automated model test verifies all numerical checks. The browser test additionally completes the mission evidence: multiple designs on Days 7/14, sampled waypoints on Day 9, all three earthquake frequencies on Day 11, processor execution on Day 12 and a rescue route on Day 14.

## Day 2 — The wrong voltage

I = V/R · P = VI = I²R · Rseries = 2R · Rparallel = R/2

### Parameter domain

| Parameter | Unit | Range | Default |
|---|---|---|---|
| Supply (`voltage`) | V | 2–30 (step 1) | 12 |
| Each load resistance (`r`) | Ω | 6–30 (step 1) | 12 |
| Connection (`topology`) | — | 0: Series / 1: Parallel | 0 |

### Assumptions and limitations

Ideal DC source and wires; fixed identical resistors. Brightness is only a qualitative power proxy. Device limits are exercise specifications, not a component datasheet.

### Feasible reference design

```json
{
  "voltage": 12,
  "r": 12,
  "topology": 1
}
```
The automated model test verifies all numerical checks. The browser test additionally completes the mission evidence: multiple designs on Days 7/14, sampled waypoints on Day 9, all three earthquake frequencies on Day 11, processor execution on Day 12 and a rescue route on Day 14.

## Day 3 — Why triangles hold

RA = F(L−a)/L · RB = Fa/L · Mmax = Fa(L−a)/L · Nchord ≈ M/h · σ = N/A

### Parameter domain

| Parameter | Unit | Range | Default |
|---|---|---|---|
| Point load (`load`) | kN | 5–40 (step 1) | 20 |
| Position along 6 m span (`position`) | m | 0.5–5.5 (step 0.5) | 3 |
| Truss depth (`depth`) | m | 0.5–2 (step 0.1) | 1 |
| Member area (`area`) | mm² | 400–2000 (step 100) | 1000 |
| Load path (`structure`) | — | 0: Beam proxy / 1: Triangulated truss | 0 |

### Assumptions and limitations

Statics for a simply supported 6 m span. Truss chord force M/h is an approximate envelope, not a full member solution. Mass uses effective length 18+4h m. Beam section modulus is an explicit proxy Z=A(mm²)×1000 mm³. Buckling, joints, fatigue, shear and lateral stability are not verified; no real bridge design is implied.

### Feasible reference design

```json
{
  "load": 20,
  "position": 3,
  "depth": 1.5,
  "area": 1000,
  "structure": 1
}
```
The automated model test verifies all numerical checks. The browser test additionally completes the mission evidence: multiple designs on Days 7/14, sampled waypoints on Day 9, all three earthquake frequencies on Day 11, processor execution on Day 12 and a rescue route on Day 14.

## Day 4 — Heat from the cold

COPheating = Qhot/W · COPCarnot = Th/(Th−Tc) · Kelvin = °C + 273.15

### Parameter domain

| Parameter | Unit | Range | Default |
|---|---|---|---|
| Outdoor source (`outdoor`) | °C | -15–15 (step 1) | 7 |
| Heating emitter (`indoor`) | °C | 30–65 (step 1) | 45 |
| Fraction of Carnot (`quality`) | % | 25–50 (step 1) | 40 |
| Heat delivered (`heat`) | kW | 3–10 (step 0.5) | 6 |

### Assumptions and limitations

Steady reservoirs; ideal temperature lift based on source and emitter settings, omitting heat-exchanger approach temperatures. Empirical Carnot fraction 25–50%, COP clamped 1–7. Not a refrigerant property or equipment sizing model.

### Feasible reference design

```json
{
  "outdoor": 0,
  "indoor": 35,
  "quality": 40,
  "heat": 6
}
```
The automated model test verifies all numerical checks. The browser test additionally completes the mission evidence: multiple designs on Days 7/14, sampled waypoints on Day 9, all three earthquake frequencies on Day 11, processor execution on Day 12 and a rescue route on Day 14.

## Day 5 — Small piston. Huge force.

p = F/A · A = πd²/4 · Fout = p Aout η · v = Q/Aout · A₁x₁ = A₂x₂

### Parameter domain

| Parameter | Unit | Range | Default |
|---|---|---|---|
| Input piston diameter (`small`) | mm | 10–40 (step 1) | 20 |
| Output piston diameter (`large`) | mm | 40–160 (step 5) | 80 |
| Input force (`force`) | N | 100–2000 (step 50) | 800 |
| Pump flow (`flow`) | L/min | 1–12 (step 0.5) | 3 |

### Assumptions and limitations

Incompressible fluid, equal heights, no leakage; 90% output force efficiency. Flow-driven speed assumes an independent pump capable of the selected pressure. Stroke displacement is ideal; no hose expansion or valve dynamics.

### Feasible reference design

```json
{
  "small": 20,
  "large": 100,
  "force": 800,
  "flow": 6
}
```
The automated model test verifies all numerical checks. The browser test additionally completes the mission evidence: multiple designs on Days 7/14, sampled waypoints on Day 9, all three earthquake frequencies on Day 11, processor execution on Day 12 and a rescue route on Day 14.

## Day 6 — A signal becomes a switch

Iload ≈ Vsupply/Rload · Pswitch ≈ I² Ron · AND = A ∧ B

### Parameter domain

| Parameter | Unit | Range | Default |
|---|---|---|---|
| Gate drive (`gate`) | V | 0–5 (step 0.5) | 2 |
| Load supply (`supply`) | V | 6–24 (step 1) | 12 |
| Load resistance (`load`) | Ω | 3–12 (step 1) | 6 |
| On resistance (`ron`) | Ω | 0.02–0.3 (step 0.02) | 0.2 |
| Logic gate (`logic`) | — | 0: AND / 1: OR | 0 |
| Enable A (`a`) | — | 0: 0 / 1: 1 | 1 |
| Enable B (`b`) | — | 0: 0 / 1: 1 | 0 |

### Assumptions and limitations

Binary enhancement at 4.5 V, not a device transfer curve. Logic output is demonstrated separately from the gate slider. Ideal load current neglects RON in series, acceptable only for RON ≪ Rload here. No switching, gate-charge or inductive transient model; BJT amplification is conceptual only.

### Feasible reference design

```json
{
  "gate": 5,
  "supply": 12,
  "load": 6,
  "ron": 0.04,
  "logic": 0,
  "a": 1,
  "b": 1
}
```
The automated model test verifies all numerical checks. The browser test additionally completes the mission evidence: multiple designs on Days 7/14, sampled waypoints on Day 9, all three earthquake frequencies on Day 11, processor execution on Day 12 and a rescue route on Day 14.

## Day 7 — Build a lifting machine

τmotor = Pmotor/ω · F = τmotor Rη/r + Fassist (≤ 0.75 Passist/v) · Pelec = Pmotor/ηmotor + Passist

### Parameter domain

| Parameter | Unit | Range | Default |
|---|---|---|---|
| Motor shaft rating (`motor`) | W | 200–500 (step 50) | 250 |
| Gear reduction (`ratio`) | × | 10–50 (step 2) | 10 |
| Bracing factor (`brace`) | × | 1–3 (step 0.5) | 1 |
| Hydraulic assistance (`assist`) | — | 0: None / 1: Up to 400 N / 120 W | 0 |
| Electronic interlock (`control`) | — | 0: Absent / 1: Installed | 0 |

### Assumptions and limitations

Synthetic cost and bracing proxies for optimisation, not market prices or a structural analysis. Helper force is capped at 400 N and at 90 W divided by lifting speed, so its useful mechanical power never exceeds 75% of its 120 W input. Ideal steady lift, fixed motor speed; no brakes, dynamics or real safety verification.

### Feasible reference design

```json
{
  "motor": 400,
  "ratio": 34,
  "brace": 2,
  "assist": 1,
  "control": 1
}
```
The automated model test verifies all numerical checks. The browser test additionally completes the mission evidence: multiple designs on Days 7/14, sampled waypoints on Day 9, all three earthquake frequencies on Day 11, processor execution on Day 12 and a rescue route on Day 14.

## Day 8 — The weight of flight

L = ½ρv²SCL · D = ½ρv²SCD · CD = 0.025 + CL²/(π·8·0.8)

### Parameter domain

| Parameter | Unit | Range | Default |
|---|---|---|---|
| Angle of attack (`angle`) | ° | 0–25 (step 1) | 6 |
| Airspeed (`speed`) | m/s | 20–70 (step 1) | 40 |
| Air density (`density`) | kg/m³ | 0.7–1.3 (step 0.025) | 1.225 |
| Wing area (`area`) | m² | 8–20 (step 1) | 12 |

### Assumptions and limitations

Subsonic, quasi-steady toy wing; aspect ratio 8 and span efficiency 0.8 fixed. Linear CL slope before 15°, illustrative decay after stall. No compressibility, trim, wing loading distribution or certified performance.

### Feasible reference design

```json
{
  "angle": 8,
  "speed": 45,
  "density": 1.225,
  "area": 14
}
```
The automated model test verifies all numerical checks. The browser test additionally completes the mission evidence: multiple designs on Days 7/14, sampled waypoints on Day 9, all three earthquake frequencies on Day 11, processor execution on Day 12 and a rescue route on Day 14.

## Day 9 — Where is the robot’s hand?

x = 0.8 cos θ₁ + 0.6 cos(θ₁+θ₂) · y = 0.8 sin θ₁ + 0.6 sin(θ₁+θ₂) · τ ≈ mg|x|

### Parameter domain

| Parameter | Unit | Range | Default |
|---|---|---|---|
| Shoulder angle (`shoulder`) | ° | -30–150 (step 1) | 20 |
| Relative elbow angle (`elbow`) | ° | -150–150 (step 1) | 30 |
| Payload (`payload`) | kg | 1–5 (step 0.5) | 2 |

### Assumptions and limitations

Planar two rigid links, 0.8 and 0.6 m. Static payload-only shoulder torque, massless links. Waypoint collision check samples straight joint-space segments; end-effector obstacle check only, no whole-link swept-volume analysis or dynamics.

### Feasible reference design

```json
{
  "shoulder": 0,
  "elbow": 90,
  "payload": 2
}
```
The automated model test verifies all numerical checks. The browser test additionally completes the mission evidence: multiple designs on Days 7/14, sampled waypoints on Day 9, all three earthquake frequencies on Day 11, processor execution on Day 12 and a rescue route on Day 14.

## Day 10 — Energy in a box

Vpack = Ns·3.6 · Ahpack = Np·3 · E = V·Ah · t = 0.8E/P · Icell = P/(V·Np)

### Parameter domain

| Parameter | Unit | Range | Default |
|---|---|---|---|
| Cells in series (`series`) | S | 1–8 (step 1) | 4 |
| Parallel strings (`parallel`) | P | 1–5 (step 1) | 1 |
| Device load (`load`) | W | 20–150 (step 10) | 60 |
| Energy direction (`mode`) | — | 0: Discharge / 1: Charge (illustration) | 0 |

### Assumptions and limitations

Constant nominal 3.6 V, 3 Ah, 48 g cells; equal current sharing, 80% usable energy, no BMS or enclosure mass. Charge mode reverses the schematic arrows only; no charge curve. No electrochemical, temperature, ageing or thermal-runaway simulation.

### Feasible reference design

```json
{
  "series": 6,
  "parallel": 3,
  "load": 60,
  "mode": 0
}
```
The automated model test verifies all numerical checks. The browser test additionally completes the mission evidence: multiple designs on Days 7/14, sampled waypoints on Day 9, all three earthquake frequencies on Day 11, processor execution on Day 12 and a rescue route on Day 14.

## Day 11 — When buildings resonate

ωn = √(k/m) · r = ω/ωn · Xrel = ag/[ωn²√((1−r²)²+(2ζr)²)]

### Parameter domain

| Parameter | Unit | Range | Default |
|---|---|---|---|
| Effective stiffness (`stiffness`) | MN/m | 1–10 (step 0.5) | 4 |
| Ground frequency (`frequency`) | Hz | 0.3–3 (step 0.1) | 1 |
| Damping ratio (`damping`) | % | 2–40 (step 2) | 5 |
| Base isolation (`isolation`) | — | 0: Off / 1: On (k × 0.15) | 0 |
| Ground acceleration (`accel`) | m/s² | 0.5–2 (step 0.1) | 1 |

### Assumptions and limitations

Steady-state linear single-degree-of-freedom base excitation, 100,000 kg lumped mass. Isolation reduces effective stiffness to 15%; not a real two-degree isolation system. Animation is qualitative. No real earthquake records, nonlinear yielding, multimode response or structural safety assessment.

### Feasible reference design

```json
{
  "stiffness": 2,
  "frequency": 1,
  "damping": 30,
  "isolation": 0,
  "accel": 1
}
```
The automated model test verifies all numerical checks. The browser test additionally completes the mission evidence: multiple designs on Days 7/14, sampled waypoints on Day 9, all three earthquake frequencies on Day 11, processor execution on Day 12 and a rescue route on Day 14.

## Day 12 — Inside a tiny processor

8-bit unsigned range = 0…255 · result = (LOAD + ADD) × MUL · stored result = result mod 256

### Parameter domain

| Parameter | Unit | Range | Default |
|---|---|---|---|
| LOAD immediate (`initial`) | — | 0–31 (step 1) | 7 |
| ADD immediate (`add`) | — | 0–31 (step 1) | 2 |
| MUL immediate (`multiply`) | — | 1–12 (step 1) | 2 |

### Assumptions and limitations

Toy 8-bit unsigned register machine, three instructions, three explicit phases per instruction; not a transistor-level CPU, real instruction set or timing model. MUL is a single educational instruction. Program settings determine expected result; stepping shows actual register transitions.

### Feasible reference design

```json
{
  "initial": 7,
  "add": 5,
  "multiply": 3
}
```
The automated model test verifies all numerical checks. The browser test additionally completes the mission evidence: multiple designs on Days 7/14, sampled waypoints on Day 9, all three earthquake frequencies on Day 11, processor execution on Day 12 and a rescue route on Day 14.

## Day 13 — A bank that stays online

Capacity = live servers × 200 req/s · Aseries = ∏Ai · Aparallel = 1−∏(1−Ai)

### Parameter domain

| Parameter | Unit | Range | Default |
|---|---|---|---|
| Application servers (`servers`) | — | 1–5 (step 1) | 2 |
| Failed app nodes (`failed`) | — | 0–2 (step 1) | 0 |
| Incoming traffic (`traffic`) | req/s | 100–800 (step 50) | 400 |
| Primary database (`db`) | — | 0: Failed / 1: Online | 1 |
| Replica / automatic failover (`replica`) | — | 0: Absent / 1: Present | 0 |
| Primary load balancer (`lb`) | — | 0: Failed / 1: Online | 1 |
| Redundant load balancer (`duallb`) | — | 0: Absent / 1: Present | 0 |
| Shared dependency (`shared`) | — | 0: Removed / isolated / 1: Required | 1 |
| Dependency health (`dependency`) | — | 0: Failed / 1: Online | 1 |

### Assumptions and limitations

Each app provides a fixed 200 req/s. Instant, perfect replica/LB failover; no replication lag, data loss, network partitions or consistency analysis. Latency = 40+20/(1−utilisation), capped near saturation; qualitative queueing proxy, not an M/M/1 fit. Theoretical availability assumes independent failures; fault-injected served traffic is a different metric.

### Feasible reference design

```json
{
  "servers": 4,
  "failed": 1,
  "traffic": 400,
  "db": 0,
  "replica": 1,
  "lb": 0,
  "duallb": 1,
  "shared": 0,
  "dependency": 0
}
```
The automated model test verifies all numerical checks. The browser test additionally completes the mission evidence: multiple designs on Days 7/14, sampled waypoints on Day 9, all three earthquake frequencies on Day 11, processor execution on Day 12 and a rescue route on Day 14.

## Day 14 — The autonomous rescue

Eusable = Ns Np·3.6·3·0.8 Wh · Eused = Pelec t + mgh/η · Fwheel = τRη/r

### Parameter domain

| Parameter | Unit | Range | Default |
|---|---|---|---|
| Battery series cells (`series`) | S | 3–7 (step 1) | 4 |
| Parallel strings (`parallel`) | P | 1–4 (step 1) | 1 |
| Motor mechanical rating (`motor`) | W | 50–250 (step 25) | 100 |
| Gear reduction (`ratio`) | × | 5–35 (step 1) | 10 |
| Rescue payload (`payload`) | kg | 3–8 (step 0.5) | 5 |
| Stability lever (`base`) | m | 0.1–0.4 (step 0.05) | 0.1 |
| Controller redundancy (`redundancy`) | — | 0: Single / 1: Redundant | 0 |

### Assumptions and limitations

Integrated educational proxy: motor runs at selected rating for 15 minutes, fixed 1,500 rpm, 80% gearing and 85% motor efficiency. Wheel-force proxy represents lifting capacity, not a complete arm mechanism; wheel radius 0.04 m. Stability uses fixed 40 N restoring force and payload moment 0.6 N·m/kg. No terrain, traction, localisation, dynamic arm trajectory or autonomous navigation model. Costs are synthetic.

### Feasible reference design

```json
{
  "series": 6,
  "parallel": 2,
  "motor": 100,
  "ratio": 15,
  "payload": 5,
  "base": 0.2,
  "redundancy": 1
}
```
The automated model test verifies all numerical checks. The browser test additionally completes the mission evidence: multiple designs on Days 7/14, sampled waypoints on Day 9, all three earthquake frequencies on Day 11, processor execution on Day 12 and a rescue route on Day 14.

## Independent reference values

| Model | Reference |
|---|---|
| Gears | 2 N·m × (4×3) × 0.9² = 19.44 N·m; output 125 rpm from 1,500 rpm |
| Electrical | Two 12 Ω loads at 12 V: series 6 W total, parallel 24 W |
| Bridge | 20 kN at 1.5 m on 6 m: left 15 kN, right 5 kN, peak 22.5 kN·m |
| Heat pump | 0/40°C reservoirs: Carnot heating COP = 313.15/40 = 7.82875 |
| Hydraulics | 20/80 mm diameter ratio: area ×16; 1,000 N input → 14,400 N at 90%; 200 mm stroke → 12.5 mm ideal |
| MOSFET | 2 A through 0.05 Ω dissipates 0.2 W |
| Aerodynamics | Doubling speed quadruples lift at fixed density/area/angle |
| Robotics | Shoulder 0°, elbow 90°: hand (0.8,0.6) m, 2 kg payload shoulder moment 15.696 N·m |
| Battery | 6S2P, 3.6 V / 3 Ah cells: 129.6 Wh nominal, 103.68 Wh usable |
| Earthquake | m=100,000 kg, k=4 MN/m: fn≈1.0066 Hz; at resonance ζ=0.05 and ag=1, relative amplitude 0.25 m |
| CPU | (31+31)×12 = 744; 8-bit stored result 232 |
| Systems | Four app nodes + replica + redundant LB + isolated dependency costs €520/month in the authored model |

## Dimensional checks

Torque × angular speed → N·m/s = W. Pressure × volumetric flow → Pa·m³/s = W. Force/area → Pa. Force × speed → W. Voltage × charge capacity → Wh when capacity is Ah. Stiffness/mass → 1/s². Lift dynamic pressure × area → N. Independent availability products are dimensionless.

The weekly helper force is limited by both 400 N and 90 W/v so it never supplies more mechanical energy than its 120 W input at 75% efficiency. This bound is unit-tested across gear ratios.

Gear rotation is slowed uniformly for inspection; relative speeds and pitch radii track tooth ratios. Tooth outline is schematic. CPU preview metrics are the program result; the live CPU register updates only on Execute.

