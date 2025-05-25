import React, { useState } from 'react';

const ExamSolutions = () => {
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
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32','q33','q34'];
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
                    text: `How many electrons are there in a body if its total charge is 16x10⁻⁸ C?`,
                    answer: `1.6 x 10¹¹ electrons.  (Charge of one electron = 1.6 x 10⁻¹⁹ C)`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1(b)',
                    text: `Which of the following options expresses Wheatstone bridge principle as given in your textbook?
(i) $\frac{R_1}{R_2} = \frac{R_3}{R_4}$; when $i_1 = 0$
(ii) $\frac{R_1}{R_2} + \frac{R_3}{R_4} = 1$; when $i_1 \ne 0$
(iii) Both of the above express the principle
(iv) None of the above expresses the principle.`,
                    answer: `(i) $\frac{R_1}{R_2} = \frac{R_3}{R_4}$; when $i_1 = 0$`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '1(c)',
                    text: `Which of Gauss and Tesla is a bigger unit? Write the ratio of 1 Gauss to 1 Tesla.`,
                    answer: `Tesla is the bigger unit.  The ratio of 1 Gauss to 1 Tesla is 1:10,000 (or 1 Gauss = 10⁻⁴ Tesla).`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '1(d)',
                    text: `Fill up the blank in the expression Wb = _______ m².`,
                    answer: `Wb = Tm²`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '1(e)',
                    text: `Which of the following options is correct?
(i) $C = \frac{\epsilon_0 A}{d}$
(ii) $C = \frac{\epsilon_0 \epsilon_r A}{d}$
(iii) Both the above options are correct.
(iv) None of the above.`,
                    answer: `(ii)  C = ε₀εr A/d is correct.  This formula represents the capacitance of a parallel plate capacitor with a dielectric material between the plates, where εr is the relative permittivity of the dielectric.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '1(f)',
                    text: `What is the angle between reflected and refracted rays when Brewster's law is applicable?`,
                    answer: `90°`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '1(g)',
                    text: `In a prism, except the position of minimum deviation, there are _______ values of angle of incidence producing the same angle of deviation. (Fill in the blank)`,
                    answer: `two`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '1(h)',
                    text: `De Broglie in 1924 reasoned that nature was symmetrical and that the two basic physical entities _______ and _______ must have symmetrical character. (Fill in the blanks)`,
                    answer: `matter and radiation`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '1(i)',
                    text: `According to Bohr’s second postulate of quantization, the angular momentum of an electron in the first possible orbit is—
(i) $\frac{h}{2\pi}$
(ii) $\frac{h}{4\pi}$
(iii) $2\pi h$`,
                    answer: `(i) $\frac{h}{2\pi}$`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '1(j)',
                    text: `Which of the following options is a correct unit of a diode’s reverse current?
(i) A
(ii) mA
(iii) pA
(iv) None of the above.`,
                    answer: `(iii) pA`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '1(k)',
                    text: `The act of transmission of information is _______. (Fill in the blank)`,
                    answer: `Communication`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '1(l)',
                    text: `H₂O is a polar/non-polar molecule. (Choose the correct word)`,
                    answer: `H₂O is a polar molecule.`,
                    marks: '1',
                    type: 'mcq'
                }
            
            ]
        ,
            'section-2': [
                
                {
                    id: 'q13',
                    
                    number: '2(a)',
                    text: `(i) Draw the field lines between two charges +Q₁ and -Q₂, when another charge +Q is placed between them in a straight line.

OR
(ii) Calculate the electrical force between two 1C charges placed 100cm apart. Given ε₀ = 8.854x10⁻¹² C²N⁻¹m⁻². Mention two smaller units of C.`,
                    answer: `(i)  The field lines originate from +Q₁ and terminate at -Q₂.  The field lines are denser near the charges and become less dense as the distance increases. The presence of +Q will cause a slight distortion of the field lines, with some lines originating from +Q and curving towards -Q₂, and others originating from +Q₁ and curving away from +Q.


OR

(ii) Using Coulomb's law, F = kQ₁Q₂/r², where k = 1/(4πε₀).  Substituting the values, F = (1/(4π × 8.854 × 10⁻¹² C²N⁻¹m⁻²)) × (1C) × (1C) / (1m)² ≈ 9 × 10⁹ N. Two smaller units of Coulomb are millicoulomb (mC) and microcoulomb (µC).`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '2(b)',
                    text: `(i) Are the following diagrams equivalent? If yes or no, calculate the equivalent resistance between the points A and B in the figure (ii) when the mid-points of the resistances are connected by a conducting wire.

OR
(ii) What will be the total charge q in a conductor having length L, diameter D, and electron density n respectively?`,
                    answer: `(i) No, the diagrams are not equivalent.  The equivalent resistance between points A and B in the second diagram (with the mid-point connection) will be different. To calculate it, we need to consider the parallel combination of the two halves of each resistor.  Let each resistor have resistance R.  Each half will have resistance R/2. Two R/2 resistors in parallel have an equivalent resistance of (R/2)/2 = R/4.  Two of these (R/4) are in series, resulting in an equivalent resistance of R/4 + R/4 = R/2 between A and B.

OR

(ii) The total charge q can be calculated using the formula: q = nAve, where n is the electron density, A is the cross-sectional area of the conductor (A = πD²/4), v is the drift velocity of electrons (which is not provided and is not directly related to the total charge in a conductor in a static situation), and e is the charge of an electron (1.6 x 10⁻¹⁹ C).  Therefore, without knowing the drift velocity, the total charge cannot be calculated.  The total charge is related to the number of electrons present, which depends on the volume of the conductor and the electron density.  However, the question lacks the necessary information to calculate the total charge.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '2(c)',
                    text: `(i) Explain why a potentiometer is suitable than a voltmeter for measuring the emf of a cell.

OR
(ii) A 10m long potentiometer wire has a resistance of 18Ω. If the two ends of it are connected to a battery of 5V, calculate the potential drop per unit length with the unit. Given, internal resistance of the battery is 2Ω.`,
                    answer: `(i) A potentiometer measures the emf of a cell by comparing it with a known potential difference, unlike a voltmeter which draws current from the cell to measure its potential difference.  Since no current flows through the cell in the balanced condition of a potentiometer, its emf is measured accurately without any internal resistance drop.

OR

(ii) The total resistance in the circuit is 18Ω + 2Ω = 20Ω.  Using Ohm's law, the current (I) flowing through the potentiometer wire is V/R = 5V/20Ω = 0.25A.  The potential drop across the 10m wire is V = IR = 0.25A × 18Ω = 4.5V. Therefore, the potential drop per unit length is 4.5V/10m = 0.45 V/m.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '2(d)',
                    text: `(i) Static charges produce _______ field, while moving charges produce _______ field.

OR
(ii) Write the analogous equation in electricity if in magnetism it is expressed as $\vec{F} = q\vec{v} \times \vec{B}$ and mention the unit of q.`,
                    answer: `(i) Static charges produce electric field, while moving charges produce magnetic field.

OR

(ii) The analogous equation in electricity is $\vec{F} = q\vec{E}$, where $\vec{F}$ is the force experienced by a charge q in an electric field $\vec{E}$. The unit of q is Coulomb (C).`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '2(e)',
                    text: `(i) Can a changing magnetic field exert force on a stationary charge? Also, can a moving charge exert force/torque on a stationary magnet? Try to give your answer by a brief statement of your own.

OR
(ii) In a rainy season, you are running with your umbrella opened in a place where the horizontal component of earth’s magnetic field is 0.26G. If the length of your umbrella is 80cm and your speed is 20 km/hr, calculate the motional emf developed across its shaft.`,
                    answer: `(i) Yes, a changing magnetic field can exert a force on a stationary charge. This is because a changing magnetic field induces an electric field, and this induced electric field exerts a force on the stationary charge.  A moving charge can exert a force on a stationary magnet; this force is due to the magnetic field produced by the moving charge interacting with the magnet.


OR

(ii)  The motional emf (ε) is given by ε = Blv, where B is the magnetic field, l is the length of the conductor, and v is its velocity.  First, convert units: B = 0.26 G = 0.26 × 10⁻⁴ T, l = 80 cm = 0.8 m, and v = 20 km/hr = 20 × (1000/3600) m/s ≈ 5.56 m/s.  Therefore, ε = (0.26 × 10⁻⁴ T)(0.8 m)(5.56 m/s) ≈ 1.16 × 10⁻⁴ V.  The motional emf developed across the umbrella shaft is approximately 1.16 × 10⁻⁴ V.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '2(f)',
                    text: `(i) A plane electromagnetic wave is propagating in space along the x-axis. If the magnetic field component of the wave is as given below, write an expression for its electric field.
$B_y = 2 \times 10^{-7} \sin(kx - \omega t)$

OR
(ii) _______ layer in the atmosphere plays a protective role, and hence its depletion by _______ gas is a matter of international concern.`,
                    answer: `(i)  The electric field (E<sub>z</sub>) and magnetic field (B<sub>y</sub>) components of an electromagnetic wave are related by  E<sub>z</sub> = cB<sub>y</sub>, where c is the speed of light. Therefore, the expression for the electric field is: E<sub>z</sub> = 60 V/m sin(kx - ωt).


(ii) The ozone layer in the atmosphere plays a protective role by absorbing harmful ultraviolet radiation. Its depletion by chlorofluorocarbons (CFCs) is a matter of international concern.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '2(g)',
                    text: `(i) Rays parallel to each other but not parallel to the principal axis of a concave mirror will meet after reflection at the _______. Draw a diagram in support of your answer.

OR
(ii) Write two conditions for a ray to suffer total internal reflection.`,
                    answer: `(i)  focus.

[Diagram: Draw a concave mirror. Show two parallel rays, not parallel to the principal axis, incident on the mirror.  After reflection, these rays should converge at a point on the principal axis, which is labelled as the focus (F).]


OR

(ii) Two conditions for total internal reflection are: (a) Light must travel from a denser medium to a rarer medium, and (b) The angle of incidence in the denser medium must be greater than the critical angle for the pair of media.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '2(h)',
                    text: `(i) How many processes are there to produce induced emf or current as mentioned in your textbook? If an area A is placed in a magnetic field B so that the normal to the area makes 45° with the magnetic field, what will be the flux through the area?

OR
(ii) State Lenz’s law. Name the other law of nature that it obeys.`,
                    answer: `(i)  There are three processes to produce induced emf or current as mentioned in the NCERT textbook: changing magnetic flux linked with a coil, moving a coil in a magnetic field, and changing the current in a nearby coil.  The magnetic flux through the area A is given by Φ = BA cosθ, where θ is the angle between the magnetic field B and the normal to the area.  In this case, θ = 45°, so Φ = BA cos 45° = BA/√2.


OR

(ii) Lenz's law states that the direction of induced current is such that it opposes the change in magnetic flux that produced it.  It obeys the law of conservation of energy.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '2(i)',
                    text: `(i) Write the mathematical expression of the postulate that an electron has to strictly follow in order to revolve around the nucleus. Name the scientist who proposed it in 1913.

OR
(ii) Calculate the energy in joule that is equivalent to 1MeV.`,
                    answer: `(i)  The mathematical expression is  2πr = nλ, where 'r' is the radius of the orbit, 'n' is the principal quantum number (n = 1, 2, 3…), and λ is the wavelength of the electron. This is Bohr's postulate, proposed by Niels Bohr in 1913.


OR

(ii) 1 MeV = 1 × 10⁶ eV.  Since 1 eV = 1.602 × 10⁻¹⁹ J,  1 MeV = 1 × 10⁶ × 1.602 × 10⁻¹⁹ J = 1.602 × 10⁻¹³ J.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '2(j)',
                    text: `(i) The total energy of an electron in the first orbit is -13.6 eV. Does it mean that—
(A) the electron is bound with the nucleus?
(B) energy will be required to remove the electron to infinity?

OR
(k) (i) The transistor works as an amplifier, with its emitter-base junction _______ biased and the base-collector junction _______ biased. In this state, the transistor is said to be in _______ state.

OR
(ii) What are logic gates? Draw the symbol and write the truth table of a NOT gate.`,
                    answer: `(j) (i)  A) Yes. The negative sign indicates that the electron is bound to the nucleus.  B) Yes. Energy needs to be supplied (13.6 eV) to overcome the attractive force and remove the electron to infinity.


