import React, { useState } from 'react';

const ExamSolutions2312phys = () => {
  const [expandedQuestions, setExpandedQuestions] = useState({});
  const [activeSection, setActiveSection] = useState('section-1');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleQuestion = (questionId) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const toggleAllQuestions = (expand) => {
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32','q33','q34','q35'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    
            'section-1': [
                
                {
                    id: 'q1',
                    
                    number: '1(a)',
                    text: `We hear a crackle when we take off our synthetic cloths or sweater, particularly in dry season. It happens because of _____________ (Fill in the blanks)`,
                    answer: `static electricity`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1(b)',
                    text: `The mathematical expression given below is known as _____________ principle. (Fill in the blank)

$\frac{1}{2}mv^2 + U = \text{constant}$`,
                    answer: `Law of Conservation of Mechanical Energy`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '1(c)',
                    text: `Two resistors of equal values are connected in parallel. Which of the following options is correct if the two ends of the combination are connected across the terminals of a battery?

(i) $i_1 = i_2$ (currents flowing through the resistors)
(ii) $V_1 = V_2$ (potential differences across each resistor)
(iii) Both of the above are correct.`,
                    answer: `(iii) Both of the above are correct.  When resistors of equal value are connected in parallel, the potential difference across each resistor is the same (equal to the battery voltage), and the current divides equally between them.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '1(d)',
                    text: `The force acting in between two parallel wires of length 10 m carrying current of 1 A through each of them and placed 1 m apart in vacuum will be _____________ (Fill in the blank)`,
                    answer: `2 × 10⁻⁷ N`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '1(e)',
                    text: `The most important prediction to emerge from Maxwell's equations is:

(i) eddy current
(ii) electromagnetic waves
(iii) displacement current (Choose the correct option)`,
                    answer: `(ii) electromagnetic waves`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '1(f)',
                    text: `A plane mirror lies on the x-y plane. If the incident ray is on the y-z plane, then the reflected ray and the normal will lie on:

(i) x-y and y-z plane
(ii) y-z and z-x plane
(iii) z-x and x-y plane (Choose the correct option)`,
                    answer: `(ii) y-z and z-x plane`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '1(g)',
                    text: `Mirage is an optical phenomenon related to:

(i) scattering
(ii) total internal reflection
(iii) total internal refraction (Choose the correct option)`,
                    answer: `(ii) total internal reflection`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '1(h)',
                    text: `If $\lambda_1$ and $\lambda_2$ be the wavelength of de Broglie waves for a proton and an alpha particle, then which of the following is correct?

(i) $\lambda_1 = \lambda_2$
(ii) $\lambda_1 < \lambda_2$ (Choose the correct option)`,
                    answer: `(ii) λ₁ < λ₂

The de Broglie wavelength is inversely proportional to momentum (λ = h/p).  Since an alpha particle has a greater mass and typically a similar velocity to a proton, it has a larger momentum. Therefore, its de Broglie wavelength (λ₂) is smaller than that of the proton (λ₁).`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '1(i)',
                    text: `The term $a_0 = \frac{\hbar^2}{m_e e^2}$ is called:

(i) impact parameter
(ii) Bohr radius
(iii) activity (Choose the correct option)`,
                    answer: `(ii) Bohr radius`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '1(j)',
                    text: `The space-charge region on both sides of a p-n junction is known as:

(i) cut-off region
(ii) active region
(iii) depletion region (Choose the correct option)`,
                    answer: `(iii) depletion region`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '1(k)',
                    text: `If $E_c$, $E_s$, and $E_{Ge}$ be the energy gaps between CB and VB of C (diamond), Si, and Ge, then which of the following is correct?

(i) $E_c > E_s > E_{Ge}$
(ii) $E_c < E_s < E_{Ge}$
(iii) $E_c > E_s = E_{Ge}$ (Choose the correct option)`,
                    answer: `(i)  $E_c > E_s > E_{Ge}$`,
                    marks: '1',
                    type: 'mcq'
                }
            
            ]
        ,
            'section-2': [
                
                {
                    id: 'q12',
                    
                    number: '2(a)',
                    text: `(i) What is the SI unit of electric field? Write an alternate unit. (1 + 1 = 2)
OR
(ii) Calculate the force between two small charged spheres having charges of +1 x 10⁻⁷ C and -1 x 10⁻⁷ C placed 30 cm apart in air.`,
                    answer: `(i) The SI unit of electric field is Newton per Coulomb (N/C). An alternate unit is Volt per metre (V/m).

OR

(ii)  Using Coulomb's law, the force (F) between two point charges is given by F = k|q₁q₂|/r², where k is Coulomb's constant (9 × 10⁹ Nm²/C²), q₁ and q₂ are the charges, and r is the distance between them.  Substituting the given values: F = (9 × 10⁹ Nm²/C²) × |(+1 × 10⁻⁷ C)(-1 × 10⁻⁷ C)| / (0.3 m)² = 1 × 10⁻² N.  The force is attractive because the charges have opposite signs.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '2(b)',
                    text: `(i) Name the two forces with their nature acting between two protons. (1 + 1 = 2)
OR
(ii) Find out the incorrect options from the following: (1 + 1 = 2)
(A) Inside a conductor, electrostatic field can never be zero.
(B) At the surface of a charged conductor, electrostatic field must be normal to the surface at every point.
(C) The interior of a conductor can have excess charge in the static situation.`,
                    answer: `(i)  The two forces acting between two protons are: (1) electrostatic force (repulsive, as both are positively charged), and (2) strong nuclear force (attractive, at very short distances).

OR

(ii) Options (A) and (C) are incorrect.  Inside a conductor, the electrostatic field is always zero in the static situation.  The interior of a conductor cannot have excess charge in a static situation; any excess charge resides on the surface.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '2(c)',
                    text: `State Kirchhoff’s laws in current electricity.
OR
(i) Name the electrical device which is similar to one use of a potentiometer. What does the following expression mean?  e(I) = I (1 + 1 = 2)`,
                    answer: `Kirchhoff's first law, the junction rule, states that the algebraic sum of currents entering a junction is zero.  Kirchhoff's second law, the loop rule, states that the algebraic sum of potential differences in any closed loop of a circuit is zero.
OR
A potentiometer.  The expression e(I) = I represents the relation between the electromotive force (emf) of a cell and the current flowing through it. The term '1' likely represents an internal resistance of the cell, making the complete expression Ohm's law for a cell with internal resistance.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '2(d)',
                    text: `(i) Establish the expression for current either $I_1$ or $I_2$, which are flowing through the resistors $R_1$ and $R_2$ respectively and connected in parallel to a cell of emf E and total current is I (i.e., $I_1 + I_2$).
OR
(ii) Solve the following and rewrite: (1 x 4 = 2)
(1) $\vec{F} (\vec{a}) = q\vec{u} \times \vec{B} \sin \theta$
(2) $r = \frac{mv}{qB}$
(3) $\Delta \phi = \frac{q}{4\pi \epsilon_0} \frac{\Delta q}{r}$
(4) $d\vec{B} (\vec{r}) = \frac{\mu_0}{4\pi} \frac{Id\vec{l} \times \vec{r}}{r^3}$`,
                    answer: `(i)  According to Ohm's law, the current through a resistor is directly proportional to the potential difference across it.  In a parallel combination, the potential difference across each resistor is the same and equal to the emf E of the cell. Therefore, I₁ = E/R₁ and I₂ = E/R₂.  Since I = I₁ + I₂, the total current is I = E/R₁ + E/R₂ = E(1/R₁ + 1/R₂).

OR

(ii)  (1)  This equation represents the force (Lorentz force) on a charged particle (q) moving with velocity $\vec{u}$ in a magnetic field $\vec{B}$. The force is perpendicular to both velocity and magnetic field.  The $\sin \theta$ term indicates that the force is maximum when the velocity is perpendicular to the magnetic field and zero when they are parallel.

(2) This equation describes the radius (r) of the circular path followed by a charged particle (q) of mass (m) and velocity (v) moving perpendicularly to a uniform magnetic field (B).

(3) This equation is incorrect as written.  It seems to be attempting to represent a change in electric flux ($\Delta \phi$) due to a change in charge ($\Delta q$), but the expression is not consistent with Gauss's law.  The correct expression involves the electric field and the surface area.

(4) This equation is Biot-Savart's law, which gives the magnetic field (dB) at a point due to a small current element (Idl) in a current-carrying conductor.  The direction of dB is perpendicular to both Idl and the vector r connecting the element to the point.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '2(e)',
                    text: `Calculate the value of $\frac{\mu_0}{4\pi}$ and write its unit. (1 + 1 = 2)
OR
A current of 0.40 A is flowing through a coil of radius 8.0 cm and having 100 turns. Find the magnetic field at its centre.`,
                    answer: `The value of $\frac{\mu_0}{4\pi}$ is 10⁻⁷ T m A⁻¹.  Its unit is tesla meter per ampere.
OR
Using the formula for the magnetic field at the centre of a circular coil, B = $\frac{\mu_0 nI}{2r}$, where n is the number of turns, I is the current, and r is the radius, we get:

B = $\frac{(4\pi \times 10^{-7} \, Tm/A)(100)(0.40 \, A)}{2(0.08 \, m)}$ =  3.14 × 10⁻⁴ T`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '2(f)',
                    text: `(i) Derive the expression for motional emf as $\epsilon = Blv$, where the symbols have their usual meaning.
OR
(ii) A current of 4.0 A is flowing in a coil. If the current suddenly falls to 0.0 A in 0.1 s, an average emf of 200 V is induced. Calculate the coefficient of self-induction of the coil.`,
                    answer: `(i) Consider a conductor of length *l* moving with velocity *v* perpendicular to a uniform magnetic field *B*.  The free electrons in the conductor also move with the same velocity *v*. Due to the magnetic force (Lorentz force)  F = qvB, the electrons experience a force, accumulating at one end of the conductor. This creates a potential difference across the conductor, which is the motional emf. The force on each electron is qvB.  The electric field E developed due to charge separation is given by E = F/q = vB. The emf is given by the work done per unit charge,  ε = El = (vB)l = Blv.


OR

(ii) The induced emf in a coil is given by ε = -L(ΔI/Δt), where L is the coefficient of self-induction, ΔI is the change in current, and Δt is the time interval.  Given ε = 200 V, ΔI = 4.0 A - 0.0 A = 4.0 A, and Δt = 0.1 s. Substituting these values, we get 200 = -L(4.0/0.1). Solving for L, we get L = -200 × 0.1 / 4.0 = -5 H.  Since inductance is always positive, the magnitude of self-inductance is 5 H.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '2(g)',
                    text: `The household line voltage of 220 V is an ______ value with a peak voltage of 311 V (Fill in the blank). Establish an expression relating the terms P, V, and R. (1 + 1 = 2)`,
                    answer: `rms (root mean square).  P = V²/R`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '2(h)',
                    text: `(i) A tank is filled with water to a height of 12.5 cm. The apparent depth of a needle lying at the bottom of the tank is measured by a microscope to be 9.4 cm. What is the refractive index of water?
OR
(ii) Draw a ray diagram to show how a virtual and many times magnified image of an object is formed in a compound microscope.`,
                    answer: `(i)  The refractive index (μ) of water is given by the ratio of real depth to apparent depth.  Therefore, μ = real depth / apparent depth = 12.5 cm / 9.4 cm ≈ 1.33.


(ii)  A compound microscope uses two convex lenses: an objective lens with a short focal length and an eyepiece lens with a relatively longer focal length. The object is placed just beyond the focal length of the objective lens.  This forms a real, inverted, and magnified image. This image then acts as an object for the eyepiece lens, which is placed such that this image lies within its focal length. The eyepiece lens then forms a virtual, magnified, and inverted image of this image, resulting in a final image that is virtual, highly magnified, and inverted relative to the original object.  (A ray diagram should be drawn showing these two stages of image formation, with appropriate labels for object, images, lenses, and focal points).`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '2(i)',
                    text: `A plane wavefront is travelling from lighter medium 1 to denser medium 2 through the interface of mediums 1 and 2 with velocities $v_1$ and $v_2$, and you know that $\frac{\sin i}{\sin r} = \frac{v_1}{v_2}$, where i and r are the angles of incidence and refraction. If $n_1$ and $n_2$ be the refractive indices of the mediums, then derive Snell’s law.`,
                    answer: `We are given that a plane wavefront travels from a lighter medium 1 to a denser medium 2.  The velocities of light in the two media are v₁ and v₂, respectively.  The relation  $\frac{\sin i}{\sin r} = \frac{v_1}{v_2}$ is provided, where i and r are the angles of incidence and refraction.  The refractive index of a medium is defined as the ratio of the speed of light in vacuum (c) to the speed of light in that medium. Therefore, n₁ = c/v₁ and n₂ = c/v₂. Substituting these into the given equation, we get:

$\frac{\sin i}{\sin r} = \frac{c/n_1}{c/n_2} = \frac{n_2}{n_1}$

Rearranging, we obtain Snell's law:  n₁sin i = n₂sin r.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '2(j)',
                    text: `(i) The Lyman series is in the ______ region, but Paschen and Brackett series are in the ______ region. (Fill in the blanks)
OR
(ii) Explain briefly the type of energy states of an electron above E = 0.`,
                    answer: `(i) ultraviolet, infrared


(ii)  For energies above E=0, the electron is no longer bound to the atom.  These energy states form a continuum, meaning there are no discrete energy levels.  The electron is essentially free and can possess any positive amount of kinetic energy.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '2(k)',
                    text: `(i) Calculate the energy equivalent of 1 kg of a substance.
OR
(ii) Discuss conductors and insulators in terms of energy gap.`,
                    answer: `(i)  Using Einstein's mass-energy equivalence, E=mc², where E is energy, m is mass (1 kg), and c is the speed of light (approximately 3 x 10⁸ m/s), the energy equivalent is (1 kg) x (3 x 10⁸ m/s)² = 9 x 10¹⁶ Joules.


OR

(ii) Conductors have a very small energy gap between the valence band and the conduction band, allowing electrons to easily move into the conduction band and conduct electricity. Insulators, on the other hand, possess a large energy gap, requiring a significant amount of energy to excite electrons to the conduction band, thus hindering the flow of electricity.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '2(l)',
                    text: `Using a p-n junction diode, draw a circuit diagram of a half-wave rectifier showing input and output waveforms.`,
                    answer: `A half-wave rectifier uses a single p-n junction diode.  The input AC voltage is applied across the diode and a load resistor. During the positive half-cycle of the input, the diode is forward biased, allowing current to flow through the load resistor, producing a positive output voltage. During the negative half-cycle, the diode is reverse biased, blocking the current flow, resulting in zero output voltage.  The output waveform is thus a pulsating DC voltage, with only the positive half of the input AC waveform appearing at the output.  A diagram showing the input sinusoidal AC waveform and the resulting rectified output waveform across the load resistor should be included.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '2(m)',
                    text: `What do you mean by thermal equilibrium? How is the situation mathematically expressed in terms of electron and hole concentrations and intrinsic carrier concentration? (1 + 1 = 2)`,
                    answer: `Thermal equilibrium refers to a state where there is no net flow of energy between two systems or parts of a system at the same temperature.  Mathematically, in a semiconductor at thermal equilibrium, the product of electron concentration (n) and hole concentration (p) is equal to the square of the intrinsic carrier concentration (n<sub>i</sub>):  np = n<sub>i</sub><sup>2</sup>.`,
                    marks: '2',
                    type: 'long'
                }
            
            ]
        ,
            'section-3': [
                
                {
                    id: 'q25',
                    
                    number: '3(a)',
                    text: `(i) What is an electric dipole? An electric dipole with dipole moment 4 x 10⁻⁹ Cm is aligned at 30° with the direction of a uniform electric field of magnitude 5 x 10⁴ NC⁻¹. Calculate the magnitude of the torque. (1 + 2 = 3)
OR
(ii) Show that the energy stored in a charged capacitor is $E = \frac{1}{2}CV^2$, where the symbols have their usual meaning.`,
                    answer: `(i) An electric dipole is a pair of equal and opposite point charges separated by a small distance.  The torque τ experienced by a dipole of dipole moment p in a uniform electric field E is given by τ = pE sinθ, where θ is the angle between p and E.  Here, p = 4 x 10⁻⁹ Cm, E = 5 x 10⁴ NC⁻¹, and θ = 30°. Therefore, τ = (4 x 10⁻⁹ Cm)(5 x 10⁴ NC⁻¹)(sin 30°) = 1 x 10⁻⁴ Nm.


OR

(ii) The energy stored in a capacitor is the work done in charging it. Consider a capacitor of capacitance C being charged by a battery of voltage V.  Let q be the charge on the capacitor at any instant during the charging process. The potential difference across the capacitor is V = q/C. The work done (dW) in transferring an infinitesimal charge dq is dW = V dq = (q/C) dq.  The total work done in charging the capacitor from 0 to Q (final charge) is given by integrating this expression:  W = ∫₀<sup>Q</sup> (q/C) dq = (1/2C) [q²]₀<sup>Q</sup> = (1/2C)Q². Since Q = CV, we can substitute this to get W = (1/2C)(CV)² = (1/2)CV². This work done is stored as energy E in the capacitor, hence E = (1/2)CV².`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '3(b)',
                    text: `(i) What is a Wheatstone bridge? Establish the mathematical form of it. (1 + 2 = 3)
OR
(ii) You have been given n resistors each of value R. How will you combine them to get (i) maximum and (ii) minimum effective resistance? Mention the values in each case. Find the ratio of maximum to minimum values of resistance. (1 x 4 + 1 = 3)`,
                    answer: `A Wheatstone bridge is an electrical circuit used to measure unknown resistance.  It consists of four resistors connected in a diamond shape, with a galvanometer connected between two opposite junctions.  The mathematical form is derived by applying Kirchhoff's laws.  When the bridge is balanced (galvanometer shows zero deflection), the ratio of resistances is given by: R1/R2 = R3/R4, where R1, R2, R3, and R4 are the resistances of the four arms.


OR


(i) For maximum resistance, connect all n resistors in series. The effective resistance will be nR.  (ii) For minimum resistance, connect all n resistors in parallel. The effective resistance will be R/n. The ratio of maximum to minimum resistance is (nR) / (R/n) = n².`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '3(c)',
                    text: `Write a few lines on any two of magnetic declination, magnetic inclination (i.e., magnetic dip), horizontal component, and vertical component. (1 + 1 + 1 = 3)
OR
(ii) Two long and parallel straight conductors A and B are carrying currents of 8.0 A and 5.0 A in the same direction. A and B are separated by a distance of 4.0 cm. Calculate the force on a 10 cm portion of wire A.`,
                    answer: `Magnetic declination is the angle between the magnetic north and the geographic north at a place.  Magnetic inclination, or dip, is the angle the Earth's magnetic field makes with the horizontal at a given location.  The horizontal component of Earth's magnetic field is the component parallel to the Earth's surface, while the vertical component is perpendicular to the surface.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '3(d)',
                    text: `(i) Describe any one experiment where the generation of induced emf can be clearly demonstrated.
OR
(ii) Explain any one advantage of using eddy current in (a) magnetic braking in trains, (b) electromagnetic damping, and (c) induction furnace.`,
                    answer: `(i)  A simple experiment to demonstrate induced emf is Faraday's experiment with a bar magnet and a coil.  Moving a bar magnet into or out of a coil of wire connected to a galvanometer induces a current in the coil, showing the generation of induced emf. The deflection of the galvanometer needle indicates the direction and magnitude of the induced current, which is directly related to the rate of change of magnetic flux through the coil.


OR

(ii)  One advantage of eddy currents is their use in magnetic braking in trains.  Eddy currents are induced in the metallic brake disc when a strong magnet is brought close to it. These currents oppose the motion of the disc, producing a braking force without mechanical contact, leading to efficient and smooth braking.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '3(e)',
                    text: `(i) Mention one difference between an AC generator and a motor. Draw a neat diagram of an AC generator and indicate there (a) the coil, (b) the slip rings, (c) the axle, and (d) the carbon brushes. (1 + 4 x 1 = 3)
OR
(ii) A long solenoid having 15 turns per cm has a small loop of area 2 sq.cm placed inside the solenoid normal to its axis. If the change of current in the solenoid is 2.0 A in 0.1 s, find the induced emf in the loop.`,
                    answer: `(i) An AC generator converts mechanical energy into electrical energy, while a motor converts electrical energy into mechanical energy.

[Diagram of an AC generator showing a rectangular coil rotating between two magnets.  The coil is labelled (a), slip rings are labelled (b), axle is labelled (c), and carbon brushes are labelled (d).]


OR

(ii)  The magnetic field inside a solenoid is given by B = μ₀nI, where n is the number of turns per unit length and I is the current.  The change in magnetic flux (ΔΦ) through the loop is given by ΔΦ = AΔB = Aμ₀nΔI, where A is the area of the loop.  The induced emf (ε) is given by Faraday's law: ε = -dΦ/dt = -Aμ₀n(ΔI/Δt).

Substituting the given values: n = 15 turns/cm = 1500 turns/m, A = 2 x 10⁻⁴ m², ΔI = 2.0 A, Δt = 0.1 s.

ε = -(2 x 10⁻⁴ m²)(4π x 10⁻⁷ Tm/A)(1500 turns/m)(2.0 A / 0.1 s) ≈ -7.54 x 10⁻⁶ V.

The magnitude of the induced emf is approximately 7.54 µV.  The negative sign indicates the direction of the induced emf according to Lenz's law.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '3(f)',
                    text: `Write the mirror equation. Define magnification and find the expression for magnification m from the mirror equation. (1 + 1 + 1 = 3)`,
                    answer: `The mirror equation is given by 1/v + 1/u = 1/f, where u is the object distance, v is the image distance, and f is the focal length of the mirror.  Magnification (m) is defined as the ratio of the height of the image (h<sub>i</sub>) to the height of the object (h<sub>o</sub>), i.e., m = h<sub>i</sub>/h<sub>o</sub>.  From the similar triangles formed by the object and image in the ray diagram, we also have m = -v/u.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '3(g)',
                    text: `The threshold frequency for a certain metal is 3.3 x 10¹⁴ Hz. If light of frequency 8.2 x 10¹⁴ Hz is incident on that particular metal, calculate the cutoff voltage for photoelectric emission.`,
                    answer: `The energy of the incident photon is given by E = hν, where h is Planck's constant (6.63 x 10⁻³⁴ Js) and ν is the frequency.  Therefore, E = (6.63 x 10⁻³⁴ Js)(8.2 x 10¹⁴ Hz) = 5.44 x 10⁻¹⁹ J.  The work function (Φ) is the minimum energy required to emit an electron, and is given by Φ = hν₀, where ν₀ is the threshold frequency (3.3 x 10¹⁴ Hz). Thus, Φ = (6.63 x 10⁻³⁴ Js)(3.3 x 10¹⁴ Hz) = 2.19 x 10⁻¹⁹ J. The maximum kinetic energy of the emitted electron is KEmax = E - Φ = 5.44 x 10⁻¹⁹ J - 2.19 x 10⁻¹⁹ J = 3.25 x 10⁻¹⁹ J.  The cutoff voltage (V₀) is related to the maximum kinetic energy by KEmax = eV₀, where e is the charge of an electron (1.6 x 10⁻¹⁹ C). Therefore, V₀ = KEmax/e = (3.25 x 10⁻¹⁹ J) / (1.6 x 10⁻¹⁹ C) = 2.03 V.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q32',
                    
                    number: '3(h)',
                    text: `(i) The radius of the innermost electron orbit of a hydrogen atom is 5.3 x 10⁻¹¹ m. Calculate the radii of n = 2 and n = 3 orbits. Given, $r_n = (n^2/m)(h/2\pi)^2(4\pi\epsilon_0/e^2)$. (2 + 1 = 3)
OR
(ii) What do you mean by radioactive decay? Mention the types of radioactive decay. (1 + 1 + 1 = 3)`,
                    answer: `(i) The radius of the nth orbit of a hydrogen atom is given by  r<sub>n</sub> = n²r<sub>1</sub>, where r<sub>1</sub> is the radius of the first orbit (Bohr radius) and n is the principal quantum number.  Given r<sub>1</sub> = 5.3 x 10⁻¹¹ m.

For n = 2, r<sub>2</sub> = 2² × 5.3 × 10⁻¹¹ m = 4 × 5.3 × 10⁻¹¹ m = 21.2 × 10⁻¹¹ m = 2.12 × 10⁻¹⁰ m.

For n = 3, r<sub>3</sub> = 3² × 5.3 × 10⁻¹¹ m = 9 × 5.3 × 10⁻¹¹ m = 47.7 × 10⁻¹¹ m = 4.77 × 10⁻¹⁰ m.


OR

(ii) Radioactive decay is the spontaneous disintegration of an unstable atomic nucleus, resulting in the emission of radiation in the form of alpha particles, beta particles, or gamma rays.  Types of radioactive decay include alpha decay (emission of an alpha particle, a helium nucleus), beta decay (emission of a beta particle, an electron or positron), and gamma decay (emission of a gamma ray, a high-energy photon).`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q33',
                    
                    number: '3(i)',
                    text: `(i) Draw a neat circuit diagram to show a Zener diode acting as a DC voltage regulator. What should be the approximate voltage rating of the diode used in relation to the required output voltage? (2 + 1 = 3)
OR
(ii) Write a few lines on any one of the following with the purpose of use: (2 + 1 = 3)
(1) Light emitting diodes (LEDs)
(2) Photovoltaic devices`,
                    answer: `(i)  [Draw a circuit diagram showing a Zener diode connected in reverse bias across the load resistor. The other end of the load resistor is connected to the positive terminal of the unregulated DC voltage source, while the cathode of the Zener diode is connected to the negative terminal of the source.  A series resistor (R<sub>s</sub>) is connected between the source and the Zener diode.] The Zener diode voltage rating should be approximately equal to the required output DC voltage.

OR

(ii) Light Emitting Diodes (LEDs) are semiconductor devices that emit light when an electric current passes through them.  They are used in various applications like indicator lamps, displays, traffic signals, and optical communication due to their low power consumption, long life, and availability in various colours.`,
                    marks: '3',
                    type: 'long'
                }
            
            ]
        ,
            'section-4': [
                
                {
                    id: 'q34',
                    
                    number: '4(a)',
                    text: `(i) What do you understand by the capacitance of a capacitor? Write the relation between farad (F) and picofarad (pF). Obtain an expression for the capacity of a parallel plate air capacitor. Do you think that dielectric has important effects on the capacity of a condenser? (1 + 1 + 3 + 1 = 5)
OR
(ii) $R_1$, $R_2$, and $R_3$ are three resistors. A parallel combination of $R_1$ and $R_2$ is connected to $R_3$ in series. If V be the potential difference between the end points of the mixed combination, then show that the total current flowing in the circuit is:

$I = \frac{V(R_2 + R_3)}{R_1R_2 + R_1R_3 + R_2R_3}$`,
                    answer: `(i) Capacitance is the ability of a capacitor to store electric charge.  1 farad (F) = 10<sup>12</sup> picofarad (pF).

Consider a parallel plate capacitor with plates of area A and separation d.  Let σ be the surface charge density on each plate. The electric field between the plates is E = σ/ε<sub>0</sub>, where ε<sub>0</sub> is the permittivity of free space. The potential difference V between the plates is given by V = Ed = σd/ε<sub>0</sub>.  The charge Q on each plate is Q = σA.  Therefore, capacitance C = Q/V = (σA) / (σd/ε<sub>0</sub>) = ε<sub>0</sub>A/d.

Yes, a dielectric material inserted between the plates of a capacitor increases its capacitance.  The capacitance becomes C' = Kε<sub>0</sub>A/d, where K is the dielectric constant of the material.  The dielectric reduces the electric field and allows for more charge storage at the same potential difference.


OR

(ii) The parallel combination of R<sub>1</sub> and R<sub>2</sub> has an equivalent resistance R<sub>p</sub> given by: 1/R<sub>p</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> = (R<sub>1</sub> + R<sub>2</sub>)/R<sub>1</sub>R<sub>2</sub>.  Therefore, R<sub>p</sub> = R<sub>1</sub>R<sub>2</sub>/(R<sub>1</sub> + R<sub>2</sub>).

This parallel combination is connected in series with R<sub>3</sub>. The total resistance R of the circuit is R = R<sub>p</sub> + R<sub>3</sub> = R<sub>1</sub>R<sub>2</sub>/(R<sub>1</sub> + R<sub>2</sub>) + R<sub>3</sub>.

Using Ohm's law, the total current I is given by I = V/R. Substituting the expression for R, we get:

I = V / [R<sub>1</sub>R<sub>2</sub>/(R<sub>1</sub> + R<sub>2</sub>) + R<sub>3</sub>] = V / [(R<sub>1</sub>R<sub>2</sub> + R<sub>3</sub>(R<sub>1</sub> + R<sub>2</sub>)) / (R<sub>1</sub> + R<sub>2</sub>)] = V(R<sub>1</sub> + R<sub>2</sub>) / (R<sub>1</sub>R<sub>2</sub> + R<sub>1</sub>R<sub>3</sub> + R<sub>2</sub>R<sub>3</sub>).

There seems to be a slight error in the question's given expression for I. The correct expression, derived above, includes (R<sub>1</sub>+R<sub>2</sub>) in the numerator, not (R<sub>2</sub>+R<sub>3</sub>).`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q35',
                    
                    number: '4(b)',
                    text: `(i) Derive the expression for the magnetic field at a point on the axis of a circular current loop. Also find the magnetic field at the centre of the loop. (4 + 1 = 5)
OR
(ii) Derive the following expression for the refractive index of the material of the prism, where the symbols have their usual meaning:

$n = \frac{\sin\left[\frac{A + \delta_m}{2}\right]}{\sin\left[\frac{A}{2}\right]}$`,
                    answer: `Consider a circular loop of radius R carrying a current I.  Let P be a point on the axis of the loop at a distance x from the centre O. Consider a small element dl of the loop. The magnetic field dB at P due to this element is given by Biot-Savart law: dB = (μ₀I dl sinθ)/(4πr²), where θ is the angle between dl and r (the distance between dl and P). Since dl is perpendicular to r, sinθ = 1.  The direction of dB is perpendicular to the plane containing dl and r.  Resolving dB into components, the components perpendicular to the axis cancel out due to symmetry. The components along the axis add up. Integrating over the entire loop, we get the total magnetic field B at P as: B = (μ₀IR²)/(2(x² + R²)^(3/2)).  At the centre of the loop (x = 0), the magnetic field is B = (μ₀I)/(2R).


OR


Consider a prism of refractive angle A. Let a ray of light pass through the prism symmetrically. The angle of deviation δ is minimum (δm) when the ray passes symmetrically.  In this case, the angle of incidence i = angle of emergence e. Also, the refracted ray inside the prism is parallel to the base.  Applying Snell's law at the first surface, we have n = sin i / sin (A/2).  Since i = (A + δm)/2, substituting this in the above equation, we get n = sin[(A + δm)/2] / sin(A/2).  This is the expression for the refractive index of the prism.`,
                    marks: '5',
                    type: 'long'
                }
            
            ]
        
  };

  const filteredQuestions = (section) => {
    if (!searchTerm) return questions[section];

    return questions[section].filter(q => 
      q.text.toLowerCase().includes(searchTerm.toLowerCase()) || 
      (q.answer && q.answer.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  };

  return (
    <div className="app">
      <div className="container">
        <header>
          <h1>Physics PYQ Solutions - 2023</h1>
          <p className="subtitle">Comprehensive NCERT-based solutions with marking scheme</p>
        </header>

        <div className="controls">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
            <button className="clear-search" onClick={() => setSearchTerm('')}>
              Clear
            </button>
          </div>
          
          <div className="expand-buttons">
            <button onClick={() => toggleAllQuestions(true)}>Expand All</button>
            <button onClick={() => toggleAllQuestions(false)}>Collapse All</button>
          </div>
        </div>

        <nav className="section-tabs">
          
          <button
            key='Section 1'
            className={activeSection === 'section-1' ? 'active' : ''}
            onClick={() => setActiveSection('section-1')}
          >
            Section 1
          </button>
          
          <button
            key='Section 2'
            className={activeSection === 'section-2' ? 'active' : ''}
            onClick={() => setActiveSection('section-2')}
          >
            Section 2
          </button>
          
          <button
            key='Section 3'
            className={activeSection === 'section-3' ? 'active' : ''}
            onClick={() => setActiveSection('section-3')}
          >
            Section 3
          </button>
          
          <button
            key='Section 4'
            className={activeSection === 'section-4' ? 'active' : ''}
            onClick={() => setActiveSection('section-4')}
          >
            Section 4
          </button>
          
        </nav>

        <div className="questions-container">
          <section id={activeSection}>
            <h2>{activeSection}</h2>
            
            {filteredQuestions(activeSection).length > 0 ? (
              filteredQuestions(activeSection).map((q) => (
                <div key={q.id} className="question-card">
                  <div className="question-header">
                    {q.passage && (
                      <div className="passage" dangerouslySetInnerHTML={{ __html: q.passage.replace(/\n/g, '<br/>') }} />
                    )}
                    <p dangerouslySetInnerHTML={{ __html: `${q.number}. ${q.text}`.replace(/\n/g, '<br/>') }} />
                    <span className="marks-badge">{q.marks} mark{q.marks !== '1' ? 's' : ''}</span>
                  </div>
                  
                  <div className="question-footer">
                    <button 
                      onClick={() => toggleQuestion(q.id)}
                      className={`toggle-btn ${expandedQuestions[q.id] ? 'expanded' : ''}`}
                    >
                      {expandedQuestions[q.id] ? "Hide Solution" : "Show Solution"}
                    </button>
                  </div>
                  
                  {expandedQuestions[q.id] && (
                    <div className="answer-container">
                      <div className="solution">
                        <h4>NCERT Solution:</h4>
                        <div dangerouslySetInnerHTML={{ __html: q.answer.replace(/\n/g, '<br/>') }} />
                      </div>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="no-results">
                <p>No questions found matching your search. Try different keywords.</p>
              </div>
            )}
          </section>
        </div>
      </div>

      <style jsx>{`
        .app {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #333;
          background-color: #f5f7fa;
          min-height: 100vh;
          padding: 20px 0;
        }

       .app .container {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          background: white;
          padding: 30px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
          border-radius: 10px;
        }

        header {
          text-align: center;
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 1px solid #eee;
        }

       .app h1 {
          color: #2c3e50;
          margin-bottom: 5px;
          font-size: 2.2rem;
        }

        .subtitle {
          color: #7f8c8d;
          font-size: 1rem;
          margin-top: 0;
        }

        .controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
          margin-bottom: 25px;
        }

        .search-box {
          display: flex;
          flex-grow: 1;
          max-width: 500px;
        }

        .search-box input {
          flex-grow: 1;
          padding: 10px 15px;
          border: 1px solid #ddd;
          border-radius: 5px 0 0 5px;
          font-size: 1rem;
          outline: none;
          transition: border 0.3s;
        }

        .search-box input:focus {
          border-color: #3498db;
        }

        .clear-search {
          padding: 10px 15px;
          background: #e74c3c;
          color: white;
          border: none;
          border-radius: 0 5px 5px 0;
          cursor: pointer;
          transition: background 0.3s;
        }

        .clear-search:hover {
          background: #c0392b;
        }

        .expand-buttons {
          display: flex;
          gap: 10px;
        }

        .expand-buttons button {
          padding: 10px 15px;
          background: #3498db;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-size: 0.9rem;
          transition: background 0.3s;
        }

        .expand-buttons button:hover {
          background: #2980b9;
        }

        .section-tabs {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-bottom: 30px;
          flex-wrap: wrap;
        }

        .section-tabs button {
          padding: 12px 25px;
          background: #ecf0f1;
          color: #2c3e50;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s;
        }

        .section-tabs button:hover {
          background: #bdc3c7;
        }

        .section-tabs button.active {
          background: #3498db;
          color: white;
        }

        .questions-container {
          margin-top: 20px;
        }

       .app h2 {
          color: #2c3e50;
          margin-bottom: 20px;
          font-size: 1.5rem;
          text-align: center;
        }

        .question-card {
          background: #fff;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
          margin-bottom: 20px;
          overflow: hidden;
          border-left: 4px solid #3498db;
          transition: all 0.3s;
        }

        .question-card:hover {
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .question-header {
          padding: 20px;
          background: #f8f9fa;
        }

        .question-footer {
          padding: 10px 20px;
          display: flex;
          justify-content: flex-end;
          background: #f8f9fa;
          border-top: 1px solid #eee;
        }

        .passage {
          width: 100%;
          font-style: italic;
          color: #555;
          margin-bottom: 10px;
          padding: 10px;
          background: #f0f0f0;
          border-radius: 5px;
        }

        .question-header p {
          margin: 0;
          font-weight: 500;
          color: #2c3e50;
        }

        .marks-badge {
          display: inline-block;
          margin-left: 10px;
          background: #3498db;
          color: white;
          padding: 3px 8px;
          border-radius: 10px;
          font-size: 0.8rem;
        }

        .toggle-btn {
          padding: 8px 16px;
          background: #2ecc71;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-size: 0.9rem;
          transition: all 0.3s;
          white-space: nowrap;
        }

        .toggle-btn:hover {
          background: #27ae60;
        }

        .toggle-btn.expanded {
          background: #e74c3c;
        }

        .toggle-btn.expanded:hover {
          background: #c0392b;
        }

        .answer-container {
          padding: 20px;
          background: #f9f9f9;
        }

        .solution {
          background: white;
          padding: 20px;
          border-radius: 5px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .solution h4 {
          margin-top: 0;
          color: #3498db;
          border-bottom: 1px solid #eee;
          padding-bottom: 10px;
        }

        .no-results {
          text-align: center;
          padding: 40px;
          color: #7f8c8d;
          font-size: 1.1rem;
        }

        @media (max-width: 768px) {
          .container {
            width: 95%;
            padding: 15px;
          }
          
          .question-header {
            padding: 15px;
          }
          
          .question-footer {
            padding: 10px 15px;
          }
          
          .marks-badge {
            margin-left: 5px;
          }
          
          .controls {
            flex-direction: column;
            align-items: stretch;
          }
          
          .search-box {
            max-width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default ExamSolutions2312phys;
