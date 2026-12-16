# Scientific reference register

Reviewed 16 December 2026. Educational text and examples are original. Sources support the governing principles; exercise-specific limits, costs and simplified coefficients are authored assumptions, not facts taken from these sources. No external engineering expert has signed off the application.

| Lessons | Primary/educational source | Supports |
|---|---|---|
| 11 | [Engineering LibreTexts, Mechanical System Modeling (Zhu)](https://eng.libretexts.org/Bookshelves/Introductory_Engineering/Mechatronics%3A_Fundamentals_Design_Integration_and_Validation_(Zhu)/02%3A_Mechatronic_System_Modeling/2.02%3A_Mechanical_System_Modeling) | Mass–spring–damper equations and base excitation. The app uses a linear SDOF harmonic response, not a complete earthquake simulator. |
| 9, 14 | [Lynch & Park, Modern Robotics, Northwestern University](https://hades.mech.northwestern.edu/index.php/Modern_Robotics) | Planar forward/inverse kinematics, workspace and static loading principles. |
| 4 | [OpenStax Physics §12.4](https://openstax.org/books/physics/pages/12-4-applications-of-thermodynamics-heat-engines-heat-pumps-and-refrigerators) | Heat-pump energy balance, cycle components and COP. Practical Carnot fraction is a declared model choice. |
| 1, 7, 14 | [OpenStax University Physics 1 §10.8](https://openstax.org/books/university-physics-volume-1/pages/10-8-work-and-power-for-rotational-motion) | Rotational work, angular velocity and power; conservation-law checks. |
| 3 | [OpenStax University Physics 1 §12.2](https://openstax.org/books/university-physics-volume-1/pages/12-2-examples-of-static-equilibrium) | Static force and moment equilibrium. The chord envelope and material proxies are derived exercise assumptions. |
| 5, 7 | [OpenStax University Physics 1 §14.3](https://openstax.org/books/university-physics-volume-1/pages/14-3-pascals-principle-and-hydraulics) | Pressure transmission and piston force/displacement relationship. |
| 2, 6, 7, 10, 14 | [OpenStax University Physics 2 §9.5](https://openstax.org/books/university-physics-volume-2/pages/9-5-electrical-energy-and-power) | Electrical power and resistive heating. Ideal circuit topology calculations use Ohm and Kirchhoff laws. |
| 13 | [Google SRE, Availability Table](https://sre.google/sre-book/availability-table/) | Downtime budgets and the distinction between time-based and request-based availability. |
| 13 | [Google SRE, Handling Overload](https://sre.google/sre-book/handling-overload/) | Capacity, utilisation, overload and dependencies. The latency/cost functions are authored educational proxies. |
| 10 | [Argonne National Laboratory, Science 101: Batteries](https://www.anl.gov/science-101/batteries) | Chemical storage, electrons in an external circuit and lithium-ion transport. Pack arithmetic uses defined nominal cell values. |
| 12 | [Nisan & Schocken, Nand to Tetris, course projects](https://www.nand2tetris.org/course) | Gates, arithmetic, memory and computer architecture. The application uses its own toy ISA, not the Hack ISA. |
| 6 | [Texas Instruments SLPA021, Avoid Common Mistakes When Selecting And Designing With Power MOSFETs](https://www.ti.com/lit/an/slpa021/slpa021.pdf) | Distinguishes gate threshold from gate drive needed for specified on-resistance. Binary gate model is explicitly simplified. |
| 8 | [NASA Glenn, Lift to Drag Ratio](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-to-drag-ratio/) | Lift and drag equations and coefficient ratio; coefficients are not universal constants. |

## Additional checks

NASA Glenn induced drag coefficient: https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/induced-drag-coefficient/ supports the drag-polar relationship CL²/(π ARe). Stall decay in this app is an explicitly illustrative piecewise function.
OpenStax equations are checked through independently specified expected values in the unit test suite. Each model documents its parameter domain in the table below and inline in the app. No proprietary textbook passages or source images are copied.