(k) (i) forward, reverse, active


(ii) Logic gates are electronic circuits that perform logical operations on one or more binary inputs to produce a single binary output.  A NOT gate inverts the input; if the input is 1, the output is 0, and vice-versa.

[Symbol of NOT gate:  A triangle with a small circle at the output]

[Truth Table of NOT gate:
| Input (A) | Output (¬A) |
|---|---|
| 0 | 1 |
| 1 | 0 |]`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '2(k)',
                    text: `(i) The transistor works as an amplifier, with its emitter-base junction _______ biased and the base-collector junction _______ biased. In this state, the transistor is said to be in _______ state.

OR
(ii) What are logic gates? Draw the symbol and write the truth table of a NOT gate.`,
                    answer: `(i) forward, reverse, active

(ii) Logic gates are electronic circuits that perform logical operations on one or more binary inputs to produce a single binary output.  A NOT gate inverts the input; if the input is HIGH (1), the output is LOW (0), and vice-versa.

[Diagram of NOT gate symbol: A triangle with a small circle at the output]

Truth Table for NOT Gate:

| Input (A) | Output (Y) |
|---|---|
| 0 | 1 |
| 1 | 0 |`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '2(l)',
                    text: `(i) What do you understand by the terms signal and noise in a communication system?

OR
(ii) The approximate bandwidth required to transmit _______ is 20kHz and to transmit _______ is 4.2 MHz.`,
                    answer: `(i) In a communication system, a signal is the intended information-carrying electro-magnetic wave, while noise represents unwanted signals that interfere with the transmission and reception of the desired signal, degrading its quality.


