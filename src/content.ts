import type {Lesson} from './schema';
export const lessons:Lesson[] = [
  {
    "day": 1,
    "title": "Small motor. Heavy load.",
    "discipline": "Mechanical",
    "icon": "⚙",
    "mystery": "A 314 W motor can lift a person. Why can it not lift them at any speed you choose?",
    "concepts": [
      {
        "name": "Torque is a turning effect",
        "text": "A force acting at a radius produces torque: τ = F r. A smaller winding drum needs less torque for the same lifting force, but takes more turns to lift the load."
      },
      {
        "name": "Teeth trade speed for torque",
        "text": "Define reduction R = driven teeth / driver teeth. A 20-tooth driver and 60-tooth driven gear give R = 3. Their tooth speeds match; their rotational speeds do not."
      },
      {
        "name": "Power sets the ceiling",
        "text": "P = τω. Multiplying torque while dividing speed preserves ideal power. RPM must be converted to radians per second before multiplying by N·m."
      },
      {
        "name": "Compound stages multiply",
        "text": "Two 3:1 stages give 9:1, not 6:1. The driven gear and next driver share a shaft. Each stage adds its own loss: 90% × 90% = 81% overall."
      },
      {
        "name": "Design a feasible window",
        "text": "A high reduction can satisfy lifting force but fail minimum speed. Solve both inequalities, then choose a drum and ratio inside their overlap."
      }
    ],
    "equation": "R = R₁R₂ · nout = nin/R · τout = τin R η · P = τnπ/30 · F = τ/r · v = nπr/30",
    "defaults": {
      "ratio": 3,
      "stage": 1,
      "rpm": 1500,
      "torque": 2,
      "eff": 90,
      "radius": 0.05
    },
    "controls": [
      {
        "key": "ratio",
        "label": "First reduction",
        "unit": "×",
        "min": 1,
        "max": 12,
        "step": 1
      },
      {
        "key": "stage",
        "label": "Second reduction",
        "unit": "×",
        "min": 1,
        "max": 6,
        "step": 1
      },
      {
        "key": "rpm",
        "label": "Motor speed",
        "unit": "rpm",
        "min": 300,
        "max": 3000,
        "step": 100
      },
      {
        "key": "torque",
        "label": "Motor torque",
        "unit": "N·m",
        "min": 1,
        "max": 5,
        "step": 0.5
      },
      {
        "key": "eff",
        "label": "Efficiency per stage",
        "unit": "%",
        "min": 60,
        "max": 100,
        "step": 1
      },
      {
        "key": "radius",
        "label": "Drum radius",
        "unit": "m",
        "min": 0.02,
        "max": 0.1,
        "step": 0.005
      }
    ],
    "experiments": [
      {
        "title": "Trade turns for force",
        "task": "Set the first reduction to 6. Compare torque and rpm against the 3:1 baseline.",
        "key": "ratio",
        "target": 6,
        "explain": "At fixed input, doubling reduction doubles torque and halves rpm. Power remains unchanged if efficiency stays fixed."
      },
      {
        "title": "Stack two stages",
        "task": "Set the second reduction to 3. Calculate the overall ratio before reading the output.",
        "key": "stage",
        "target": 3,
        "explain": "Ratios multiply. Two active stages also multiply their efficiencies; a second stage is not free."
      },
      {
        "title": "Find the missing energy",
        "task": "Set stage efficiency to 80%. Compare useful power with the input power.",
        "key": "eff",
        "target": 80,
        "explain": "A two-stage transmission now delivers 64% of input power. The balance becomes heat, sound and deformation."
      },
      {
        "title": "The drum is a lever",
        "task": "Set drum radius to 0.025 m. Check how lifting speed changes without altering output shaft torque.",
        "key": "radius",
        "target": 0.025,
        "explain": "Halving drum radius doubles rope force and halves linear speed. It is another mechanical advantage."
      }
    ],
    "questions": [
      {
        "concept": "gear-ratio",
        "prompt": "Predict: a 1,500 rpm motor drives a 5:1 reduction. Output speed?",
        "answer": 300,
        "unit": "rpm",
        "hint": "Divide input speed by reduction.",
        "why": "A reduction trades five turns at the motor for one turn at the load.",
        "id": "1-0"
      },
      {
        "concept": "power",
        "prompt": "Predict: double the ratio with identical efficiency. Useful output power becomes…",
        "answer": 1,
        "unit": "",
        "hint": "Compare torque × speed.",
        "why": "Torque doubles but angular speed halves; their product is unchanged.",
        "choices": [
          "Twice as large",
          "Unchanged",
          "Half as large"
        ],
        "id": "1-1"
      },
      {
        "concept": "efficiency",
        "prompt": "Calculate output torque: 2 N·m motor, 4:1 then 3:1, each 90% efficient.",
        "answer": 19.44,
        "unit": "N·m",
        "hint": "2 × 4 × 3 × 0.9².",
        "why": "Overall ratio is 12 and efficiency is 0.81.",
        "id": "1-2"
      },
      {
        "concept": "power",
        "prompt": "Calculate mechanical input power at 2 N·m and 1,500 rpm.",
        "answer": 314.159,
        "unit": "W",
        "hint": "Convert rpm using π/30.",
        "why": "2 × 1500 × π/30 = 314.16 W.",
        "tolerance": 1,
        "id": "1-3"
      },
      {
        "concept": "torque",
        "prompt": "A 50 mm drum lifts 100 kg steadily. Required shaft torque, without safety margin?",
        "answer": 49.05,
        "unit": "N·m",
        "hint": "Weight is 100 × 9.81 N. Multiply by 0.05 m.",
        "why": "Weight is 981 N; 981 × 0.05 = 49.05 N·m.",
        "id": "1-4"
      },
      {
        "concept": "power",
        "prompt": "A 250 W output lifts 100 kg. Maximum steady vertical speed?",
        "answer": 0.2548,
        "unit": "m/s",
        "hint": "Use P = mgv.",
        "why": "v = 250 / 981. More gearing cannot exceed this power ceiling.",
        "tolerance": 0.005,
        "id": "1-5"
      },
      {
        "concept": "efficiency",
        "prompt": "Which explains a hot gearbox at constant load?",
        "answer": 1,
        "unit": "",
        "hint": "Track the energy that does not reach the load.",
        "why": "Friction converts some mechanical energy into internal energy.",
        "choices": [
          "Energy is destroyed",
          "Lost mechanical power becomes heat",
          "Torque creates new energy"
        ],
        "id": "1-6"
      }
    ],
    "mission": "Design a crane: keep the motor at 2 N·m and 1,500 rpm. Lift 100 kg with a 20% force margin, at ≥ 0.15 m/s. Choose both gear stages, drum radius and efficiency. Find a second valid design with a different drum.",
    "applications": [
      "A bicycle trades pedal force against wheel speed. A low gear does not create power.",
      "A cordless drill uses reduction to trade motor speed for chuck torque.",
      "A crane designer must check force, speed, heating and braking separately."
    ],
    "assumptions": "Steady rotation; rigid teeth; constant motor torque and speed; stage efficiency independent of load. No start-up acceleration, braking, rope layering or motor torque-speed curve. Gear outline is schematic, not an involute contact analysis.",
    "solution": {
      "ratio": 10,
      "stage": 4,
      "rpm": 1500,
      "torque": 2,
      "eff": 90,
      "radius": 0.05
    },
    "advanced": {
      "concept": "design",
      "prompt": "Advanced: 100 kg, 0.20 m/s and 81% total efficiency. Minimum motor mechanical power?",
      "answer": 242.222,
      "unit": "W",
      "hint": "Input = mgv / η.",
      "why": "Power feasibility must be checked before selecting a ratio.",
      "tolerance": 1,
      "id": "1-advanced"
    },
    "source": [
      "https://openstax.org/books/university-physics-volume-1/pages/10-8-work-and-power-for-rotational-motion"
    ]
  },
  {
    "day": 2,
    "title": "The wrong voltage",
    "discipline": "Electrical",
    "icon": "ϟ",
    "mystery": "Two identical devices work at 12 V. Why does connecting them differently change whether they burn out?",
    "concepts": [
      {
        "name": "Voltage is energy per charge",
        "text": "One volt is one joule per coulomb. Current is charge flow per second. A source sets a potential difference; the circuit determines current."
      },
      {
        "name": "Resistance sets current",
        "text": "For an ohmic load, I = V/R. Real lamps change resistance as they heat; this laboratory uses fixed resistors to keep the relationship visible."
      },
      {
        "name": "Heating grows quadratically",
        "text": "P = VI = V²/R. Twice the voltage across a fixed resistor produces four times the heating."
      },
      {
        "name": "Topology changes the load",
        "text": "Two equal series resistors share the supply voltage. In parallel both receive the full supply voltage and branch currents add."
      }
    ],
    "equation": "I = V/R · P = VI = I²R · Rseries = 2R · Rparallel = R/2",
    "defaults": {
      "voltage": 12,
      "r": 12,
      "topology": 0
    },
    "controls": [
      {
        "key": "voltage",
        "label": "Supply",
        "unit": "V",
        "min": 2,
        "max": 30,
        "step": 1
      },
      {
        "key": "r",
        "label": "Each load resistance",
        "unit": "Ω",
        "min": 6,
        "max": 30,
        "step": 1
      },
      {
        "key": "topology",
        "label": "Connection",
        "unit": "",
        "min": 0,
        "max": 1,
        "step": 1,
        "options": [
          "Series",
          "Parallel"
        ]
      }
    ],
    "experiments": [
      {
        "title": "Parallel is a different circuit",
        "task": "Select parallel and compare total current with series at the same voltage.",
        "key": "topology",
        "target": 1,
        "explain": "For equal resistors, parallel resistance is a quarter of series resistance: source current rises fourfold."
      },
      {
        "title": "Stress the supply",
        "task": "Raise voltage to 24 V. Check each device power before assuming a brighter lamp is better.",
        "key": "voltage",
        "target": 24,
        "explain": "Each 12 Ω branch now dissipates 48 W in parallel: four times its power at 12 V."
      },
      {
        "title": "Limit the current",
        "task": "Set each resistance to 24 Ω. Compare current and heat at the same voltage.",
        "key": "r",
        "target": 24,
        "explain": "Doubling resistance halves current and power under a fixed voltage; this is not true under a fixed-current supply."
      }
    ],
    "questions": [
      {
        "concept": "ohm",
        "prompt": "Predict current through 12 Ω at 12 V.",
        "answer": 1,
        "unit": "A",
        "hint": "I = V/R.",
        "why": "12/12 = 1 A.",
        "id": "2-0"
      },
      {
        "concept": "heating",
        "prompt": "Predict power multiplier when voltage rises 50% across fixed R.",
        "answer": 2.25,
        "unit": "×",
        "hint": "Square 1.5.",
        "why": "Power is proportional to voltage squared, so 1.5² = 2.25.",
        "id": "2-1"
      },
      {
        "concept": "series-parallel",
        "prompt": "Two 12 Ω loads in series across 24 V: total power?",
        "answer": 24,
        "unit": "W",
        "hint": "Total resistance is 24 Ω.",
        "why": "Current is 1 A, so the supply delivers 24 W.",
        "id": "2-2"
      },
      {
        "concept": "series-parallel",
        "prompt": "Two 12 Ω loads in parallel at 12 V: total current?",
        "answer": 2,
        "unit": "A",
        "hint": "Each branch draws 1 A.",
        "why": "Branch currents add; neither device receives half the voltage.",
        "id": "2-3"
      },
      {
        "concept": "power",
        "prompt": "A 24 W load runs for 2 h. Energy used?",
        "answer": 48,
        "unit": "Wh",
        "hint": "Multiply power by time.",
        "why": "Watts measure rate; watt-hours measure energy.",
        "id": "2-4"
      },
      {
        "concept": "efficiency",
        "prompt": "Recall gears: two 80%-efficient stages transmit what percentage of input power?",
        "answer": 64,
        "unit": "%",
        "hint": "Multiply 0.8 by 0.8.",
        "why": "Stage losses compound.",
        "id": "2-5"
      },
      {
        "concept": "heating",
        "prompt": "A fuse protects wiring mainly by responding to…",
        "answer": 0,
        "unit": "",
        "hint": "Heating in wiring follows I²R.",
        "why": "Overcurrent protection responds to excessive current; it cannot guarantee every device survives a wrong voltage.",
        "choices": [
          "Excess current",
          "Wrong device voltage alone",
          "Insufficient resistance alone"
        ],
        "id": "2-6"
      }
    ],
    "mission": "Power two identical 12 Ω devices. Each needs 10–12 V and must stay below 13 W; the total source budget is 25 W. Find a series solution and a parallel solution.",
    "applications": [
      "LED installations need current control; a bare LED is not an ohmic resistor.",
      "Parallel home wiring lets each appliance receive its rated voltage.",
      "A thin cable heats because its resistance dissipates I²R."
    ],
    "assumptions": "Ideal DC source and wires; fixed identical resistors. Brightness is only a qualitative power proxy. Device limits are exercise specifications, not a component datasheet.",
    "solution": {
      "voltage": 12,
      "r": 12,
      "topology": 1
    },
    "advanced": {
      "concept": "heating",
      "prompt": "Advanced: a 0.5 Ω cable carries 4 A. Cable heat?",
      "answer": 8,
      "unit": "W",
      "hint": "Use I²R.",
      "why": "Doubling current would quadruple cable heating.",
      "id": "2-advanced"
    },
    "source": [
      "https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power"
    ]
  },
  {
    "day": 3,
    "title": "Why triangles hold",
    "discipline": "Structural",
    "icon": "△",
    "mystery": "A rectangle can fold without changing the length of its sides. What changes when you add a diagonal?",
    "concepts": [
      {
        "name": "Follow the load path",
        "text": "A simply supported span sends load to two supports. A point load near the left support puts a larger reaction on that support."
      },
      {
        "name": "Bending versus axial force",
        "text": "A beam resists bending. A truss routes load mainly into axial tension and compression; depth gives those forces a larger lever arm."
      },
      {
        "name": "Triangles constrain geometry",
        "text": "An ideal pinned rectangle can rack. A diagonal fixes its shape. Real joints, buckling and lateral restraint still matter."
      },
      {
        "name": "Strength is not stiffness",
        "text": "A member may remain below yield yet deflect too much. Compression members can buckle before material stress reaches yield."
      }
    ],
    "equation": "RA = F(L−a)/L · RB = Fa/L · Mmax = Fa(L−a)/L · Nchord ≈ M/h · σ = N/A",
    "defaults": {
      "load": 20,
      "position": 3,
      "depth": 1,
      "area": 1000,
      "structure": 0
    },
    "controls": [
      {
        "key": "load",
        "label": "Point load",
        "unit": "kN",
        "min": 5,
        "max": 40,
        "step": 1
      },
      {
        "key": "position",
        "label": "Position along 6 m span",
        "unit": "m",
        "min": 0.5,
        "max": 5.5,
        "step": 0.5
      },
      {
        "key": "depth",
        "label": "Truss depth",
        "unit": "m",
        "min": 0.5,
        "max": 2,
        "step": 0.1
      },
      {
        "key": "area",
        "label": "Member area",
        "unit": "mm²",
        "min": 400,
        "max": 2000,
        "step": 100
      },
      {
        "key": "structure",
        "label": "Load path",
        "unit": "",
        "min": 0,
        "max": 1,
        "step": 1,
        "options": [
          "Beam proxy",
          "Triangulated truss"
        ]
      }
    ],
    "experiments": [
      {
        "title": "Move the load",
        "task": "Move the point load to 1 m and compare support reactions.",
        "key": "position",
        "target": 1,
        "explain": "The nearest support takes more load; the peak bending moment falls compared with midspan."
      },
      {
        "title": "Create a triangle",
        "task": "Select the truss load path. Keep its area and load unchanged.",
        "key": "structure",
        "target": 1,
        "explain": "A deep truss reduces chord force by increasing the vertical lever arm."
      },
      {
        "title": "Buy depth instead of steel",
        "task": "Set truss depth to 1.5 m. Compare stress and mass.",
        "key": "depth",
        "target": 1.5,
        "explain": "Depth lowers chord stress, but longer diagonals add material. Geometric efficiency has construction costs."
      }
    ],
    "questions": [
      {
        "concept": "load-path",
        "prompt": "Predict: a 20 kN point load at 1.5 m on a 6 m span. Left reaction?",
        "answer": 15,
        "unit": "kN",
        "hint": "RA = F(6−a)/6.",
        "why": "The right reaction is 5 kN; vertical forces sum to 20 kN.",
        "id": "3-0"
      },
      {
        "concept": "bending",
        "prompt": "Predict: where does one moving point load cause the largest bending moment?",
        "answer": 1,
        "unit": "",
        "hint": "Consider a(6−a).",
        "why": "The product is largest at a = 3 m.",
        "choices": [
          "At a support",
          "At midspan",
          "At one quarter span"
        ],
        "id": "3-1"
      },
      {
        "concept": "bending",
        "prompt": "20 kN at midspan of 6 m. Peak bending moment?",
        "answer": 30,
        "unit": "kN·m",
        "hint": "F L / 4.",
        "why": "The centre moment equals 20 × 6 / 4.",
        "id": "3-2"
      },
      {
        "concept": "triangulation",
        "prompt": "A 30 kN·m moment in a 1.5 m deep truss implies chord force approximately…",
        "answer": 20,
        "unit": "kN",
        "hint": "Divide moment by depth.",
        "why": "Opposing chord forces form a couple.",
        "id": "3-3"
      },
      {
        "concept": "stress",
        "prompt": "20 kN axial force through 1,000 mm² gives stress…",
        "answer": 20,
        "unit": "MPa",
        "hint": "One N/mm² is one MPa.",
        "why": "20,000 / 1,000 = 20 MPa.",
        "id": "3-4"
      },
      {
        "concept": "heating",
        "prompt": "Recall circuits: halving current changes cable heating to what fraction?",
        "answer": 0.25,
        "unit": "×",
        "hint": "P = I²R.",
        "why": "The benefit is quadratic.",
        "id": "3-5"
      },
      {
        "concept": "stability",
        "prompt": "A member below yield still collapses in compression. Likely cause?",
        "answer": 1,
        "unit": "",
        "hint": "Think geometry and slenderness.",
        "why": "Buckling is an instability, distinct from material yielding.",
        "choices": [
          "Voltage drop",
          "Buckling",
          "Energy creation"
        ],
        "id": "3-6"
      }
    ],
    "mission": "Support ≥ 20 kN using a triangulated 6 m span. Keep chord stress proxy ≤ 150 MPa and model material mass ≤ 240 kg. Reduce area, then test a load at midspan and near a support.",
    "applications": [
      "Roof trusses route loads through slender members.",
      "Bicycle frames use triangles to resist racking.",
      "Cranes use deep lattice booms to reduce bending material."
    ],
    "assumptions": "Statics for a simply supported 6 m span. Truss chord force M/h is an approximate envelope, not a full member solution. Mass uses effective length 18+4h m. Beam section modulus is an explicit proxy Z=A(mm²)×1000 mm³. Buckling, joints, fatigue, shear and lateral stability are not verified; no real bridge design is implied.",
    "solution": {
      "load": 20,
      "position": 3,
      "depth": 1.5,
      "area": 1000,
      "structure": 1
    },
    "advanced": {
      "concept": "stress",
      "prompt": "Advanced: halve depth and double load. Chord stress multiplier at fixed area?",
      "answer": 4,
      "unit": "×",
      "hint": "Stress scales with load/depth.",
      "why": "Fourfold stress reveals why shallow spans become expensive.",
      "id": "3-advanced"
    },
    "source": [
      "https://openstax.org/books/university-physics-volume-1/pages/12-2-examples-of-static-equilibrium"
    ]
  },
  {
    "day": 4,
    "title": "Heat from the cold",
    "discipline": "Thermodynamics",
    "icon": "↻",
    "mystery": "A heat pump uses 2 kW of electricity and delivers 6 kW of heat. Where did the other 4 kW come from?",
    "concepts": [
      {
        "name": "Move energy rather than create it",
        "text": "A heat pump transports outdoor heat into the building. Qhot = W + Qcold: the energy balance still closes."
      },
      {
        "name": "Four parts, one loop",
        "text": "The evaporator absorbs heat as refrigerant boils. Compression raises pressure and temperature. Condensation releases heat indoors; expansion reduces pressure."
      },
      {
        "name": "Temperature lift costs work",
        "text": "The larger the gap between heat source and heat delivery temperatures, the harder the transfer. Underfloor heating helps by needing a cooler emitter."
      },
      {
        "name": "A limit is not a forecast",
        "text": "Carnot heating COP = Th/(Th−Tc), using kelvin. Practical COP here is a fraction of that ceiling, limited to 1–7 for the sandbox."
      }
    ],
    "equation": "COPheating = Qhot/W · COPCarnot = Th/(Th−Tc) · Kelvin = °C + 273.15",
    "defaults": {
      "outdoor": 7,
      "indoor": 45,
      "quality": 40,
      "heat": 6
    },
    "controls": [
      {
        "key": "outdoor",
        "label": "Outdoor source",
        "unit": "°C",
        "min": -15,
        "max": 15,
        "step": 1
      },
      {
        "key": "indoor",
        "label": "Heating emitter",
        "unit": "°C",
        "min": 30,
        "max": 65,
        "step": 1
      },
      {
        "key": "quality",
        "label": "Fraction of Carnot",
        "unit": "%",
        "min": 25,
        "max": 50,
        "step": 1
      },
      {
        "key": "heat",
        "label": "Heat delivered",
        "unit": "kW",
        "min": 3,
        "max": 10,
        "step": 0.5
      }
    ],
    "experiments": [
      {
        "title": "Cold weather penalty",
        "task": "Set the outdoor source to −10°C and compare electricity demand.",
        "key": "outdoor",
        "target": -10,
        "explain": "The source still contains thermal energy, but the wider temperature lift reduces COP."
      },
      {
        "title": "Change the emitters",
        "task": "Set the heating emitter to 35°C. Compare input at the same heat demand.",
        "key": "indoor",
        "target": 35,
        "explain": "Lower delivery temperature improves COP; the building needs sufficient emitter area."
      },
      {
        "title": "Distinguish plant from physics",
        "task": "Set the Carnot fraction to 45%. Observe both COP values.",
        "key": "quality",
        "target": 45,
        "explain": "Better equipment approaches the ceiling; it does not change the reversible ceiling itself."
      }
    ],
    "questions": [
      {
        "concept": "cop",
        "prompt": "Predict: COP 3 at 6 kW heating. Electrical input?",
        "answer": 2,
        "unit": "kW",
        "hint": "Divide delivered heat by COP.",
        "why": "The other 4 kW is absorbed outdoors.",
        "id": "4-0"
      },
      {
        "concept": "temperature-lift",
        "prompt": "Predict: lower emitter temperature at fixed outdoor temperature usually…",
        "answer": 0,
        "unit": "",
        "hint": "The hot/cold temperature gap narrows.",
        "why": "A smaller thermodynamic lift needs less work per unit of heat.",
        "choices": [
          "Raises COP",
          "Lowers COP",
          "Creates heat from nothing"
        ],
        "id": "4-1"
      },
      {
        "concept": "energy-balance",
        "prompt": "Heat output 8 kW; electricity 2 kW. Outdoor heat absorbed?",
        "answer": 6,
        "unit": "kW",
        "hint": "Qhot = W + Qcold.",
        "why": "The boundary includes both electricity and source heat.",
        "id": "4-2"
      },
      {
        "concept": "carnot",
        "prompt": "Carnot COP between 0°C and 40°C?",
        "answer": 7.82875,
        "unit": "×",
        "hint": "Use 313.15 K / 40 K.",
        "why": "Celsius in the numerator would give a physically wrong answer.",
        "tolerance": 0.02,
        "id": "4-3"
      },
      {
        "concept": "cop",
        "prompt": "At COP 4, heat demand 12 kWh uses how much electricity?",
        "answer": 3,
        "unit": "kWh",
        "hint": "The same energy ratio applies.",
        "why": "COP is not electrical conversion efficiency.",
        "id": "4-4"
      },
      {
        "concept": "power",
        "prompt": "Recall gears: 100 N·m at 10 rad/s delivers…",
        "answer": 1000,
        "unit": "W",
        "hint": "P = τω.",
        "why": "Torque alone does not specify power.",
        "id": "4-5"
      },
      {
        "concept": "phase-change",
        "prompt": "In heating mode, refrigerant releases heat mainly while…",
        "answer": 1,
        "unit": "",
        "hint": "Follow the indoor heat exchanger.",
        "why": "Condensation transfers latent heat to the room-side circuit.",
        "choices": [
          "Evaporating outdoors",
          "Condensing indoors",
          "Expanding through the valve"
        ],
        "id": "4-6"
      }
    ],
    "mission": "Meet 6 kW heating on a design day at ≤ 0°C outdoors, with an emitter at ≥ 35°C. Keep electric input ≤ 2 kW. Compare better equipment with lowering the emitter temperature.",
    "applications": [
      "Underfloor heating can outperform hot radiators with the same heat pump.",
      "A refrigerator expels both food heat and compressor work into the kitchen.",
      "Seasonal performance varies with weather, defrosting and partial load."
    ],
    "assumptions": "Steady reservoirs; ideal temperature lift based on source and emitter settings, omitting heat-exchanger approach temperatures. Empirical Carnot fraction 25–50%, COP clamped 1–7. Not a refrigerant property or equipment sizing model.",
    "solution": {
      "outdoor": 0,
      "indoor": 35,
      "quality": 40,
      "heat": 6
    },
    "advanced": {
      "concept": "cop",
      "prompt": "Advanced: COP falls from 4 to 2.5 at fixed 10 kWh heat. Extra electricity?",
      "answer": 1.5,
      "unit": "kWh",
      "hint": "Compare 10/2.5 with 10/4.",
      "why": "Electric demand increases by 60%.",
      "id": "4-advanced"
    },
    "source": [
      "https://openstax.org/books/physics/pages/12-4-applications-of-thermodynamics-heat-engines-heat-pumps-and-refrigerators"
    ]
  },
  {
    "day": 5,
    "title": "Small piston. Huge force.",
    "discipline": "Hydraulics",
    "icon": "⇅",
    "mystery": "A small hand pump lifts a car. Why does the car rise only a little with each stroke?",
    "concepts": [
      {
        "name": "Pressure travels",
        "text": "For static connected fluid at similar height, pressure is transmitted. Force depends on both pressure and piston area."
      },
      {
        "name": "Diameter is not area",
        "text": "Area = πd²/4. Doubling diameter multiplies area, and force at equal pressure, by four."
      },
      {
        "name": "Displacement is conserved",
        "text": "Incompressible fluid pushed out of one cylinder enters the other. A₁x₁ = A₂x₂: force gain means travel loss."
      },
      {
        "name": "Flow sets speed",
        "text": "Continuous pump flow Q gives piston speed v = Q/A. A larger piston can lift more but needs more flow to retain speed."
      }
    ],
    "equation": "p = F/A · A = πd²/4 · Fout = p Aout η · v = Q/Aout · A₁x₁ = A₂x₂",
    "defaults": {
      "small": 20,
      "large": 80,
      "force": 800,
      "flow": 3
    },
    "controls": [
      {
        "key": "small",
        "label": "Input piston diameter",
        "unit": "mm",
        "min": 10,
        "max": 40,
        "step": 1
      },
      {
        "key": "large",
        "label": "Output piston diameter",
        "unit": "mm",
        "min": 40,
        "max": 160,
        "step": 5
      },
      {
        "key": "force",
        "label": "Input force",
        "unit": "N",
        "min": 100,
        "max": 2000,
        "step": 50
      },
      {
        "key": "flow",
        "label": "Pump flow",
        "unit": "L/min",
        "min": 1,
        "max": 12,
        "step": 0.5
      }
    ],
    "experiments": [
      {
        "title": "Area grows quadratically",
        "task": "Set output diameter to 160 mm. Compare force and speed against 80 mm.",
        "key": "large",
        "target": 160,
        "explain": "Four times the area produces four times the force at one quarter the speed for unchanged flow."
      },
      {
        "title": "Reduce pressure",
        "task": "Set input piston diameter to 40 mm. Compare pressure at constant input force.",
        "key": "small",
        "target": 40,
        "explain": "The input area quadruples, so pressure and output force fall to one quarter."
      },
      {
        "title": "Buy back speed",
        "task": "Raise flow to 10 L/min. Check output speed and think about pump power.",
        "key": "flow",
        "target": 10,
        "explain": "Flow buys speed, but hydraulic power pQ must come from the motor."
      }
    ],
    "questions": [
      {
        "concept": "piston-area",
        "prompt": "Predict: double output diameter. Ideal force multiplier?",
        "answer": 4,
        "unit": "×",
        "hint": "Area scales with d².",
        "why": "Diameter is a length; hydraulic force depends on area.",
        "id": "5-0"
      },
      {
        "concept": "displacement",
        "prompt": "Predict: output area is 16 times input. A 160 mm input stroke moves output…",
        "answer": 10,
        "unit": "mm",
        "hint": "Conserve displaced volume.",
        "why": "16 times the force costs 16 times the input travel.",
        "id": "5-1"
      },
      {
        "concept": "pressure",
        "prompt": "500 N acts on 100 mm². Pressure?",
        "answer": 5,
        "unit": "MPa",
        "hint": "N/mm² equals MPa.",
        "why": "Pressure is force per unit area.",
        "id": "5-2"
      },
      {
        "concept": "flow",
        "prompt": "Flow 6 L/min into area 0.01 m². Speed?",
        "answer": 0.01,
        "unit": "m/s",
        "hint": "Convert to 0.0001 m³/s.",
        "why": "Q/A = 0.0001 / 0.01.",
        "id": "5-3"
      },
      {
        "concept": "hydraulic-power",
        "prompt": "At 5 MPa and 0.0001 m³/s, hydraulic power?",
        "answer": 500,
        "unit": "W",
        "hint": "Use pQ; Pa × m³/s = W.",
        "why": "Greater flow at the same pressure needs more power.",
        "id": "5-4"
      },
      {
        "concept": "torque",
        "prompt": "Recall crane: halve drum radius at fixed torque. Rope force multiplier?",
        "answer": 2,
        "unit": "×",
        "hint": "F = τ/r.",
        "why": "Hydraulic area and drum radius both trade force against motion.",
        "id": "5-5"
      },
      {
        "concept": "displacement",
        "prompt": "A lift moves slowly despite high force. Best first check?",
        "answer": 0,
        "unit": "",
        "hint": "Pressure alone does not set speed.",
        "why": "Insufficient flow or a large piston area limits speed.",
        "choices": [
          "Pump flow and piston area",
          "Only supply voltage",
          "Only fluid colour"
        ],
        "id": "5-6"
      }
    ],
    "mission": "Configure a lift delivering ≥ 10 kN at ≥ 10 mm/s without exceeding 10 MPa. Force efficiency is 90%. Verify what changes when the large piston diameter increases by 20 mm.",
    "applications": [
      "Excavators use high pressure and controlled flow to move heavy booms.",
      "Car jacks gain force while moving slowly.",
      "Hydraulic brakes transmit pressure to several wheel cylinders."
    ],
    "assumptions": "Incompressible fluid, equal heights, no leakage; 90% output force efficiency. Flow-driven speed assumes an independent pump capable of the selected pressure. Stroke displacement is ideal; no hose expansion or valve dynamics.",
    "solution": {
      "small": 20,
      "large": 100,
      "force": 800,
      "flow": 6
    },
    "advanced": {
      "concept": "hydraulic-power",
      "prompt": "Advanced: hydraulic output 1 kW, pump efficiency 80%. Electrical input?",
      "answer": 1250,
      "unit": "W",
      "hint": "Divide output by efficiency.",
      "why": "Conservation of energy includes pump losses.",
      "id": "5-advanced"
    },
    "source": [
      "https://openstax.org/books/university-physics-volume-1/pages/14-3-pascals-principle-and-hydraulics"
    ]
  },
  {
    "day": 6,
    "title": "A signal becomes a switch",
    "discipline": "Electronics",
    "icon": "⊙",
    "mystery": "A microcontroller pin cannot power a motor. How can it still command the motor?",
    "concepts": [
      {
        "name": "Control is not the energy source",
        "text": "The motor receives power from its supply. A transistor changes the current path; the control signal does not supply the motor energy."
      },
      {
        "name": "MOSFET: voltage controls a channel",
        "text": "An insulated gate primarily takes charge during switching. Threshold voltage marks initial conduction, not guaranteed low resistance."
      },
      {
        "name": "BJT is different",
        "text": "A bipolar transistor requires base current. Do not apply a MOSFET gate-voltage rule to a BJT; device ratings and drive circuits matter."
      },
      {
        "name": "Logic becomes hardware",
        "text": "Series switching paths implement an AND condition. Parallel paths can implement OR. Logic-level information decides when energy can flow."
      },
      {
        "name": "On is not lossless",
        "text": "A fully enhanced MOSFET still has on-resistance. Its conduction heat is I²R; real switching also dissipates energy."
      }
    ],
    "equation": "Iload ≈ Vsupply/Rload · Pswitch ≈ I² Ron · AND = A ∧ B",
    "defaults": {
      "gate": 2,
      "supply": 12,
      "load": 6,
      "ron": 0.2,
      "logic": 0,
      "a": 1,
      "b": 0
    },
    "controls": [
      {
        "key": "gate",
        "label": "Gate drive",
        "unit": "V",
        "min": 0,
        "max": 5,
        "step": 0.5
      },
      {
        "key": "supply",
        "label": "Load supply",
        "unit": "V",
        "min": 6,
        "max": 24,
        "step": 1
      },
      {
        "key": "load",
        "label": "Load resistance",
        "unit": "Ω",
        "min": 3,
        "max": 12,
        "step": 1
      },
      {
        "key": "ron",
        "label": "On resistance",
        "unit": "Ω",
        "min": 0.02,
        "max": 0.3,
        "step": 0.02
      },
      {
        "key": "logic",
        "label": "Logic gate",
        "unit": "",
        "min": 0,
        "max": 1,
        "step": 1,
        "options": [
          "AND",
          "OR"
        ]
      },
      {
        "key": "a",
        "label": "Enable A",
        "unit": "",
        "min": 0,
        "max": 1,
        "step": 1,
        "options": [
          "0",
          "1"
        ]
      },
      {
        "key": "b",
        "label": "Enable B",
        "unit": "",
        "min": 0,
        "max": 1,
        "step": 1,
        "options": [
          "0",
          "1"
        ]
      }
    ],
    "experiments": [
      {
        "title": "Threshold is not full enhancement",
        "task": "Set gate drive to 4.5 V. Observe the specified fully-on state.",
        "key": "gate",
        "target": 4.5,
        "explain": "This lab uses a deliberately conservative binary model. Intermediate gate drive is labelled not fully enhanced, not a real zero-current prediction."
      },
      {
        "title": "Cut switch heat",
        "task": "Set on-resistance to 0.04 Ω. Compare load power and switch heat.",
        "key": "ron",
        "target": 0.04,
        "explain": "Reducing RON reduces conduction loss without asking the GPIO to supply load current."
      },
      {
        "title": "Build an interlock",
        "task": "Set B to 1 with A already enabled. Toggle AND versus OR.",
        "key": "b",
        "target": 1,
        "explain": "With both signals enabled both gates output 1. Disable A to reveal the difference: an interlock normally requires AND."
      }
    ],
    "questions": [
      {
        "concept": "mosfet",
        "prompt": "Predict: motor energy comes primarily from…",
        "answer": 1,
        "unit": "",
        "hint": "Separate control and power paths.",
        "why": "The gate commands the channel; the main supply provides load energy.",
        "choices": [
          "Gate signal",
          "Load supply",
          "Logic truth table"
        ],
        "id": "6-0"
      },
      {
        "concept": "switch-loss",
        "prompt": "Predict: double current through identical RON. Conduction heat multiplier?",
        "answer": 4,
        "unit": "×",
        "hint": "Recall I²R.",
        "why": "Thermal design becomes harder rapidly with current.",
        "id": "6-1"
      },
      {
        "concept": "ohm",
        "prompt": "12 V across 6 Ω gives load current…",
        "answer": 2,
        "unit": "A",
        "hint": "Use Ohm’s law.",
        "why": "The ideal conducting switch carries the load current.",
        "id": "6-2"
      },
      {
        "concept": "switch-loss",
        "prompt": "2 A through 0.05 Ω MOSFET. Dissipation?",
        "answer": 0.2,
        "unit": "W",
        "hint": "Square 2 then multiply by 0.05.",
        "why": "Real switching losses and transient heating add to this.",
        "id": "6-3"
      },
      {
        "concept": "logic",
        "prompt": "AND with A=1 and B=0 produces…",
        "answer": 0,
        "unit": "bit",
        "hint": "Both inputs must be true.",
        "why": "A missing safety enable keeps the output low.",
        "id": "6-4"
      },
      {
        "concept": "pressure",
        "prompt": "Recall hydraulics: 2 MPa on 0.005 m² gives ideal force…",
        "answer": 10000,
        "unit": "N",
        "hint": "Multiply pressure in pascals by area.",
        "why": "MPa must be converted to Pa.",
        "id": "6-5"
      },
      {
        "concept": "mosfet",
        "prompt": "A datasheet says VGS(th)=2 V. Does 2 V ensure low RON?",
        "answer": 1,
        "unit": "",
        "hint": "Threshold testing uses a small drain current.",
        "why": "Use the specified on-resistance at the actual gate drive.",
        "choices": [
          "Yes, always",
          "No; check RON drive conditions",
          "Only when the load is a motor"
        ],
        "id": "6-6"
      }
    ],
    "mission": "Operate a ≥ 20 W resistive load with a fully enhanced logic-level MOSFET. Keep switch heat ≤ 0.5 W. Configure AND with both enables active. Test one missing enable using the truth-table controls.",
    "applications": [
      "A low-side MOSFET lets a controller switch a high-current load.",
      "Motor coils need a flyback path for stored inductive energy.",
      "PWM controls average power by switching quickly; it does not require the transistor to act as a hot variable resistor."
    ],
    "assumptions": "Binary enhancement at 4.5 V, not a device transfer curve. Logic output is demonstrated separately from the gate slider. Ideal load current neglects RON in series, acceptable only for RON ≪ Rload here. No switching, gate-charge or inductive transient model; BJT amplification is conceptual only.",
    "solution": {
      "gate": 5,
      "supply": 12,
      "load": 6,
      "ron": 0.04,
      "logic": 0,
      "a": 1,
      "b": 1
    },
    "advanced": {
      "concept": "switch-loss",
      "prompt": "Advanced: max heat 0.8 W, current 4 A. Largest allowable RON?",
      "answer": 0.05,
      "unit": "Ω",
      "hint": "Rearrange I²R.",
      "why": "A nominal current rating alone is insufficient.",
      "id": "6-advanced"
    },
    "source": [
      "https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power",
      "https://www.ti.com/lit/an/slpa021/slpa021.pdf"
    ]
  },
  {
    "day": 7,
    "title": "Build a lifting machine",
    "discipline": "Integration",
    "icon": "↥",
    "mystery": "A motor, gearbox and strong frame all pass their own tests. Why can the assembled machine still fail?",
    "concepts": [
      {
        "name": "Start with system requirements",
        "text": "Write force, speed, energy, cost and control limits before choosing parts. Local improvements can harm the complete design."
      },
      {
        "name": "Separate power boundaries",
        "text": "Motor shaft power is less than electrical input. Gearbox output is smaller again. Do not apply an efficiency twice or omit it."
      },
      {
        "name": "Parallel assistance has a cost",
        "text": "A hydraulic helper adds up to 400 N here but also draws 120 W. More force is useful only if the supply and budget still work."
      },
      {
        "name": "Reliability needs margin",
        "text": "A frame can be strong enough nominally yet unsuitable after an interlock is removed or the load shifts. Requirements should cover faults as well as normal operation."
      }
    ],
    "equation": "τmotor = Pmotor/ω · F = τmotor Rη/r + Fassist (≤ 0.75 Passist/v) · Pelec = Pmotor/ηmotor + Passist",
    "defaults": {
      "motor": 250,
      "ratio": 10,
      "brace": 1,
      "assist": 0,
      "control": 0
    },
    "controls": [
      {
        "key": "motor",
        "label": "Motor shaft rating",
        "unit": "W",
        "min": 200,
        "max": 500,
        "step": 50
      },
      {
        "key": "ratio",
        "label": "Gear reduction",
        "unit": "×",
        "min": 10,
        "max": 50,
        "step": 2
      },
      {
        "key": "brace",
        "label": "Bracing factor",
        "unit": "×",
        "min": 1,
        "max": 3,
        "step": 0.5
      },
      {
        "key": "assist",
        "label": "Hydraulic assistance",
        "unit": "",
        "min": 0,
        "max": 1,
        "step": 1,
        "options": [
          "None",
          "Up to 400 N / 120 W"
        ]
      },
      {
        "key": "control",
        "label": "Electronic interlock",
        "unit": "",
        "min": 0,
        "max": 1,
        "step": 1,
        "options": [
          "Absent",
          "Installed"
        ]
      }
    ],
    "experiments": [
      {
        "title": "A system bottleneck",
        "task": "Set reduction to 30. Compare capacity and speed before increasing it further.",
        "key": "ratio",
        "target": 30,
        "explain": "More reduction may rescue force but eventually violates minimum speed."
      },
      {
        "title": "Power is not free",
        "task": "Fit the hydraulic helper. Compare force, input demand and build cost.",
        "key": "assist",
        "target": 1,
        "explain": "Evaluate the helper at the complete system boundary."
      },
      {
        "title": "Engineer the structure",
        "task": "Set bracing to 2. Compare the stress proxy with the bill of materials.",
        "key": "brace",
        "target": 2,
        "explain": "A larger structural margin consumes money that cannot also buy a motor."
      },
      {
        "title": "Control a hazardous load",
        "task": "Fit the interlock. Explain why steady lifting performance alone cannot replace it.",
        "key": "control",
        "target": 1,
        "explain": "Interlocks are an independent requirement; efficiency does not compensate for their absence."
      }
    ],
    "questions": [
      {
        "concept": "system-power",
        "prompt": "Predict: a 340 W shaft motor at 85% efficiency needs…",
        "answer": 400,
        "unit": "W",
        "hint": "Divide shaft output by 0.85.",
        "why": "Electrical input includes motor heat.",
        "id": "7-0"
      },
      {
        "concept": "torque",
        "prompt": "Predict: smaller winding drum, same shaft speed. Linear speed…",
        "answer": 1,
        "unit": "",
        "hint": "v = ωr.",
        "why": "The force improves but linear speed falls.",
        "choices": [
          "Increases",
          "Decreases",
          "Stays constant"
        ],
        "id": "7-1"
      },
      {
        "concept": "efficiency",
        "prompt": "Motor 85% and gearbox 80%. Overall efficiency?",
        "answer": 68,
        "unit": "%",
        "hint": "Multiply the two fractions.",
        "why": "Track each energy boundary once.",
        "id": "7-2"
      },
      {
        "concept": "system-power",
        "prompt": "150 kg rises 2 m. Ideal potential energy gained?",
        "answer": 2943,
        "unit": "J",
        "hint": "mgh with g=9.81.",
        "why": "The real electrical energy must be larger.",
        "id": "7-3"
      },
      {
        "concept": "pressure",
        "prompt": "10 MPa on 50 mm² gives ideal force…",
        "answer": 500,
        "unit": "N",
        "hint": "Convert both units or use N/mm².",
        "why": "10 N/mm² × 50 mm² = 500 N.",
        "id": "7-4"
      },
      {
        "concept": "logic",
        "prompt": "A load must stop if either of two enables is absent. Gate?",
        "answer": 0,
        "unit": "",
        "hint": "Both conditions must hold.",
        "why": "An OR gate would allow one enable to bypass the other.",
        "choices": [
          "AND",
          "OR",
          "Either"
        ],
        "id": "7-5"
      },
      {
        "concept": "bending",
        "prompt": "Doubling truss depth at fixed moment approximately changes chord force to…",
        "answer": 0.5,
        "unit": "×",
        "hint": "N ≈ M/h.",
        "why": "Depth creates a larger force couple.",
        "id": "7-6"
      },
      {
        "concept": "cop",
        "prompt": "COP 3.5 delivers 7 kW heat. Electrical input?",
        "answer": 2,
        "unit": "kW",
        "hint": "Heat delivery / COP.",
        "why": "Thermal energy can be moved rather than generated.",
        "id": "7-7"
      },
      {
        "concept": "system-design",
        "prompt": "A design passes force but fails speed. Best reasoning?",
        "answer": 1,
        "unit": "",
        "hint": "Compare against the power ceiling.",
        "why": "Find a ratio window and verify available power before selecting a larger reduction.",
        "choices": [
          "Always add more gears",
          "Check power and ratio feasibility",
          "Ignore the speed requirement"
        ],
        "id": "7-8"
      }
    ],
    "mission": "Integrate an electric lifting machine: ≥ 150 kg with 15% force margin, ≥ 0.15 m/s, ≤ 800 W supply, ≤ €600, braced stress ≤ 60 MPa, and an interlock. Submit one working configuration, then improve either cost or input power and submit again. Compare your two trials in the design notebook.",
    "applications": [
      "Warehouse hoists balance cycle time against motor heating.",
      "Vehicle lifts combine structural, hydraulic and electrical constraints.",
      "Procurement decisions should compare useful system output, not isolated component ratings."
    ],
    "assumptions": "Synthetic cost and bracing proxies for optimisation, not market prices or a structural analysis. Helper force is capped at 400 N and at 90 W divided by lifting speed, so its useful mechanical power never exceeds 75% of its 120 W input. Ideal steady lift, fixed motor speed; no brakes, dynamics or real safety verification.",
    "solution": {
      "motor": 400,
      "ratio": 34,
      "brace": 2,
      "assist": 1,
      "control": 1
    },
    "advanced": {
      "concept": "system-power",
      "prompt": "Advanced: 150 kg at 0.2 m/s, 68% efficiency. Minimum electrical power?",
      "answer": 432.794,
      "unit": "W",
      "hint": "Use mgv / 0.68.",
      "why": "A cheaper motor below this power cannot be saved by gearing.",
      "tolerance": 1,
      "id": "7-advanced"
    },
    "source": [
      "https://openstax.org/books/university-physics-volume-1/pages/10-8-work-and-power-for-rotational-motion",
      "https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power",
      "https://openstax.org/books/university-physics-volume-1/pages/14-3-pascals-principle-and-hydraulics"
    ]
  },
  {
    "day": 8,
    "title": "The weight of flight",
    "discipline": "Aerodynamics",
    "icon": "⌁",
    "mystery": "A heavy aircraft is supported by air. Why can pulling the nose up too far make it fall?",
    "concepts": [
      {
        "name": "Lift turns momentum",
        "text": "A wing redirects airflow and creates a pressure distribution. The pressure and momentum descriptions describe the same interaction; equal travel times over the two faces are not required."
      },
      {
        "name": "Dynamic pressure is quadratic",
        "text": "Lift L = ½ρv²SCL. At fixed density, area and coefficient, doubling airspeed quadruples lift and drag."
      },
      {
        "name": "Angle has a limit",
        "text": "The thin-airfoil approximation CL ≈ 2πα works only at modest angles in radians. Separated flow at stall invalidates the linear increase."
      },
      {
        "name": "Lift has a drag bill",
        "text": "Our drag polar combines profile drag with induced drag CL²/(π ARe). High lift coefficients increase induced drag, and post-stall drag rises sharply."
      }
    ],
    "equation": "L = ½ρv²SCL · D = ½ρv²SCD · CD = 0.025 + CL²/(π·8·0.8)",
    "defaults": {
      "angle": 6,
      "speed": 40,
      "density": 1.225,
      "area": 12
    },
    "controls": [
      {
        "key": "angle",
        "label": "Angle of attack",
        "unit": "°",
        "min": 0,
        "max": 25,
        "step": 1
      },
      {
        "key": "speed",
        "label": "Airspeed",
        "unit": "m/s",
        "min": 20,
        "max": 70,
        "step": 1
      },
      {
        "key": "density",
        "label": "Air density",
        "unit": "kg/m³",
        "min": 0.7,
        "max": 1.3,
        "step": 0.025
      },
      {
        "key": "area",
        "label": "Wing area",
        "unit": "m²",
        "min": 8,
        "max": 20,
        "step": 1
      }
    ],
    "experiments": [
      {
        "title": "Square the speed",
        "task": "Set airspeed to 60 m/s. Compare lift with 40 m/s at the same angle.",
        "key": "speed",
        "target": 60,
        "explain": "Lift rises by (60/40)² = 2.25, not 1.5."
      },
      {
        "title": "Cross the stall boundary",
        "task": "Set angle to 20°. Compare lift and drag with the 15° peak.",
        "key": "angle",
        "target": 20,
        "explain": "The post-stall curve is illustrative. Actual stall depends on shape, Reynolds number and surface condition."
      },
      {
        "title": "Thin air",
        "task": "Set density to 0.8 kg/m³. Observe the loss of lift without changing indicated geometry.",
        "key": "density",
        "target": 0.8,
        "explain": "At altitude, the same true airspeed and coefficient produce less lift."
      }
    ],
    "questions": [
      {
        "concept": "dynamic-pressure",
        "prompt": "Predict lift multiplier if speed rises from 40 to 50 m/s.",
        "answer": 1.5625,
        "unit": "×",
        "hint": "Square 50/40.",
        "why": "The quadratic law matters for takeoff and landing.",
        "id": "8-0"
      },
      {
        "concept": "stall",
        "prompt": "Predict beyond stall: increasing angle generally…",
        "answer": 1,
        "unit": "",
        "hint": "Consider separated flow.",
        "why": "The useful lift coefficient falls while drag increases.",
        "choices": [
          "Raises lift forever",
          "Can reduce lift and raise drag",
          "Eliminates drag"
        ],
        "id": "8-1"
      },
      {
        "concept": "lift",
        "prompt": "ρ=1.2, v=50, S=10, CL=0.8. Lift?",
        "answer": 12000,
        "unit": "N",
        "hint": "Use ½ρv²SCL.",
        "why": "Dynamic pressure is 1,500 Pa.",
        "id": "8-2"
      },
      {
        "concept": "drag",
        "prompt": "Lift 12 kN, drag 1 kN. Lift-to-drag ratio?",
        "answer": 12,
        "unit": "×",
        "hint": "Divide like units.",
        "why": "A higher ratio improves glide performance.",
        "id": "8-3"
      },
      {
        "concept": "lift",
        "prompt": "Density drops to 80%. Speed multiplier to maintain lift?",
        "answer": 1.118,
        "unit": "×",
        "hint": "Require 0.8 vnew² = vold².",
        "why": "Speed rises by 1/√0.8.",
        "tolerance": 0.01,
        "id": "8-4"
      },
      {
        "concept": "power",
        "prompt": "Recall gears: 500 N at 0.4 m/s requires useful power…",
        "answer": 200,
        "unit": "W",
        "hint": "P = Fv.",
        "why": "Force and speed together specify power.",
        "id": "8-5"
      },
      {
        "concept": "lift",
        "prompt": "Why does air on the upper surface move faster?",
        "answer": 1,
        "unit": "",
        "hint": "Avoid the equal-transit myth.",
        "why": "The complete flow and pressure field follows wing geometry and operating conditions; particles need not reunite.",
        "choices": [
          "It must meet the lower particle",
          "The flow field redirects air and establishes pressure gradients",
          "Because upper air is lighter"
        ],
        "id": "8-6"
      }
    ],
    "mission": "Support ≥ 12 kN with drag ≤ 1.2 kN, angle ≤ 12° for stall margin, and wing area ≤ 16 m². Find a low-drag setting, then reduce density and restore lift without exceeding the limits.",
    "applications": [
      "Flaps improve low-speed lift but usually increase drag.",
      "Wind turbines use lift on rotating blades.",
      "High-altitude operations require attention to air density and stall margin."
    ],
    "assumptions": "Subsonic, quasi-steady toy wing; aspect ratio 8 and span efficiency 0.8 fixed. Linear CL slope before 15°, illustrative decay after stall. No compressibility, trim, wing loading distribution or certified performance.",
    "solution": {
      "angle": 8,
      "speed": 45,
      "density": 1.225,
      "area": 14
    },
    "advanced": {
      "concept": "dynamic-pressure",
      "prompt": "Advanced: same lift at 0.9 instead of 1.2 kg/m³. Original speed 45 m/s. New speed?",
      "answer": 51.962,
      "unit": "m/s",
      "hint": "Multiply 45 by √(1.2/0.9).",
      "why": "True airspeed must rise in thinner air.",
      "tolerance": 0.1,
      "id": "8-advanced"
    },
    "source": [
      "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-to-drag-ratio/"
    ]
  },
  {
    "day": 9,
    "title": "Where is the robot’s hand?",
    "discipline": "Robotics",
    "icon": "⌖",
    "mystery": "Two joint angles specify an arm pose. Why can one target sometimes have two different solutions?",
    "concepts": [
      {
        "name": "Joint space versus task space",
        "text": "A two-link planar arm has two rotational degrees of freedom. Joint angles are the control variables; x and y describe the end effector."
      },
      {
        "name": "Forward kinematics",
        "text": "Add the x and y projections of both links. The elbow angle is relative to the first link, so its world angle is shoulder plus elbow."
      },
      {
        "name": "Inverse kinematics",
        "text": "To find angles from x,y, use geometry. Some targets are unreachable; many inside the workspace have elbow-up and elbow-down solutions."
      },
      {
        "name": "Reach has a torque cost",
        "text": "A load far horizontally from the shoulder produces a larger gravity moment. Equal payload mass can be easy or difficult depending on pose."
      },
      {
        "name": "Feedback closes the loop",
        "text": "Encoders report joint position. A controller corrects error; an open-loop command alone cannot guarantee motion under changing loads."
      }
    ],
    "equation": "x = 0.8 cos θ₁ + 0.6 cos(θ₁+θ₂) · y = 0.8 sin θ₁ + 0.6 sin(θ₁+θ₂) · τ ≈ mg|x|",
    "defaults": {
      "shoulder": 20,
      "elbow": 30,
      "payload": 2
    },
    "controls": [
      {
        "key": "shoulder",
        "label": "Shoulder angle",
        "unit": "°",
        "min": -30,
        "max": 150,
        "step": 1
      },
      {
        "key": "elbow",
        "label": "Relative elbow angle",
        "unit": "°",
        "min": -150,
        "max": 150,
        "step": 1
      },
      {
        "key": "payload",
        "label": "Payload",
        "unit": "kg",
        "min": 1,
        "max": 5,
        "step": 0.5
      }
    ],
    "experiments": [
      {
        "title": "One joint, two coordinates",
        "task": "Set shoulder to 60°. Watch both x and y change.",
        "key": "shoulder",
        "target": 60,
        "explain": "A joint rotation traces an arc, not a straight Cartesian line."
      },
      {
        "title": "Fold the arm",
        "task": "Set elbow to 100°. Compare reach and shoulder torque with a straight arm.",
        "key": "elbow",
        "target": 100,
        "explain": "Folding can reduce horizontal moment, but changes the reachable path."
      },
      {
        "title": "Load matters",
        "task": "Set payload to 4 kg. Compare torque at exactly the same pose.",
        "key": "payload",
        "target": 4,
        "explain": "Gravity torque scales linearly with mass; pose still matters as much as the load rating."
      }
    ],
    "questions": [
      {
        "concept": "kinematics",
        "prompt": "Predict: a straight horizontal 0.8+0.6 m arm reaches x=…",
        "answer": 1.4,
        "unit": "m",
        "hint": "Add both lengths.",
        "why": "This is the maximum reach.",
        "id": "9-0"
      },
      {
        "concept": "torque",
        "prompt": "Predict: same payload, horizontal reach doubles. Shoulder gravity torque…",
        "answer": 2,
        "unit": "×",
        "hint": "τ = mgx.",
        "why": "Extending a robot arm consumes torque margin.",
        "id": "9-1"
      },
      {
        "concept": "kinematics",
        "prompt": "Shoulder 90°, elbow 0°. Hand y?",
        "answer": 1.4,
        "unit": "m",
        "hint": "Both links point upward.",
        "why": "The horizontal coordinate is approximately zero.",
        "id": "9-2"
      },
      {
        "concept": "torque",
        "prompt": "2 kg payload at x=0.8 m. Shoulder torque?",
        "answer": 15.696,
        "unit": "N·m",
        "hint": "2 × 9.81 × 0.8.",
        "why": "This excludes the weight of the arm links.",
        "id": "9-3"
      },
      {
        "concept": "workspace",
        "prompt": "Minimum ideal reach for 0.8 m and 0.6 m links?",
        "answer": 0.2,
        "unit": "m",
        "hint": "The links can fold back against each other.",
        "why": "Workspace is an annulus before joint limits and obstacles.",
        "id": "9-4"
      },
      {
        "concept": "logic",
        "prompt": "Recall electronics: two independent enable conditions both needed. AND output at 0,1?",
        "answer": 0,
        "unit": "bit",
        "hint": "Both must be true.",
        "why": "A missing enable blocks operation.",
        "id": "9-5"
      },
      {
        "concept": "feedback",
        "prompt": "An arm misses its target under load. Which observation best closes the loop?",
        "answer": 1,
        "unit": "",
        "hint": "You need measured state.",
        "why": "Encoder feedback lets the controller compare measured angle with the target.",
        "choices": [
          "Only the requested angle",
          "Measured joint angles",
          "Only battery colour"
        ],
        "id": "9-6"
      }
    ],
    "mission": "Move a ≥ 2 kg payload to (0.80, 0.60 m) within 8 cm; keep shoulder torque ≤ 20 N·m. Use the waypoint recorder to pick at the low marker, move above the obstacle, and place at the target. Recorded segments are checked against the rectangular obstacle.",
    "applications": [
      "Industrial robots plan in joint space and Cartesian space.",
      "A crane boom needs less torque when its load is closer to the pivot.",
      "Robot payload ratings depend on reach, acceleration and tool mass."
    ],
    "assumptions": "Planar two rigid links, 0.8 and 0.6 m. Static payload-only shoulder torque, massless links. Waypoint collision check samples straight joint-space segments; end-effector obstacle check only, no whole-link swept-volume analysis or dynamics.",
    "solution": {
      "shoulder": 0,
      "elbow": 90,
      "payload": 2
    },
    "advanced": {
      "concept": "kinematics",
      "prompt": "Advanced: target distance 1 m. cos elbow = (d²−0.8²−0.6²)/(2·0.8·0.6). Value?",
      "answer": 0,
      "unit": "",
      "hint": "Substitute the squared lengths.",
      "why": "The elbow magnitude is 90°, with two possible branches.",
      "id": "9-advanced"
    },
    "source": [
      "https://hades.mech.northwestern.edu/index.php/Modern_Robotics"
    ]
  },
  {
    "day": 10,
    "title": "Energy in a box",
    "discipline": "Energy",
    "icon": "▥",
    "mystery": "Two battery packs have the same ampere-hours. Why can one run a device for twice as long?",
    "concepts": [
      {
        "name": "Chemical energy becomes electrical work",
        "text": "Ions move through electrolyte while electrons take the external circuit. During charge the charger drives the reaction in reverse."
      },
      {
        "name": "Capacity is charge, not energy",
        "text": "Ampere-hours measure charge. Multiply by nominal voltage to estimate watt-hours; a high-voltage pack with the same Ah stores more energy."
      },
      {
        "name": "Series versus parallel",
        "text": "Series adds voltages while Ah stays fixed. Parallel adds Ah at the same voltage and shares load current between cells."
      },
      {
        "name": "Power limits can beat energy limits",
        "text": "A pack may store enough Wh but demand too much current per cell. Voltage sag, heating and protection can interrupt operation."
      },
      {
        "name": "Useful energy has reserves",
        "text": "This model uses 80% of nominal energy to represent a reserve and derating. Runtime is usable Wh divided by steady load watts."
      }
    ],
    "equation": "Vpack = Ns·3.6 · Ahpack = Np·3 · E = V·Ah · t = 0.8E/P · Icell = P/(V·Np)",
    "defaults": {
      "series": 4,
      "parallel": 1,
      "load": 60,
      "mode": 0
    },
    "controls": [
      {
        "key": "series",
        "label": "Cells in series",
        "unit": "S",
        "min": 1,
        "max": 8,
        "step": 1
      },
      {
        "key": "parallel",
        "label": "Parallel strings",
        "unit": "P",
        "min": 1,
        "max": 5,
        "step": 1
      },
      {
        "key": "load",
        "label": "Device load",
        "unit": "W",
        "min": 20,
        "max": 150,
        "step": 10
      },
      {
        "key": "mode",
        "label": "Energy direction",
        "unit": "",
        "min": 0,
        "max": 1,
        "step": 1,
        "options": [
          "Discharge",
          "Charge (illustration)"
        ]
      }
    ],
    "experiments": [
      {
        "title": "Add voltage",
        "task": "Set series count to 6. Observe voltage and energy at unchanged Ah.",
        "key": "series",
        "target": 6,
        "explain": "Each series cell adds 3.6 nominal volts; current remains common through a string."
      },
      {
        "title": "Share current",
        "task": "Set parallel strings to 3. Compare runtime and current per cell.",
        "key": "parallel",
        "target": 3,
        "explain": "Parallel strings triple Ah and energy, and divide total current between three paths."
      },
      {
        "title": "Demand more power",
        "task": "Set load to 120 W. Check runtime and per-cell current.",
        "key": "load",
        "target": 120,
        "explain": "Twice the load approximately halves runtime in this constant-voltage model; real high-current losses can make it worse."
      }
    ],
    "questions": [
      {
        "concept": "battery-energy",
        "prompt": "Predict: 10 Ah at 24 V stores…",
        "answer": 240,
        "unit": "Wh",
        "hint": "V × Ah.",
        "why": "The voltage matters as much as the charge capacity.",
        "id": "10-0"
      },
      {
        "concept": "series-parallel",
        "prompt": "Predict: double parallel strings at fixed series count. Voltage multiplier?",
        "answer": 1,
        "unit": "×",
        "hint": "Parallel adds charge capacity.",
        "why": "Voltage stays fixed while energy and current capacity rise.",
        "id": "10-1"
      },
      {
        "concept": "battery-energy",
        "prompt": "Six 3.6 V cells in series, two strings, 3 Ah/cell. Nominal energy?",
        "answer": 129.6,
        "unit": "Wh",
        "hint": "21.6 V × 6 Ah.",
        "why": "There are twelve cells, each storing 10.8 Wh.",
        "id": "10-2"
      },
      {
        "concept": "runtime",
        "prompt": "Usable 120 Wh at 60 W gives runtime…",
        "answer": 2,
        "unit": "h",
        "hint": "Energy / power.",
        "why": "This assumes a steady load and ignores voltage sag.",
        "id": "10-3"
      },
      {
        "concept": "cell-current",
        "prompt": "60 W at 20 V with three parallel strings. Each cell current?",
        "answer": 1,
        "unit": "A",
        "hint": "Total current 3 A divided by 3.",
        "why": "Each series cell in a string carries that string current.",
        "id": "10-4"
      },
      {
        "concept": "power",
        "prompt": "Recall heat pump: 6 kW heat at COP 3 needs electricity…",
        "answer": 2,
        "unit": "kW",
        "hint": "Divide by COP.",
        "why": "A battery can power a heat pump, but output heat includes environmental energy.",
        "id": "10-5"
      },
      {
        "concept": "battery-safety",
        "prompt": "Enough Wh but load keeps tripping protection. Most useful next check?",
        "answer": 0,
        "unit": "",
        "hint": "Stored energy does not guarantee delivery rate.",
        "why": "Check per-cell current, temperature, voltage sag and protection limits.",
        "choices": [
          "Current and power limits",
          "Only ampere-hours",
          "Only number of lessons completed"
        ],
        "id": "10-6"
      }
    ],
    "mission": "Build a nominal 18–22 V pack for a ≥ 60 W device, running ≥ 2 h. Keep pack mass ≤ 0.9 kg and each cell at ≤ 3 A. Cells are 3.6 V, 3 Ah and 48 g; only 80% energy is usable.",
    "applications": [
      "Power tools need high discharge capability as well as capacity.",
      "EV pack voltage changes current for a given motor power.",
      "A power bank’s advertised Ah is often stated at cell voltage, not USB output voltage."
    ],
    "assumptions": "Constant nominal 3.6 V, 3 Ah, 48 g cells; equal current sharing, 80% usable energy, no BMS or enclosure mass. Charge mode reverses the schematic arrows only; no charge curve. No electrochemical, temperature, ageing or thermal-runaway simulation.",
    "solution": {
      "series": 6,
      "parallel": 3,
      "load": 60,
      "mode": 0
    },
    "advanced": {
      "concept": "cell-current",
      "prompt": "Advanced: 108 W, 21.6 V pack, two parallel strings. Per-cell current?",
      "answer": 2.5,
      "unit": "A",
      "hint": "108/21.6/2.",
      "why": "Series count changes voltage; parallel count changes sharing.",
      "id": "10-advanced"
    },
    "source": [
      "https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power",
      "https://www.anl.gov/science-101/batteries"
    ]
  },
  {
    "day": 11,
    "title": "When buildings resonate",
    "discipline": "Civil",
    "icon": "≋",
    "mystery": "A stiff building can move less in one earthquake and accelerate more in another. How?",
    "concepts": [
      {
        "name": "Every structure has a rhythm",
        "text": "A mass and spring has natural frequency fn = √(k/m)/(2π). Stiffness raises it; mass lowers it."
      },
      {
        "name": "Resonance amplifies response",
        "text": "Periodic ground motion near the natural frequency can build large oscillations. Excitation frequency matters as well as intensity."
      },
      {
        "name": "Damping removes energy",
        "text": "A damper dissipates energy over each cycle. It limits resonance but does not guarantee low acceleration at every frequency."
      },
      {
        "name": "Isolation changes the system",
        "text": "A flexible base shifts the effective natural frequency downward. That can reduce transmitted acceleration while requiring displacement space."
      },
      {
        "name": "Drift and acceleration differ",
        "text": "Relative motion strains structure and joints; absolute floor acceleration affects people and equipment. Optimise both, not just the visible sway."
      }
    ],
    "equation": "ωn = √(k/m) · r = ω/ωn · Xrel = ag/[ωn²√((1−r²)²+(2ζr)²)]",
    "defaults": {
      "stiffness": 4,
      "frequency": 1,
      "damping": 5,
      "isolation": 0,
      "accel": 1
    },
    "controls": [
      {
        "key": "stiffness",
        "label": "Effective stiffness",
        "unit": "MN/m",
        "min": 1,
        "max": 10,
        "step": 0.5
      },
      {
        "key": "frequency",
        "label": "Ground frequency",
        "unit": "Hz",
        "min": 0.3,
        "max": 3,
        "step": 0.1
      },
      {
        "key": "damping",
        "label": "Damping ratio",
        "unit": "%",
        "min": 2,
        "max": 40,
        "step": 2
      },
      {
        "key": "isolation",
        "label": "Base isolation",
        "unit": "",
        "min": 0,
        "max": 1,
        "step": 1,
        "options": [
          "Off",
          "On (k × 0.15)"
        ]
      },
      {
        "key": "accel",
        "label": "Ground acceleration",
        "unit": "m/s²",
        "min": 0.5,
        "max": 2,
        "step": 0.1
      }
    ],
    "experiments": [
      {
        "title": "Find resonance",
        "task": "Set ground frequency to 1 Hz with the initial stiffness. Observe response.",
        "key": "frequency",
        "target": 1,
        "explain": "The 100,000 kg, 4 MN/m structure has fn ≈ 1.01 Hz, so 1 Hz is near resonance."
      },
      {
        "title": "Dissipate the oscillation",
        "task": "Raise damping to 30%. Compare drift and floor acceleration near resonance.",
        "key": "damping",
        "target": 30,
        "explain": "Damping sharply limits the resonance peak; it is not equivalent to adding stiffness."
      },
      {
        "title": "Move the resonance",
        "task": "Enable isolation. Compare natural frequency, floor acceleration and drift.",
        "key": "isolation",
        "target": 1,
        "explain": "A softer support shifts the natural frequency; the isolator needs room to move."
      }
    ],
    "questions": [
      {
        "concept": "resonance",
        "prompt": "Predict: quadruple stiffness at fixed mass. Natural frequency multiplier?",
        "answer": 2,
        "unit": "×",
        "hint": "Frequency scales with √k.",
        "why": "The square root makes the dependence nonlinear.",
        "id": "11-0"
      },
      {
        "concept": "damping",
        "prompt": "Predict near resonance: more damping generally…",
        "answer": 0,
        "unit": "",
        "hint": "Energy is dissipated each cycle.",
        "why": "It reduces the resonance peak, though trade-offs remain away from resonance.",
        "choices": [
          "Reduces the peak",
          "Eliminates ground motion",
          "Always raises the peak"
        ],
        "id": "11-1"
      },
      {
        "concept": "frequency",
        "prompt": "k=4 MN/m, m=100,000 kg. Natural frequency?",
        "answer": 1.0066,
        "unit": "Hz",
        "hint": "√40 divided by 2π.",
        "why": "Units of √(k/m) are radians per second.",
        "tolerance": 0.02,
        "id": "11-2"
      },
      {
        "concept": "resonance",
        "prompt": "At resonance, denominator factor is 2ζ. ζ=0.05 gives amplification approximately…",
        "answer": 10,
        "unit": "×",
        "hint": "1/(2×0.05).",
        "why": "Low damping can produce large response.",
        "id": "11-3"
      },
      {
        "concept": "stiffness",
        "prompt": "Double mass at fixed k. Frequency multiplier?",
        "answer": 0.7071,
        "unit": "×",
        "hint": "1/√2.",
        "why": "Heavier is not always more stable dynamically.",
        "tolerance": 0.01,
        "id": "11-4"
      },
      {
        "concept": "stress",
        "prompt": "Recall bridge: double axial area at fixed force. Stress multiplier?",
        "answer": 0.5,
        "unit": "×",
        "hint": "σ = N/A.",
        "why": "Strength and vibration performance are different checks.",
        "id": "11-5"
      },
      {
        "concept": "isolation",
        "prompt": "An isolated building has low acceleration but large base movement. What is needed?",
        "answer": 1,
        "unit": "",
        "hint": "Movement must be accommodated.",
        "why": "Clearance, flexible services and displacement capacity are essential.",
        "choices": [
          "Remove all damping",
          "Provide displacement allowance",
          "Ignore the base"
        ],
        "id": "11-6"
      }
    ],
    "mission": "At ground acceleration ≥ 1 m/s², keep relative displacement ≤ 80 mm and absolute floor acceleration ≤ 2 m/s². Test at 0.5, 1 and 2 Hz; submit the same design under all three scenarios to complete the mission.",
    "applications": [
      "Base isolators protect some hospitals and emergency facilities.",
      "Tuned mass dampers target particular vibration modes.",
      "Equipment anchorage must consider acceleration even when the frame survives."
    ],
    "assumptions": "Steady-state linear single-degree-of-freedom base excitation, 100,000 kg lumped mass. Isolation reduces effective stiffness to 15%; not a real two-degree isolation system. Animation is qualitative. No real earthquake records, nonlinear yielding, multimode response or structural safety assessment.",
    "solution": {
      "stiffness": 2,
      "frequency": 1,
      "damping": 30,
      "isolation": 0,
      "accel": 1
    },
    "advanced": {
      "concept": "resonance",
      "prompt": "Advanced: at resonance, raising damping from 5% to 20% changes relative amplitude to what fraction?",
      "answer": 0.25,
      "unit": "×",
      "hint": "At r=1, amplitude scales as 1/ζ.",
      "why": "Fourfold damping means one quarter of resonant relative motion.",
      "id": "11-advanced"
    },
    "source": [
      "https://eng.libretexts.org/Bookshelves/Introductory_Engineering/Mechatronics%3A_Fundamentals_Design_Integration_and_Validation_(Zhu)/02%3A_Mechatronic_System_Modeling/2.02%3A_Mechanical_System_Modeling"
    ]
  },
  {
    "day": 12,
    "title": "Inside a tiny processor",
    "discipline": "Computer",
    "icon": "▣",
    "mystery": "A processor only manipulates bits. How can that become a useful program?",
    "concepts": [
      {
        "name": "Bits encode values",
        "text": "An unsigned 8-bit register stores 0–255. Bit positions have weights 1,2,4,8…; the same bits could represent instructions under a different interpretation."
      },
      {
        "name": "Gates compose arithmetic",
        "text": "Transistor switches form logic gates. Gates combine into adders and multiplexers; an ALU performs operations on register values."
      },
      {
        "name": "State makes computation useful",
        "text": "Registers hold the current value between clock edges. Memory stores instructions and data, while the program counter identifies the next instruction."
      },
      {
        "name": "Fetch, decode, execute",
        "text": "The processor reads an instruction, identifies its operation and operands, then updates state. Our virtual machine exposes each phase explicitly."
      },
      {
        "name": "Overflow is an architectural choice",
        "text": "An 8-bit result wraps modulo 256 here, with a visible overflow flag. Software must understand the machine representation."
      }
    ],
    "equation": "8-bit unsigned range = 0…255 · result = (LOAD + ADD) × MUL · stored result = result mod 256",
    "defaults": {
      "initial": 7,
      "add": 2,
      "multiply": 2
    },
    "controls": [
      {
        "key": "initial",
        "label": "LOAD immediate",
        "unit": "",
        "min": 0,
        "max": 31,
        "step": 1
      },
      {
        "key": "add",
        "label": "ADD immediate",
        "unit": "",
        "min": 0,
        "max": 31,
        "step": 1
      },
      {
        "key": "multiply",
        "label": "MUL immediate",
        "unit": "",
        "min": 1,
        "max": 12,
        "step": 1
      }
    ],
    "experiments": [
      {
        "title": "Edit a program",
        "task": "Set ADD to 5. Reset the processor and step through fetch, decode and execute.",
        "key": "add",
        "target": 5,
        "explain": "Only execute changes the register. A clocked machine preserves state between updates."
      },
      {
        "title": "Compose operations",
        "task": "Set MUL to 3. Compare the new output with adding after multiplication.",
        "key": "multiply",
        "target": 3,
        "explain": "Instruction order matters: (7+5)×3 differs from 7+(5×3)."
      },
      {
        "title": "Watch finite width",
        "task": "Set LOAD to 31 and try high ADD and MUL values. Inspect the overflow flag.",
        "key": "initial",
        "target": 31,
        "explain": "A register cannot grow another bit automatically; wraparound must be handled."
      }
    ],
    "questions": [
      {
        "concept": "binary",
        "prompt": "Predict: binary 00001010 is decimal…",
        "answer": 10,
        "unit": "",
        "hint": "Weights 8 and 2 are set.",
        "why": "Binary is positional notation, just with base 2.",
        "id": "12-0"
      },
      {
        "concept": "overflow",
        "prompt": "Predict: unsigned 8-bit 250+10 stored modulo 256 gives…",
        "answer": 4,
        "unit": "",
        "hint": "Subtract 256 from 260.",
        "why": "The extra bit is represented by a carry or overflow mechanism, not a ninth register bit here.",
        "id": "12-1"
      },
      {
        "concept": "processor",
        "prompt": "LOAD 7; ADD 5; MUL 3. Final register?",
        "answer": 36,
        "unit": "",
        "hint": "Execute in order.",
        "why": "Registers preserve intermediate state: 7,12,36.",
        "id": "12-2"
      },
      {
        "concept": "binary",
        "prompt": "Largest unsigned 8-bit value?",
        "answer": 255,
        "unit": "",
        "hint": "2⁸−1.",
        "why": "Zero occupies one of the 256 possible patterns.",
        "id": "12-3"
      },
      {
        "concept": "cycles",
        "prompt": "Nine single-phase ticks at 3 ticks per instruction execute…",
        "answer": 3,
        "unit": "instructions",
        "hint": "Fetch, decode, execute.",
        "why": "This is our educational machine; real CPUs may pipeline or use multiple cycles.",
        "id": "12-4"
      },
      {
        "concept": "logic",
        "prompt": "Recall transistor logic: OR at inputs 0,1 gives…",
        "answer": 1,
        "unit": "bit",
        "hint": "Either true input is sufficient.",
        "why": "A gate is combinational; a register stores its output over time.",
        "id": "12-5"
      },
      {
        "concept": "processor",
        "prompt": "Which component keeps track of the next instruction?",
        "answer": 1,
        "unit": "",
        "hint": "It is state, not the arithmetic unit.",
        "why": "The program counter indexes instruction memory.",
        "choices": [
          "ALU",
          "Program counter",
          "Load resistor"
        ],
        "id": "12-6"
      }
    ],
    "mission": "Program (7 + 5) × 3 using LOAD, ADD and MUL. Then use Step to execute all nine phases and demonstrate a final register of 36 without overflow. Try a different program afterward to explore the 8-bit boundary.",
    "applications": [
      "Embedded controllers execute small instruction sequences to operate hardware.",
      "Overflow matters in counters, timers and financial calculations.",
      "Pipelining improves throughput but introduces dependencies and hazards."
    ],
    "assumptions": "Toy 8-bit unsigned register machine, three instructions, three explicit phases per instruction; not a transistor-level CPU, real instruction set or timing model. MUL is a single educational instruction. Program settings determine expected result; stepping shows actual register transitions.",
    "solution": {
      "initial": 7,
      "add": 5,
      "multiply": 3
    },
    "advanced": {
      "concept": "binary",
      "prompt": "Advanced: binary 101101 has decimal value…",
      "answer": 45,
      "unit": "",
      "hint": "32+8+4+1.",
      "why": "Bits are weighted powers of two.",
      "id": "12-advanced"
    },
    "source": [
      "https://www.nand2tetris.org/course"
    ]
  },
  {
    "day": 13,
    "title": "A bank that stays online",
    "discipline": "Systems",
    "icon": "⌘",
    "mystery": "You add another application server, yet a database outage still takes the bank down. What did redundancy actually buy?",
    "concepts": [
      {
        "name": "Draw the dependency graph",
        "text": "A request needs routing, application capacity and a working data path. Redundant apps cannot repair a single shared database or shared dependency."
      },
      {
        "name": "Capacity is not availability",
        "text": "Servers may be alive yet unable to serve a traffic spike. N+1 means enough capacity remains after losing a node, not merely having two nodes."
      },
      {
        "name": "Independent failures are an assumption",
        "text": "Parallel availability 1−(1−A)ⁿ assumes independent failures and successful failover. Shared regions, credentials or deployments can correlate failures."
      },
      {
        "name": "Latency rises before collapse",
        "text": "As utilisation approaches saturation, queues grow. Our monotonic latency proxy illustrates this pressure; it is not measured production latency."
      },
      {
        "name": "Failover has operational details",
        "text": "A replica needs promotion, consistency policy and tested recovery. The sandbox assumes immediate failover so you can first reason about topology."
      }
    ],
    "equation": "Capacity = live servers × 200 req/s · Aseries = ∏Ai · Aparallel = 1−∏(1−Ai)",
    "defaults": {
      "servers": 2,
      "failed": 0,
      "traffic": 400,
      "db": 1,
      "replica": 0,
      "lb": 1,
      "duallb": 0,
      "shared": 1,
      "dependency": 1
    },
    "controls": [
      {
        "key": "servers",
        "label": "Application servers",
        "unit": "",
        "min": 1,
        "max": 5,
        "step": 1
      },
      {
        "key": "failed",
        "label": "Failed app nodes",
        "unit": "",
        "min": 0,
        "max": 2,
        "step": 1
      },
      {
        "key": "traffic",
        "label": "Incoming traffic",
        "unit": "req/s",
        "min": 100,
        "max": 800,
        "step": 50
      },
      {
        "key": "db",
        "label": "Primary database",
        "unit": "",
        "min": 0,
        "max": 1,
        "step": 1,
        "options": [
          "Failed",
          "Online"
        ]
      },
      {
        "key": "replica",
        "label": "Replica / automatic failover",
        "unit": "",
        "min": 0,
        "max": 1,
        "step": 1,
        "options": [
          "Absent",
          "Present"
        ]
      },
      {
        "key": "lb",
        "label": "Primary load balancer",
        "unit": "",
        "min": 0,
        "max": 1,
        "step": 1,
        "options": [
          "Failed",
          "Online"
        ]
      },
      {
        "key": "duallb",
        "label": "Redundant load balancer",
        "unit": "",
        "min": 0,
        "max": 1,
        "step": 1,
        "options": [
          "Absent",
          "Present"
        ]
      },
      {
        "key": "shared",
        "label": "Shared dependency",
        "unit": "",
        "min": 0,
        "max": 1,
        "step": 1,
        "options": [
          "Removed / isolated",
          "Required"
        ]
      },
      {
        "key": "dependency",
        "label": "Dependency health",
        "unit": "",
        "min": 0,
        "max": 1,
        "step": 1,
        "options": [
          "Failed",
          "Online"
        ]
      }
    ],
    "experiments": [
      {
        "title": "Inject an application failure",
        "task": "Fail one app node. Observe served traffic and response time.",
        "key": "failed",
        "target": 1,
        "explain": "Two servers were sufficient normally, but not after one failed. Redundancy must include capacity headroom."
      },
      {
        "title": "Break the database",
        "task": "Set primary database to Failed. Then add a replica and compare.",
        "key": "db",
        "target": 0,
        "explain": "Application redundancy cannot bypass a required failed database. A working data failover path is separate."
      },
      {
        "title": "Discover a shared fate",
        "task": "Fail the shared dependency. Observe how otherwise redundant components behave.",
        "key": "dependency",
        "target": 0,
        "explain": "A shared dependency can defeat apparent redundancy; isolation or graceful degradation changes the graph."
      },
      {
        "title": "Test the entrance",
        "task": "Fail the primary load balancer. Add a redundant balancer if necessary.",
        "key": "lb",
        "target": 0,
        "explain": "An entrance with one failure point can make every healthy backend inaccessible."
      }
    ],
    "questions": [
      {
        "concept": "capacity",
        "prompt": "Predict: three 200 req/s nodes, one fails. Remaining capacity?",
        "answer": 400,
        "unit": "req/s",
        "hint": "Count live nodes.",
        "why": "N+1 is meaningful only relative to the traffic requirement.",
        "id": "13-0"
      },
      {
        "concept": "shared-failure",
        "prompt": "Predict: redundant apps, one required DB with no replica, DB fails. Served requests?",
        "answer": 0,
        "unit": "%",
        "hint": "Every request still depends on the DB.",
        "why": "Redundancy must cover the full critical path.",
        "id": "13-1"
      },
      {
        "concept": "availability",
        "prompt": "Two independent 99% nodes in parallel. Combined availability?",
        "answer": 99.99,
        "unit": "%",
        "hint": "1−0.01².",
        "why": "Correlated failures and failover faults break this result.",
        "tolerance": 0.001,
        "id": "13-2"
      },
      {
        "concept": "availability",
        "prompt": "Two required independent 99% services in series. Combined availability?",
        "answer": 98.01,
        "unit": "%",
        "hint": "0.99×0.99.",
        "why": "Adding required dependencies reduces end-to-end availability.",
        "tolerance": 0.01,
        "id": "13-3"
      },
      {
        "concept": "capacity",
        "prompt": "To handle 600 req/s after one 200 req/s node fails, node count needed?",
        "answer": 4,
        "unit": "",
        "hint": "Three must remain live.",
        "why": "Four nodes provide one-node capacity redundancy.",
        "id": "13-4"
      },
      {
        "concept": "power",
        "prompt": "Recall batteries: 120 Wh usable at 40 W gives…",
        "answer": 3,
        "unit": "h",
        "hint": "Energy divided by power.",
        "why": "Capacity headroom is a common design pattern across domains.",
        "id": "13-5"
      },
      {
        "concept": "latency",
        "prompt": "All requests succeed but p99 latency spikes. Best next investigation?",
        "answer": 1,
        "unit": "",
        "hint": "Success rate alone misses queueing.",
        "why": "Inspect utilisation, queues and dependency latency before adding redundant copies blindly.",
        "choices": [
          "Only monthly uptime",
          "Capacity and queues on the request path",
          "Only app colour"
        ],
        "id": "13-6"
      }
    ],
    "mission": "Build a bank service for ≥ 400 req/s. Survive an app-node failure, a primary DB failure and a primary load-balancer failure together. Serve 100% within the ≤ 200 ms proxy, remove shared dependency risk, and stay ≤ €600/month. Then test a traffic spike and explain the new bottleneck.",
    "applications": [
      "Banking platforms must distinguish availability, correctness and recovery objectives.",
      "Multi-region architectures can still share identity, deployment or control-plane dependencies.",
      "An SLA should include observed failures and latency, not only theoretical component uptime."
    ],
    "assumptions": "Each app provides a fixed 200 req/s. Instant, perfect replica/LB failover; no replication lag, data loss, network partitions or consistency analysis. Latency = 40+20/(1−utilisation), capped near saturation; qualitative queueing proxy, not an M/M/1 fit. Theoretical availability assumes independent failures; fault-injected served traffic is a different metric.",
    "solution": {
      "servers": 4,
      "failed": 1,
      "traffic": 400,
      "db": 0,
      "replica": 1,
      "lb": 0,
      "duallb": 1,
      "shared": 0,
      "dependency": 0
    },
    "advanced": {
      "concept": "availability",
      "prompt": "Advanced: a 99.9% single shared dependency permits how many downtime minutes in a 30-day month?",
      "answer": 43.2,
      "unit": "min",
      "hint": "30×24×60×0.001.",
      "why": "A tiny unavailable fraction can still be material.",
      "id": "13-advanced"
    },
    "source": [
      "https://sre.google/sre-book/availability-table/",
      "https://sre.google/sre-book/handling-overload/"
    ]
  },
  {
    "day": 14,
    "title": "The autonomous rescue",
    "discipline": "Integration",
    "icon": "◈",
    "mystery": "A rescue robot can lift the object in a bench test. Can it reach the site, stay stable and return on its battery?",
    "concepts": [
      {
        "name": "Write a mission energy budget",
        "text": "Add electrical demands over mission time. A lifting energy term is small here compared with running motors and controllers for fifteen minutes."
      },
      {
        "name": "Choose a feasible transmission",
        "text": "Wheel force and speed compete through gearing. Motor power, efficiency and drum/wheel radius bound the available combination."
      },
      {
        "name": "Stability is a moment balance",
        "text": "A payload on an extended arm can overturn the base. Increasing counter-moment improves stability but raises cost and can add mass in real machines."
      },
      {
        "name": "Autonomy needs fault handling",
        "text": "A redundant controller can preserve command capability in this simplified model; shared power or software would still be common failure modes."
      },
      {
        "name": "Optimisation is constrained",
        "text": "First meet every requirement. Then reduce cost, improve energy reserve or increase margin, explaining what became worse in exchange."
      }
    ],
    "equation": "Eusable = Ns Np·3.6·3·0.8 Wh · Eused = Pelec t + mgh/η · Fwheel = τRη/r",
    "defaults": {
      "series": 4,
      "parallel": 1,
      "motor": 100,
      "ratio": 10,
      "payload": 5,
      "base": 0.1,
      "redundancy": 0
    },
    "controls": [
      {
        "key": "series",
        "label": "Battery series cells",
        "unit": "S",
        "min": 3,
        "max": 7,
        "step": 1
      },
      {
        "key": "parallel",
        "label": "Parallel strings",
        "unit": "P",
        "min": 1,
        "max": 4,
        "step": 1
      },
      {
        "key": "motor",
        "label": "Motor mechanical rating",
        "unit": "W",
        "min": 50,
        "max": 250,
        "step": 25
      },
      {
        "key": "ratio",
        "label": "Gear reduction",
        "unit": "×",
        "min": 5,
        "max": 35,
        "step": 1
      },
      {
        "key": "payload",
        "label": "Rescue payload",
        "unit": "kg",
        "min": 3,
        "max": 8,
        "step": 0.5
      },
      {
        "key": "base",
        "label": "Stability lever",
        "unit": "m",
        "min": 0.1,
        "max": 0.4,
        "step": 0.05
      },
      {
        "key": "redundancy",
        "label": "Controller redundancy",
        "unit": "",
        "min": 0,
        "max": 1,
        "step": 1,
        "options": [
          "Single",
          "Redundant"
        ]
      }
    ],
    "experiments": [
      {
        "title": "Start with the battery",
        "task": "Set series cells to 6. Predict nominal voltage and usable Wh before reading.",
        "key": "series",
        "target": 6,
        "explain": "A 6S pack is nominally 21.6 V; a parallel string adds energy without changing bus voltage."
      },
      {
        "title": "Trade mobility against force",
        "task": "Set reduction to 20. Compare wheel-force capacity and speed.",
        "key": "ratio",
        "target": 20,
        "explain": "A more capable static lift does not automatically produce a faster rescue."
      },
      {
        "title": "Protect the mission",
        "task": "Enable controller redundancy. Compare energy consumption and cost.",
        "key": "redundancy",
        "target": 1,
        "explain": "A redundant controller costs both energy and money. Its value appears during faults."
      },
      {
        "title": "Check overturning",
        "task": "Set stability lever to 0.2 m and compare moment margin.",
        "key": "base",
        "target": 0.2,
        "explain": "Our restoring moment is 40 N times lever; payload overturning moment uses 0.6 N·m per kilogram."
      }
    ],
    "questions": [
      {
        "concept": "battery-energy",
        "prompt": "Predict: 6S2P, 3.6 V / 3 Ah cells. Nominal energy?",
        "answer": 129.6,
        "unit": "Wh",
        "hint": "12 cells × 10.8 Wh.",
        "why": "Usable energy is lower after the 80% factor.",
        "id": "14-0"
      },
      {
        "concept": "torque",
        "prompt": "Predict: double gear reduction at constant motor power. Wheel speed multiplier?",
        "answer": 0.5,
        "unit": "×",
        "hint": "Output angular speed is input/reduction.",
        "why": "Torque rises, but the mission takes longer if travel is speed-limited.",
        "id": "14-1"
      },
      {
        "concept": "runtime",
        "prompt": "A 150 W electrical demand over 15 minutes consumes…",
        "answer": 37.5,
        "unit": "Wh",
        "hint": "15 minutes = 0.25 hours.",
        "why": "Use consistent time units.",
        "id": "14-2"
      },
      {
        "concept": "stability",
        "prompt": "Restoring 40 N at 0.2 m; overturning 3 N·m. Net moment margin?",
        "answer": 5,
        "unit": "N·m",
        "hint": "40×0.2−3.",
        "why": "Positive moment margin is only a static proxy.",
        "id": "14-3"
      },
      {
        "concept": "efficiency",
        "prompt": "A 5 kg payload raised 1 m gains…",
        "answer": 49.05,
        "unit": "J",
        "hint": "mgh.",
        "why": "This is much smaller than prolonged drivetrain electrical consumption.",
        "id": "14-4"
      },
      {
        "concept": "kinematics",
        "prompt": "Recall robot: 2 kg at 0.8 m horizontal reach needs shoulder torque…",
        "answer": 15.696,
        "unit": "N·m",
        "hint": "mgx.",
        "why": "Arm reach changes stability and actuator loading.",
        "id": "14-5"
      },
      {
        "concept": "availability",
        "prompt": "Recall systems: two copies sharing one failed battery are…",
        "answer": 1,
        "unit": "",
        "hint": "Trace the power dependency.",
        "why": "Redundant compute does not provide power redundancy.",
        "choices": [
          "Fully independent",
          "Subject to a common failure",
          "Guaranteed available"
        ],
        "id": "14-6"
      },
      {
        "concept": "dynamic-pressure",
        "prompt": "Recall flight: doubling airspeed at fixed lift coefficient multiplies lift by…",
        "answer": 4,
        "unit": "×",
        "hint": "Use v².",
        "why": "Scaling laws recur across engineering.",
        "id": "14-7"
      },
      {
        "concept": "system-design",
        "prompt": "The cheapest valid robot has almost no energy reserve. Best next step?",
        "answer": 0,
        "unit": "",
        "hint": "Test changed conditions.",
        "why": "Sensitivity testing shows which constraints fail first and what margin is worth buying.",
        "choices": [
          "Stress-test load, energy and failure assumptions",
          "Assume nominal estimates are exact",
          "Remove all interlocks"
        ],
        "id": "14-8"
      }
    ],
    "mission": "Design a simplified rescue robot: 5 kg payload with 20% force margin, ≥ 0.15 m/s motion, fifteen-minute energy budget, ≥ 2 N·m static stability margin, redundant control, nominal 18–22 V bus, battery ≤ 1 kg and total cost ≤ €600. Submit a valid design, then improve one metric and record a second trial. Compare reserve, cost and stability rather than maximising one number.",
    "applications": [
      "Disaster-response robots need energy and communication margins in unfamiliar terrain.",
      "A warehouse robot trades payload and acceleration against battery life.",
      "System redundancy is valuable only when shared dependencies are understood."
    ],
    "assumptions": "Integrated educational proxy: motor runs at selected rating for 15 minutes, fixed 1,500 rpm, 80% gearing and 85% motor efficiency. Wheel-force proxy represents lifting capacity, not a complete arm mechanism; wheel radius 0.04 m. Stability uses fixed 40 N restoring force and payload moment 0.6 N·m/kg. No terrain, traction, localisation, dynamic arm trajectory or autonomous navigation model. Costs are synthetic.",
    "solution": {
      "series": 6,
      "parallel": 2,
      "motor": 100,
      "ratio": 15,
      "payload": 5,
      "base": 0.2,
      "redundancy": 1
    },
    "advanced": {
      "concept": "runtime",
      "prompt": "Advanced: usable 103.68 Wh, demand 142.65 W. Runtime?",
      "answer": 0.7268,
      "unit": "h",
      "hint": "Divide energy by power.",
      "why": "This margin must still cover uncertain loads and ageing.",
      "tolerance": 0.01,
      "id": "14-advanced"
    },
    "source": [
      "https://openstax.org/books/university-physics-volume-1/pages/10-8-work-and-power-for-rotational-motion",
      "https://hades.mech.northwestern.edu/index.php/Modern_Robotics",
      "https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power"
    ]
  }
];
