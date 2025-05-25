import React, { useState } from 'react';

const ExamSolutions2012phy = () => {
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
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32','q33','q34','q35','q36','q37','q38','q39','q40','q41','q42','q43','q44','q45'];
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
                    text: `Mention one difference between mass and charge.`,
                    answer: `Mass is an intrinsic property of matter representing its inertia, while charge is a fundamental property that determines how a particle interacts with electromagnetic fields.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1(b)',
                    text: `The colours on a carbon resistor are yellow, violet, brown and golden respectively from left to right. If the corresponding numbers for the colours are 4, 7, 1 and 5, what will be the resistance of the resistor?`,
                    answer: `The resistance is calculated using the color code.  Yellow (4), violet (7), and brown (1) represent the significant figures, giving 471.  The golden band (5) indicates a tolerance of ±5%. Therefore, the resistance is 471 Ω ± 5%.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '1(c)',
                    text: `Name the beautiful natural phenomenon that occurs in the sky of polar regions of earth due to helical motion of charged particles.`,
                    answer: `Aurora borealis (in the northern hemisphere) and aurora australis (in the southern hemisphere).`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '1(d)',
                    text: `What is eddy current?`,
                    answer: `Eddy currents are induced circulating currents produced in a conductor when the magnetic flux linked with the conductor changes.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '1(e)(i)',
                    text: `Name the portion of the electromagnetic spectrum in between ultraviolet and infrared regions.`,
                    answer: `Visible light.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '1(e)(ii)',
                    text: `What is the radiation pressure on earth’s surface?`,
                    answer: `The radiation pressure on Earth's surface is approximately 5 × 10⁻⁶ Pa.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '1(f)',
                    text: `Name the equipment which can transmit optical signal through it and are used as ‘light pipe’.`,
                    answer: `Optical fibres.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '1(g)(i)',
                    text: `Guess the shape of the curve which shows the variation of $V_0$ with $v$ in the case of photoelectric emission shown by the relation $V_0 = \left(\frac{hv}{e}\right) - \left(\frac{W_0}{e}\right)$, where the symbols have their usual meaning.`,
                    answer: `The curve showing the variation of stopping potential (V₀) with frequency (v) is a straight line.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '1(g)(ii)',
                    text: `The de Broglie wavelength of a heavier particle is: _______. (Fill up the blank)`,
                    answer: `Smaller.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '1(h)',
                    text: `The loss of strength of a signal while propagating through a medium is called _______. (Fill up the blank)`,
                    answer: `Attenuation`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '2(a)',
                    text: `A closed spherical surface encloses a charge q at its centre. Show that electric flux through the closed surface is $\frac{q}{\epsilon_0}$.`,
                    answer: `According to Gauss's law, the total electric flux (Φ) through any closed surface is equal to the net charge (q) enclosed within the surface divided by the permittivity of free space (ε₀).  Mathematically, Φ = q/ε₀.  For a spherical surface enclosing a charge q at its centre, the electric field is radial and has uniform magnitude over the surface.  Therefore, Gauss's law directly gives the electric flux through the closed spherical surface as q/ε₀.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '2(b)(i)',
                    text: `A pair of charges +q and -q separated by a small distance 2a is placed in an electric field E, so that the line joining the charges makes an angle θ with E. Write the expressions for torque τ and also |τ|.`,
                    answer: `The torque τ on an electric dipole in a uniform electric field E is given by  τ = p × E, where p is the electric dipole moment (p = 2qa).  The magnitude of the torque is |τ| = pE sinθ = 2qaE sinθ.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    passage: `I_1
I_1 + I_3
I_2
I_2 + I_3 - I_1 5V
I_3 - I_1 2Ω
4Ω I_1
D
E`,
                    number: '2(c)(i)',
                    text: `In the following network, $I_1 = 2A$, $I_2 = 4A$ and $I_3 = 15A$. Calculate the total voltage drop over the closed loop BADEB.`,
                    answer: `Applying Kirchhoff's loop rule to the closed loop BADEB, we have:

-4Ω(I₁)+ 2Ω(I₃ - I₁) + 5V = 0

Substituting the given values I₁ = 2A and I₃ = 15A:

-4Ω(2A) + 2Ω(15A - 2A) + 5V = -8V + 26V + 5V = 23V

Therefore, the total voltage drop over the closed loop BADEB is 23V.  The positive sign indicates that the voltage drop is in the direction of traversal (BADEB).`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q14',
                    passage: `A B
2Ω
4Ω
1Ω
1Ω`,
                    number: '2(c)(ii)',
                    text: `Find the equivalent resistance across the terminals A and B, shown in the figure below.`,
                    answer: `The 4Ω and 1Ω resistors are in series, giving a combined resistance of 5Ω. This 5Ω resistor is in parallel with the 1Ω resistor.  The equivalent resistance (R) of these two parallel resistors is given by: 1/R = 1/5 + 1/1 = 6/5. Therefore, R = 5/6 Ω. This 5/6 Ω resistor is in series with the 2Ω resistor. Hence, the total equivalent resistance across A and B is 2Ω + 5/6Ω = 17/6 Ω.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '3(a)(i)',
                    text: `How would you connect resistances 1Ω, 2Ω and 3Ω so as to get an equivalent resistance of 3 - 66.2Ω. Draw the required circuit diagram.`,
                    answer: `To obtain an equivalent resistance of 11/6 Ω (approximately 1.83 Ω) using 1Ω, 2Ω, and 3Ω resistors, connect the 2Ω and 3Ω resistors in parallel.  This parallel combination will have an equivalent resistance of (2Ω × 3Ω) / (2Ω + 3Ω) = 6/5 Ω = 1.2Ω. Then, connect this parallel combination in series with the 1Ω resistor. The total equivalent resistance will be 1Ω + 1.2Ω = 2.2Ω.  This does not give the desired resistance of 3 - 66.2Ω. There must be a typo in the question.  If the desired resistance was approximately 1.83Ω, the above arrangement would be correct.  A circuit diagram would show the 2Ω and 3Ω resistors connected in parallel, and this parallel combination connected in series with the 1Ω resistor.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '3(a)(ii)',
                    text: `Draw a circuit diagram required to compare the e.m.fs. of two cells using potentiometer. Write also the mathematical formula required for it.`,
                    answer: `A potentiometer wire AB is connected to a battery and a rheostat.  One cell (ε₁) is connected in series with a galvanometer and a high resistance box. The positive terminal of this cell is connected to A and the negative terminal to a jockey.  Another cell (ε₂) is connected similarly, but its positive terminal is connected to a point on the potentiometer wire through a key K.  The balancing length l₁ is noted when the jockey is connected to the wire for cell ε₁ and l₂ when the key K is closed and the jockey is balanced for cell ε₂.  The emf of the cells is compared using the formula: ε₁/ε₂ = l₁/l₂.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '3(b)(i)',
                    text: `You know, if a charge q, moving with velocity $\vec{v}$ enters a uniform magnetic field $\vec{B}$, it experiences a force $\vec{F} = q(\vec{v} \times \vec{B})$. Name the paths described by q when the angle between $\vec{v}$ and $\vec{B}$ is (1) θ = 90° (2) θ < 90°.`,
                    answer: `(1) When θ = 90°, the path described by the charge q is a circle.  (2) When θ < 90°, the path is a helix.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '3(b)(ii)',
                    text: `A beam of ions with velocity $2 \times 10^5 ms^{-1}$ enters normally into a uniform magnetic field of 0.04T. If the specific charge (i.e. q/m) of ion is $5 \times 10^7 Ckg^{-1}$, find the radius of the circular path described.`,
                    answer: `When a charged particle enters a magnetic field perpendicular to its velocity, it experiences a magnetic force that acts as a centripetal force, causing it to move in a circular path.  The radius (r) of this path is given by the equation: r = mv/qB, where m is the mass, v is the velocity, q is the charge, and B is the magnetic field strength.  Since specific charge (q/m) is given as 5 × 10⁷ C kg⁻¹, we can rearrange the equation to: r = v/(B × (q/m)). Substituting the given values, r = (2 × 10⁵ ms⁻¹)/(0.04 T × 5 × 10⁷ C kg⁻¹) = 0.1 m.  Therefore, the radius of the circular path is 0.1 m.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '3(c)',
                    text: `Of two metals A and B, it is found that $\chi_A >> 1$ and $-1 < \chi_B < 0$. Name the types of materials to which the metals A and B do belong. Give one example of each.`,
                    answer: `Metal A, with χ<sub>A</sub> >> 1, is a ferromagnetic material.  An example is iron. Metal B, with -1 < χ<sub>B</sub> < 0, is a diamagnetic material. An example is copper.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '3(d)',
                    text: `Define magnetic declination. How does it depend on latitudes?`,
                    answer: `Magnetic declination is the angle between the magnetic north and the geographic north at a place.  It varies with latitude because the Earth's magnetic field is not perfectly aligned with its rotational axis.  The declination is zero at places where the magnetic and geographic meridians coincide and varies with change in latitude.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '3(e)(i)',
                    text: `In a circuit, current decreases from 5A to 0A in 0.1s. If the average induced e.m.f is 200V, calculate the self-inductance of the circuit and write its unit also.`,
                    answer: `The average induced emf (ε) in a circuit is related to the rate of change of current (ΔI/Δt) and the self-inductance (L) by the equation ε = L(ΔI/Δt).  Here, ε = 200V, ΔI = 5A - 0A = 5A, and Δt = 0.1s.  Therefore, L = ε(Δt/ΔI) = 200V × (0.1s/5A) = 4H. The unit of self-inductance is Henry (H).`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '3(e)(ii)',
                    text: `When a coil of area 5m² and number of turns 100 is placed perpendicular to a magnetic field of 10T, the flux passing through it is $5 \times 10^3 Wb$. If the coil is removed from the field in 0.4s, calculate the induced e.m.f.`,
                    answer: `The magnetic flux (Φ) through the coil is given by Φ = NBA cosθ, where N is the number of turns, B is the magnetic field strength, A is the area of the coil, and θ is the angle between the magnetic field and the normal to the coil.  Since the coil is perpendicular to the field, θ = 0°, and cosθ = 1.  The initial flux is 5 x 10³ Wb. When the coil is removed, the final flux is 0 Wb. The change in flux (ΔΦ) is 5 x 10³ Wb.  According to Faraday's law of electromagnetic induction, the induced emf (ε) is given by ε = -N(ΔΦ/Δt), where Δt is the time taken. Substituting the values, ε = -100(5 x 10³/0.4) = -1.25 x 10⁵ V. The negative sign indicates the direction of the induced emf, as per Lenz's law.  Therefore, the magnitude of the induced emf is 1.25 x 10⁵ V.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '3(f)(i)',
                    text: `Taking the example of a charging capacitor, name the currents that are responsible for the process of charging and also state which current flows outside and which flows inside the capacitor.`,
                    answer: `During charging of a capacitor, a conduction current flows in the external circuit connecting the capacitor to the battery.  This current is responsible for the accumulation of charge on the capacitor plates. Simultaneously, a displacement current flows inside the capacitor, through the dielectric medium between the plates.  The displacement current is due to the changing electric field between the plates.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '3(f)(ii)',
                    text: `Match the following and rewrite:
(1) $\oint \vec{E} \cdot d\vec{A}$ (1) $\mu_0 i_c$
(2) $\oint \vec{B} \cdot d\vec{A}$ (2) $-\frac{d\phi_B}{dt}$
(3) $\oint \vec{E} \cdot d\vec{l}$ (3) 0
(4) $\oint \vec{B} \cdot d\vec{l}$ (4) $\frac{q}{\epsilon_0}$`,
                    answer: `(1) matches with (4) : Gauss's law for electricity states that the total electric flux through a closed surface is equal to the net charge enclosed divided by ε₀.  Mathematically, this is represented as $\oint \vec{E} \cdot d\vec{A} = \frac{q}{\epsilon_0}$.

(2) matches with (3) :  For magnetic monopoles, which don't exist, the net magnetic flux through any closed surface is zero.  Therefore, $\oint \vec{B} \cdot d\vec{A} = 0$.

(3) matches with (2) : Faraday's law of electromagnetic induction states that the induced electromotive force (emf) in any closed circuit is equal to the negative of the time rate of change of the magnetic flux through the circuit. This is represented as $\oint \vec{E} \cdot d\vec{l} = -\frac{d\phi_B}{dt}$.

(4) matches with (1) : Ampere-Maxwell's law states that the line integral of the magnetic field around a closed loop is equal to μ₀ times the total current enclosed by the loop. This is expressed as $\oint \vec{B} \cdot d\vec{l} = \mu_0 i_c$.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '3(g)(i)',
                    text: `A concave mirror of focal length 18cm produces 3 times magnified erect image of an object. Find the position of the object.`,
                    answer: `For a concave mirror producing an erect image, the magnification (m) is positive.  Given m = +3 and focal length (f) = -18 cm (concave mirror). Using the magnification formula, m = -v/u, we get 3 = -v/u, or v = -3u.  Substituting this and f into the mirror formula (1/v + 1/u = 1/f), we get 1/(-3u) + 1/u = 1/(-18). Solving this equation gives u = -12 cm.  Therefore, the object is placed 12 cm in front of the concave mirror.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '3(g)(ii)',
                    text: `In a combination of lenses in contact, the power of the first lens is +2.5D and the focal length of the second lens is -25cm. Calculate the power or focal length of the lens combination.`,
                    answer: `The power of the first lens, P₁ = +2.5 D.  The focal length of the second lens, f₂ = -25 cm = -0.25 m.  The power of the second lens, P₂ = 1/f₂ = 1/(-0.25) = -4 D.  For lenses in contact, the total power P = P₁ + P₂ = +2.5 D + (-4 D) = -1.5 D.  Therefore, the power of the lens combination is -1.5 D.  The focal length of the combination is f = 1/P = 1/(-1.5) = -0.67 m or -67 cm.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '3(h)(i)',
                    text: `In 1885, a Swedish school teacher observed a series of spectral lines in the visible region of the hydrogen spectrum. Name the spectral series. If R (Rydberg constant) = $1.097 \times 10^7 m^{-1}$ and $(\frac{1}{2^2} - \frac{1}{3^2}) = 0.138$, calculate the wavelength λ of $H_\alpha$ line.`,
                    answer: `The spectral series observed is the Balmer series.  The wavelength of the Hα line (first line of Balmer series) can be calculated using the Rydberg formula:  1/λ = R (1/2² - 1/3²). Substituting the given values, 1/λ =  $1.097 \times 10^7 m^{-1}$ × 0.138.  Therefore, λ = 656.3 nm (approximately).`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '3(h)(ii)',
                    text: `A difference of 2.3eV separates two energy levels in an atom. What is the frequency of radiation emitted when the atom makes a transition from the upper level to the lower level?`,
                    answer: `The energy difference between the two levels is given as ΔE = 2.3 eV.  We need to convert this to Joules: 1 eV = 1.6 × 10⁻¹⁹ J, so ΔE = 2.3 eV × 1.6 × 10⁻¹⁹ J/eV = 3.68 × 10⁻¹⁹ J.  Using the Planck-Einstein relation, E = hν, where h is Planck's constant (6.63 × 10⁻³⁴ Js) and ν is the frequency, we can find the frequency: ν = ΔE/h = (3.68 × 10⁻¹⁹ J) / (6.63 × 10⁻³⁴ Js) ≈ 5.55 × 10¹⁴ Hz.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '3(i)(i)',
                    text: `Write the complete expressions of conversions of (1) $\frac{32}{15}P$ to $\frac{32}{16}S$ due to $\beta^-$ decay and (2) $\frac{22}{11}Na$ to $\frac{22}{10}Ne$ due to $\beta^+$ decay.`,
                    answer: `(1)  In β⁻ decay, a neutron transforms into a proton, emitting an electron (β⁻ particle) and an antineutrino (ν̅<sub>e</sub>).  Therefore, the complete expression for the conversion of $\frac{32}{15}P$ to $\frac{32}{16}S$ is:  $\frac{32}{15}P \rightarrow \frac{32}{16}S + β^- + \nu̅_e$

(2) In β⁺ decay, a proton transforms into a neutron, emitting a positron (β⁺ particle) and a neutrino (ν<sub>e</sub>). Thus, the complete expression for the conversion of $\frac{22}{11}Na$ to $\frac{22}{10}Ne$ is: $\frac{22}{11}Na \rightarrow \frac{22}{10}Ne + β^+ + \nu_e$`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '3(i)(ii)',
                    text: `Explain in brief, how do the positively charged protons reside unitedly within the nucleus.`,
                    answer: `The positively charged protons within the nucleus are held together by the strong nuclear force, which is much stronger than the electrostatic force of repulsion between them.  This strong nuclear force acts only over very short distances, within the nucleus.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '3(j)(i)',
                    text: `When Si is doped with B, what will be the type of resulting semiconductor? Will it possess overall charge neutrality? Under what condition $n_i^2 = n_e n_h$?`,
                    answer: `When Si is doped with B, a p-type semiconductor is formed.  Yes, it will possess overall charge neutrality because the number of negative charges (due to holes created by B atoms) will be equal to the number of positive charges (due to B<sup>+</sup> ions and electrons).  The condition  n<sub>i</sub><sup>2</sup> = n<sub>e</sub>n<sub>h</sub> holds true for intrinsic and extrinsic semiconductors at thermal equilibrium.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q32',
                    
                    number: '3(j)(ii)',
                    text: `You want to run an electric motor using a self-made full wave rectifier. Draw a neatly labelled diagram to serve your purpose. (Use the symbol © for the electric motor).`,
                    answer: `A full-wave rectifier uses four diodes arranged in a bridge configuration.  The AC input is connected to the opposite corners of the bridge, and the DC output (connected to the electric motor ©) is taken from the other two corners.  A diagram showing this arrangement with a centre-tapped transformer is not explicitly in NCERT but the principle of a full-wave bridge rectifier is.  The diagram would show four diodes arranged in a square, with the AC input connected to two opposite corners and the DC output (connected to ©) to the other two.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q33',
                    
                    number: '3(k)(i)',
                    text: `Video signals for transmission of pictures require about 4.2 MHz of bandwidth. A TV signal requires 6 MHz of bandwidth for transmission. Explain in brief. Mention the bandwidth for speech signal.`,
                    answer: `Video signals require a larger bandwidth (4.2 MHz) than speech signals because they carry significantly more information.  A TV signal needs even more bandwidth (6 MHz) as it transmits both picture and sound information simultaneously.  Speech signals typically require a bandwidth of around 3-4 kHz.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q34',
                    
                    number: '3(k)(ii)',
                    text: `From the diagram of a pulse shaped signal shown below indicate the following parts of it: 4x½=2
(a) Pulse rise (b) Pulse duration (c) Pulse fall (d) Pulse amplitude`,
                    answer: `(a) Pulse rise is the time taken for the pulse to rise from its baseline to its peak value.  (b) Pulse duration is the time interval for which the pulse remains at its peak value. (c) Pulse fall is the time taken for the pulse to fall from its peak value to its baseline. (d) Pulse amplitude is the maximum vertical displacement of the pulse from its baseline.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q35',
                    passage: `A
R1
R2
B`,
                    number: '4(a)(i)',
                    text: `In the following diagram, the potential difference between the points A and B is V. Find an expression for total current I. Show that $\frac{1}{R_{eq}} = \frac{1}{R_1} + \frac{1}{R_2}$.`,
                    answer: `The resistors R1 and R2 are connected in parallel between points A and B.  The potential difference across each resistor is V.  The current through R1 is I1 = V/R1 and the current through R2 is I2 = V/R2.  The total current I is the sum of the currents through R1 and R2, so I = I1 + I2 = V/R1 + V/R2 = V(1/R1 + 1/R2).

The equivalent resistance Req is defined as V/I. Therefore, 1/Req = I/V = (V(1/R1 + 1/R2))/V = 1/R1 + 1/R2.  This shows that for resistors in parallel, the reciprocal of the equivalent resistance is equal to the sum of the reciprocals of the individual resistances.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q36',
                    
                    number: '4(a)(ii)',
                    text: `$R_1$ and $R_2$ are two resistors. $R_{eq(s)}$ and $R_{eq(p)}$ are their equivalent resistances when they are connected in (1) series and (2) in parallel. Draw two circuit diagrams for (1) and (2) and show that $R_{eq(s)} \times R_{eq(p)} = R_1 \times R_2$.`,
                    answer: `The equivalent resistance in series is given by  $R_{eq(s)} = R_1 + R_2$.  The equivalent resistance in parallel is given by $\frac{1}{R_{eq(p)}} = \frac{1}{R_1} + \frac{1}{R_2}$.  Therefore, $\frac{1}{R_{eq(p)}} = \frac{R_1 + R_2}{R_1 R_2}$, which implies $R_{eq(p)} = \frac{R_1 R_2}{R_1 + R_2}$.  Multiplying $R_{eq(s)}$ and $R_{eq(p)}$, we get: $R_{eq(s)} \times R_{eq(p)} = (R_1 + R_2) \times \frac{R_1 R_2}{R_1 + R_2} = R_1 R_2$.

[Diagram 1:  A simple circuit showing two resistors R1 and R2 connected in series. The equivalent resistance Req(s) is shown connected to a battery.]

[Diagram 2: A simple circuit showing two resistors R1 and R2 connected in parallel. The equivalent resistance Req(p) is shown connected to a battery.]`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q37',
                    
                    number: '4(b)(i)',
                    text: `Write Biot-Savart law in vector form and mention the direction of magnetic field. Which term in the law works as a vector source and produces the magnetic field? Mention one similarity and one dissimilarity between Biot-Savart law for magnetic field and Coulomb’s law for electrostatic field.`,
                    answer: `Biot-Savart law in vector form is given by:  d\overrightarrow{B} = (μ₀/4π) (Id\overrightarrow{l} × \overrightarrow{r})/r³.  The direction of the magnetic field d\overrightarrow{B} is given by the right-hand rule applied to the cross product Id\overrightarrow{l} × \overrightarrow{r}; it is perpendicular to both the current element Id\overrightarrow{l} and the displacement vector \overrightarrow{r}. The term Id\overrightarrow{l} acts as the vector source producing the magnetic field.  A similarity between Biot-Savart law and Coulomb's law is that both describe inverse square dependence on distance. A dissimilarity is that Biot-Savart law involves a cross product, resulting in a magnetic field perpendicular to both the current element and the displacement vector, while Coulomb's law involves only a scalar product, resulting in a field along the line joining the charges.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q38',
                    
                    number: '4(b)(ii)',
                    text: `An electron of charge e is revolving around a nucleus along a circular path of radius r and with speed v. Starting from the relation $\mu_l = IA$, where the symbols have their usual meaning, show that,
(1) $\mu_l = \frac{e}{2m_e}l$ and (2) $\mu_l = \frac{e}{2m_e}l$. Here l is the magnitude of angular momentum of the electron of mass $m_e$.`,
                    answer: `The magnetic moment (µl) of a revolving electron is given by µl = IA, where I is the current and A is the area of the circular path.  The current due to the revolving electron is given by I = e/T, where e is the charge of the electron and T is the time period of revolution.  T = 2πr/v, where r is the radius and v is the speed of the electron.  Therefore, I = ev/2πr.  The area of the circular path is A = πr².  Substituting these values in µl = IA, we get µl = (ev/2πr)(πr²) = evr/2.  The angular momentum (l) of the electron is given by l = mvr, where mₑ is the mass of the electron.  Therefore, v = l/mₑr. Substituting this value of v in the expression for µl, we get µl = e(l/mₑr)r/2 = el/2mₑ.  Hence, µl = (e/2mₑ)l.  This shows that the magnetic moment of the electron is directly proportional to its angular momentum.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q39',
                    
                    number: '4(c)',
                    text: `Draw a ray diagram of a compound microscope forming an inverted and magnified image of an object. Which lens in the compound microscope acts as a simple microscope? If $f_o = 1cm$, $f_e = 2cm$ and L = 20cm respectively, calculate the total magnification of the microscope.`,
                    answer: `A compound microscope consists of two convex lenses: the objective lens and the eyepiece lens.  The object is placed just beyond the focal length of the objective lens.  The objective lens forms a real, inverted, and magnified image. This image acts as the object for the eyepiece lens. The eyepiece lens, which acts as a simple microscope, further magnifies this image, producing a final image that is virtual, inverted, and highly magnified.

[Diagram showing a compound microscope with object placed just beyond the focus of the objective lens, showing the formation of the real, inverted image by the objective lens and the final virtual, inverted, magnified image by the eyepiece lens.  Arrows indicating the path of light rays are necessary.]

The total magnification of a compound microscope is given by the product of the magnification produced by the objective lens and the eyepiece lens:  M = M<sub>o</sub> × M<sub>e</sub> = (-v<sub>o</sub>/u<sub>o</sub>) × (D/f<sub>e</sub>), where v<sub>o</sub> is the image distance for the objective lens, u<sub>o</sub> is the object distance for the objective lens, D is the least distance of distinct vision (approximately 25 cm), and f<sub>e</sub> is the focal length of the eyepiece lens.  Since the image formed by the objective lens is close to the focus of the eyepiece, we can approximate v<sub>o</sub> ≈ L, where L is the tube length.  Therefore, the total magnification is approximately M ≈ (L/f<sub>o</sub>) × (D/f<sub>e</sub>).

Substituting the given values: f<sub>o</sub> = 1 cm, f<sub>e</sub> = 2 cm, L = 20 cm, and D = 25 cm, we get:

M ≈ (20 cm / 1 cm) × (25 cm / 2 cm) = 250.

Therefore, the total magnification of the microscope is approximately 250.  The eyepiece lens acts as a simple microscope.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q40',
                    
                    number: '4(d)(i)',
                    text: `In a prism $r_1 + r_2 = A$ and $\delta = i + e - A$. When the prism is at the position of minimum deviation $D_m$, show that, refractive index of the material of the prism is $\mu = \frac{\sin(\frac{A + D_m}{2})}{\sin(\frac{A}{2})}$. Also derive the expression for $D_m$ for small angled prism.`,
                    answer: `At minimum deviation, the angle of incidence is equal to the angle of emergence (i = e).  Also, the refracted ray inside the prism is parallel to the base.  Therefore, r<sub>1</sub> = r<sub>2</sub> = A/2. Since r<sub>1</sub> + r<sub>2</sub> = A, we have 2r<sub>1</sub> = A, or r<sub>1</sub> = A/2.

Applying Snell's law at the first surface, we get μ = sin i / sin r<sub>1</sub> = sin i / sin(A/2).  At minimum deviation, i = (A + D<sub>m</sub>)/2 and e = (A + D<sub>m</sub>)/2. Substituting this value of i in Snell's law, we get:

μ = sin[(A + D<sub>m</sub>)/2] / sin(A/2)

For a small-angled prism (A is small), sin A ≈ A and sin D<sub>m</sub> ≈ D<sub>m</sub>.  The formula for refractive index becomes:

μ ≈ (A + D<sub>m</sub>)/2 / (A/2) = (A + D<sub>m</sub>) / A = 1 + D<sub>m</sub>/A.

Therefore, D<sub>m</sub> ≈ A(μ - 1).`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q41',
                    
                    number: '4(d)(ii)',
                    text: `Which optical device can produce optical dispersion and which property is responsible for dispersion of light? Draw a diagram to show that it is possible to obtain white light again after dispersion.`,
                    answer: `A prism can produce optical dispersion.  The refractive index of the prism material being different for different wavelengths of light is responsible for dispersion.  This means different colours of light bend by different amounts when passing through the prism.  To obtain white light again, a second identical prism can be placed inverted with respect to the first.  The dispersed colours will recombine to form white light, as shown in the diagram below:

[Diagram should show a prism dispersing white light into a spectrum, followed by an inverted prism recombining the spectrum back into white light.  The diagram should clearly show the incident white light, the dispersed spectrum, and the recombined white light.]`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q42',
                    
                    number: '4(e)(i)',
                    text: `What did de Broglie propose regarding wavelength (λ) associated with a particle of mass m? An electron of mass m and charge e is accelerated from rest through a potential V. Show that the de Broglie wavelength of the electron is $\lambda = \frac{1.227}{\sqrt{V}} Å$. Given, $\frac{h}{\sqrt{2me}} = 1.227$.`,
                    answer: `De Broglie proposed that a particle of mass 'm' moving with velocity 'v' has an associated wavelength (λ) given by λ = h/mv, where 'h' is Planck's constant.  This is known as the de Broglie wavelength.

For an electron accelerated through a potential V, its kinetic energy is given by eV = (1/2)mv².  Solving for v, we get v = √(2eV/m). Substituting this into the de Broglie equation, we get:

λ = h/m√(2eV/m) = h/√(2meV)

Given that h/√(2me) = 1.227, we can substitute this value:

λ = 1.227/√V

Since the potential V is in volts, and we want the wavelength in Ångstroms, the equation remains as  λ = 1.227/√V Å.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q43',
                    
                    number: '4(e)(ii)',
                    text: `The threshold frequency for a certain metal is $3.3 \times 10^{14} Hz$. If light of frequency $8.2 \times 10^{14} Hz$ is incident on the metal, predict the cutoff voltage for the photoelectric emission.`,
                    answer: `The energy of the incident photon is given by E = hν, where h is Planck's constant (6.63 × 10⁻³⁴ Js) and ν is the frequency.  The energy of the incident photon is therefore (6.63 × 10⁻³⁴ Js)(8.2 × 10¹⁴ Hz) = 5.44 × 10⁻¹⁹ J.  The work function (Φ) is the minimum energy required to remove an electron from the metal surface, and is given by Φ = hν₀, where ν₀ is the threshold frequency (3.3 × 10¹⁴ Hz). Thus, Φ = (6.63 × 10⁻³⁴ Js)(3.3 × 10¹⁴ Hz) = 2.19 × 10⁻¹⁹ J. The maximum kinetic energy of the emitted electrons is given by KE<sub>max</sub> = E - Φ = 5.44 × 10⁻¹⁹ J - 2.19 × 10⁻¹⁹ J = 3.25 × 10⁻¹⁹ J.  The cutoff voltage (V₀) is the potential difference required to stop the most energetic electrons, so KE<sub>max</sub> = eV₀, where e is the charge of an electron (1.6 × 10⁻¹⁹ C). Therefore, V₀ = KE<sub>max</sub>/e = (3.25 × 10⁻¹⁹ J) / (1.6 × 10⁻¹⁹ C) = 2.03 V.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q44',
                    
                    number: '4(f)(i)',
                    text: `Write a few lines on Bohr Model of hydrogen atom.`,
                    answer: `Bohr's model proposed that the electron in a hydrogen atom revolves around the nucleus in certain permitted circular orbits.  These orbits have fixed energy levels, and the electron can only exist in these specific energy levels.  Transitions between these energy levels involve the absorption or emission of a photon of energy equal to the difference between the energy levels.  This model successfully explained the hydrogen spectrum but failed to explain the spectra of multi-electron atoms.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q45',
                    
                    number: '4(f)(ii)',
                    text: `What are the types in which radioactive decay takes place? If N is the number of nuclei in a radioactive sample and ΔN undergo decay in time Δt, show that $N(t) = N_0 e^{-\lambda t}$.`,
                    answer: `Radioactive decay occurs through three primary types: alpha decay, beta decay, and gamma decay.  Alpha decay involves the emission of an alpha particle (Helium nucleus), beta decay involves the emission of a beta particle (electron or positron), and gamma decay involves the emission of a gamma ray (high-energy photon).

The decay rate is proportional to the number of nuclei present.  Therefore,  $-\frac{ΔN}{Δt} ∝ N$.  Introducing a constant of proportionality, λ (decay constant), we get: $-\frac{ΔN}{Δt} = λN$.  Rearranging and integrating this differential equation, with the initial condition N(0) = N₀, we obtain: $\int_{N_0}^{N(t)} \frac{dN}{N} = -\lambda \int_0^t dt$.  Solving this integral yields: ln(N(t)) - ln(N₀) = -λt.  This simplifies to ln(N(t)/N₀) = -λt, and finally, exponentiating both sides gives the desired equation: $N(t) = N_0 e^{-\lambda t}$.  This equation describes the exponential decay of radioactive nuclei over time.`,
                    marks: '3',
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
      <div className="cont">
        <header>
          <h1>Physics PYQ Solutions - 2020</h1>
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

        .cont {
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

       .cont h1 {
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

       .cont h2 {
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
          .cont {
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

export default ExamSolutions2012phy;