(ii) The approximate bandwidth required to transmit **voice-grade signal** is 20 kHz and to transmit **a TV signal** is 4.2 MHz.`,
                    marks: '2',
                    type: 'long'
                }
            
            ]
        ,
            'section-3': [
                
                {
                    id: 'q25',
                    
                    number: '3(a)',
                    text: `(i) Show that in a particular way of combination of capacitors the equivalent capacitance C is expressed as given below and name the particular combination.
$\frac{1}{C} = \frac{1}{C_1} + \frac{1}{C_2} + \frac{1}{C_3} ...$

OR
(ii) Mention at least two factors on which the capacity of a capacitor does depend. Define the unit of capacitance. Find out the dimensions of capacitance using the dimensions of charge and potential difference.`,
                    answer: `(i) The given equation $\frac{1}{C} = \frac{1}{C_1} + \frac{1}{C_2} + \frac{1}{C_3} ...$ represents the equivalent capacitance C for capacitors connected in series.  In a series combination, the reciprocal of the equivalent capacitance is equal to the sum of the reciprocals of the individual capacitances.

OR

(ii) The capacitance of a capacitor depends on the area of the plates (A) and the distance between the plates (d).  A larger plate area and a smaller separation lead to higher capacitance. The unit of capacitance is the farad (F), defined as one coulomb per volt (C/V).  Capacitance (C) is defined as the ratio of charge (Q) to potential difference (V): C = Q/V.  The dimensions of charge are [AT] and the dimensions of potential difference (work done per unit charge) are [ML²T⁻²A⁻¹]. Therefore, the dimensions of capacitance are [AT]/[ML²T⁻²A⁻¹] = [M⁻¹L⁻²T⁴A²].`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '3(b)',
                    text: `(i) Show that the current in each resistor of the following diagram is zero.

OR
(ii) What do you mean by the mobility of mobile charges? Whether it is positive or negative. Show that mobility is expressed as given below, where the symbols have their usual meaning.
$\mu = \frac{v_d}{E}$`,
                    answer: `(i)  In the given diagram (which is not provided but assumed to show resistors connected in a balanced Wheatstone bridge configuration), the ratio of resistances is equal in both arms.  According to the Wheatstone bridge principle, when the ratio of resistances is equal in both arms, no current flows through the galvanometer (which is the central resistor in this case).  Therefore, the current in each resistor is zero.


OR

(ii) Mobility (µ) of charge carriers is defined as the drift velocity (v<sub>d</sub>) per unit electric field (E).  It represents the ease with which charge carriers move through a material under the influence of an electric field.  The sign of mobility depends on the sign of the charge carrier. For electrons, it is negative, and for holes, it is positive.

To show the expression µ = v<sub>d</sub>/E:

Drift velocity (v<sub>d</sub>) is given by v<sub>d</sub> = -eEτ/m, where e is the charge of the electron, E is the electric field, τ is the relaxation time, and m is the mass of the electron.  Rearranging, we get E = -mv<sub>d</sub>/eτ.  Mobility is defined as the drift velocity per unit electric field, so µ = v<sub>d</sub>/E. Substituting the expression for E, we get µ = v<sub>d</sub>/(-mv<sub>d</sub>/eτ) = eτ/m.  Thus, mobility is directly proportional to relaxation time and inversely proportional to the mass of the charge carrier.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '3(c)',
                    text: `(i) $\vec{E}$ and $\vec{B}$ are electric and magnetic fields respectively placed in a region. A charge q is moving with velocity $\vec{v}$ into the region. If $F_e = F_m$, show that $v = \frac{E}{B}$. Name the arrangement of E and B fields.

OR
(ii) What is a galvanometer? A galvanometer has a resistance of 50Ω. If across its terminals a resistance of 5Ω is connected, calculate the fraction of current that flows through the galvanometer.`,
                    answer: `(i) When a charge q moves with velocity $\vec{v}$ in a region with electric field $\vec{E}$ and magnetic field $\vec{B}$, it experiences both electric and magnetic forces. The electric force is given by $\vec{F_e} = q\vec{E}$ and the magnetic force is given by $\vec{F_m} = q(\vec{v} \times \vec{B})$.  If $F_e = F_m$, then $qE = qvB\sin\theta$. Assuming $\vec{v}$ is perpendicular to $\vec{B}$ (θ = 90°), we have $E = vB$, which gives $v = \frac{E}{B}$. This arrangement of perpendicular electric and magnetic fields is called a velocity selector.


OR

(ii) A galvanometer is a device used to detect the presence, direction, and magnitude of a small electric current.  Let G be the galvanometer resistance (50Ω) and S be the shunt resistance (5Ω). The current I divides into two parts: $I_g$ through the galvanometer and $I_s$ through the shunt.  Since the galvanometer and shunt are in parallel, the potential difference across them is the same. Therefore, $I_gG = I_s S$.  The fraction of current flowing through the galvanometer is $\frac{I_g}{I} = \frac{S}{S+G} = \frac{5}{5+50} = \frac{5}{55} = \frac{1}{11}$.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '3(d)',
                    text: `(i) What is mutual inductance? S₁ and S₂ are two long coaxial solenoids of radii r₁ and r₂, where r₁ < r₂; S₁ and S₂ have equal lengths l. If n₁ and n₂ be the number of turns/length and I₁ be the current flowing through S₁, find an expression for mutual inductance M₁₂ of S₂ with respect to S₁.

OR
(ii) Two concentric coils having radii r₁ and r₂ are placed coaxially, where r₁ < r₂. Obtain an expression for mutual inductance M₁₂ of the inner coil with respect to the outer coil. Define self-inductance.`,
                    answer: `Mutual inductance is the property of a pair of coils by virtue of which each coil opposes any change of current in the other coil by inducing an emf in itself.  When a current I₁ flows through solenoid S₁, it produces a magnetic flux through S₂.  The mutual inductance M₁₂ of S₂ with respect to S₁ is defined as the ratio of the magnetic flux linked with S₂ to the current I₁ flowing through S₁.  Since the magnetic field inside S₁ is B₁ = μ₀n₁I₁, the flux through each turn of S₂ is B₁A₁ = μ₀n₁I₁πr₁².  The total flux linked with S₂ is N₂(μ₀n₁I₁πr₁²) where N₂ = n₂l is the total number of turns in S₂. Therefore, M₁₂ = N₂(μ₀n₁I₁πr₁²)/I₁ = μ₀n₁n₂πr₁²l.


OR


Consider two concentric coils of radii r₁ and r₂, with r₁ < r₂.  The magnetic field at the center of the inner coil due to the current I₂ in the outer coil is B₂ = μ₀I₂/(2r₂).  The magnetic flux through each turn of the inner coil is approximately B₂A₁ = (μ₀I₂/(2r₂))πr₁².  The total flux linked with the inner coil (N₁ turns) is N₁(μ₀I₂/(2r₂))πr₁².  Therefore, the mutual inductance M₁₂ of the inner coil with respect to the outer coil is M₁₂ = N₁(μ₀I₂/(2r₂))πr₁²/I₂ = (μ₀N₁πr₁²)/(2r₂). Self-inductance is the property of a coil by virtue of which it opposes any change in the current flowing through it by inducing an emf in itself.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '3(e)',
                    text: `(i) Arrange the following words so that it becomes a meaningful sentence.
“A parallel plate capacitor of very low frequency cannot pass through an alternating current.”
Write in brief about the need for displacement current.

OR
(ii) Write M (Microwaves), U (Ultraviolets), R (Radio waves), V (Visible waves), X (X-rays), I (Infrared waves), and G (Gamma rays) in the order of decreasing frequency. Give a short description of any one of the following: (A) Sky waves (B) Space waves`,
                    answer: `(i) An alternating current of very low frequency cannot pass through a parallel plate capacitor.  Displacement current is needed to explain the flow of current in a capacitor even when there is no conduction current.  Maxwell's equations predict that a changing electric field produces a magnetic field, which is the basis of displacement current. This ensures the continuity of current in circuits containing capacitors, satisfying the conservation of charge.


OR

(ii) G, X, U, V, I, M, R.

Sky waves are radio waves that are reflected back to the Earth by the ionosphere. The ionosphere is a layer of charged particles in the Earth's upper atmosphere.  Sky waves are used for long-distance communication because they can travel around the curvature of the Earth.  The frequency range suitable for sky wave propagation is limited by the ionospheric characteristics.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '3(f)',
                    text: `(i) A beam of light converges at a point P. If a lens is placed in the path of the convergent beam at a distance of 12cm from P, at what point does the beam converge if the lens is a convex lens of focal length 20cm? Draw a neat diagram of it.

OR
(ii) State the superposition principle of waves. Mention at least one example of a coherent source of light. What will be the phase difference between two light waves if the path difference between them is 2.5λ?`,
                    answer: `(i)  Let the point of convergence of the beam be P.  The lens is placed 12 cm from P.  Since the beam converges at P, P acts as a virtual object for the convex lens.  Therefore, the object distance, u = -12 cm (negative sign because it's a virtual object). The focal length, f = +20 cm (positive for a convex lens). Using the lens formula, 1/v - 1/u = 1/f, we get 1/v - 1/(-12) = 1/20. Solving this, we find v = +30 cm.  The beam will converge at a point 30 cm from the lens on the other side.

[Diagram: Draw a converging beam approaching a convex lens from the left. Show the lens at a distance of 12cm from the point P where the beam would have converged.  Draw the refracted rays converging at a point 30cm from the lens on the right. Label the object distance (-12cm), image distance (+30cm), and focal length (+20cm).]


OR

(ii) The superposition principle states that when two or more waves overlap, the resultant displacement at any point is the vector sum of the individual displacements at that point.  A laser is an example of a coherent source of light, emitting waves with a constant phase difference.

If the path difference between two light waves is 2.5λ, the phase difference is 2.5λ × (2π/λ) = 5π radians or 2.5 cycles.  This is equivalent to π radians, representing a phase difference of 180°.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '3(g)',
                    text: `(i) The kinetic energy of an electron is 120 eV. Calculate its momentum and speed.

OR
(ii) Write a few lines on any one of the following:
(A) Wave nature of matter
(B) Davisson and Germer experiment (no need to draw a diagram).`,
                    answer: `(i)  The kinetic energy (KE) of the electron is given as 120 eV.  We convert this to Joules: KE = 120 eV × 1.6 × 10⁻¹⁹ J/eV = 1.92 × 10⁻¹⁷ J.  Using the relativistic relation KE = (γ - 1)mc², where γ is the Lorentz factor, and since the electron's speed is likely non-relativistic (we'll check this later), we can approximate KE ≈ ½mv².  Therefore, the speed (v) can be calculated as v = √(2KE/m) = √(2 × 1.92 × 10⁻¹⁷ J / 9.1 × 10⁻³¹ kg) ≈ 6.49 × 10⁶ m/s.  This speed is much less than the speed of light, justifying our non-relativistic approximation.  The momentum (p) is then given by p = mv = (9.1 × 10⁻³¹ kg)(6.49 × 10⁶ m/s) ≈ 5.91 × 10⁻²⁴ kg m/s.


OR

(ii)  The wave nature of matter, proposed by de Broglie, suggests that all matter exhibits wave-like properties.  This is contrary to classical physics which treats matter as solely particles.  De Broglie's hypothesis postulates that the wavelength (λ) associated with a particle is inversely proportional to its momentum (p), given by λ = h/p, where h is Planck's constant. This wave-particle duality is a fundamental concept in quantum mechanics, explaining phenomena like electron diffraction.  The Davisson-Germer experiment provided experimental evidence supporting de Broglie's hypothesis by demonstrating the diffraction of electrons, a wave-like behavior.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q32',
                    
                    number: '3(h)',
                    text: `(i) Name the formula given below. Using the value 1.097x10⁷m⁻¹, if needed, find the wavelength of Hα line. Arrange Hα, Hβ, and Hγ lines in the spectrum of hydrogen in the order of decreasing wavelength.
$\frac{1}{\lambda} = R(\frac{1}{n_1^2} - \frac{1}{n_2^2})$

OR
(ii) Name the processes of the following nuclear reactions:
(A) ²³⁵U → ²³¹Th + ⁴He
(B) ³²P → ³²S + e⁻
(C) n → p + e⁻ + ν
(D) n + ²³⁸U → ¹⁴⁰Xe + ⁹⁴Sr + 2n
(E) ²H + ³H → ⁴He + e⁺ + ν + 0.42MeV
(F) n → p + e⁻ + ν`,
                    answer: `(i) The given formula is Rydberg formula for the wavelength of spectral lines in the hydrogen spectrum.  For Hα line, n₁ = 2 and n₂ = 3.  Substituting R = 1.097 x 10⁷ m⁻¹, we get:

1/λ = 1.097 x 10⁷ (1/2² - 1/3²) = 1.097 x 10⁷ (1/4 - 1/9) = 1.097 x 10⁷ (5/36) m⁻¹

λ = 36/(5 x 1.097 x 10⁷) m ≈ 656.3 nm

The order of decreasing wavelength is Hα > Hβ > Hγ.


OR

(ii) (A) Alpha decay; (B) Beta decay (β⁻ decay); (C) Beta decay (β⁻ decay); (D) Nuclear fission; (E) Nuclear fusion; (F) Beta decay (β⁻ decay).`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q33',
                    
                    number: '3(i)',
                    text: `(i) Draw a neat and labelled diagram of a full-wave rectifier indicating the… (The question is incomplete)`,
                    answer: `A full-wave rectifier uses four diodes arranged in a bridge configuration.  A sinusoidal input AC voltage is applied across the input terminals. During the positive half cycle, diodes D1 and D2 conduct, allowing current to flow through the load resistor in one direction. During the negative half cycle, diodes D3 and D4 conduct, allowing current to flow through the load resistor in the same direction as before.  This results in a pulsating DC output across the load resistor.  A diagram would show the four diodes arranged in a bridge, with the AC input across the top and bottom, and the load resistor connected across the output.`,
                    marks: '3',
                    type: 'long'
                }
            
            ]
        ,
            'section-4': [
                
                {
                    id: 'q34',
                    
                    number: '4',
                    text: `This section seems to be missing questions.`,
                    answer: `The question is missing.  Please provide the question to receive an answer.`,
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
      <div className="cont">
        <header>
          <h1>Physics PYQ Solutions - 2022</h1>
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

export default ExamSolutions;
