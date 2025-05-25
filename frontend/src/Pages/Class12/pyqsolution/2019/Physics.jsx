import React, { useState } from 'react';

const ExamSolutions1912Phy = () => {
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
                    text: `What did Meissner actually observe which is known as Meissner effect?`,
                    answer: `Meissner observed that when a superconductor is cooled below its critical temperature and placed in a magnetic field, it expels the magnetic field lines from its interior.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1(b)',
                    text: `A very interesting fact regarding electromagnetic waves can be seen with the help of a portable AM radio. What is it?`,
                    answer: `When you move away from a radio station's broadcast range, the amplitude of the received signal decreases, resulting in a weaker signal and reduced sound quality.  This demonstrates the inverse square law applicable to electromagnetic wave intensity.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '1(c)',
                    text: `Mention one similarity between Coulomb force and gravitational force acting between two stationary charges.`,
                    answer: `Both Coulomb force and gravitational force are inversely proportional to the square of the distance between the interacting objects.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '1(d)',
                    text: `Define mutual inductance of 1 Henry.`,
                    answer: `Two coils are said to have a mutual inductance of 1 Henry if a current changing at the rate of 1 ampere per second in one coil induces an electromotive force (emf) of 1 volt in the other coil.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '1(e)',
                    text: `If the radius of the first orbit of hydrogen atom is 5.3x10⁻¹¹m, what is the radius of the third orbit?`,
                    answer: `The radius of the nth orbit of a hydrogen atom is given by r<sub>n</sub> = n²r₁, where r₁ is the radius of the first orbit (5.3 x 10⁻¹¹ m).  Therefore, the radius of the third orbit (n=3) is 3² × 5.3 x 10⁻¹¹ m = 47.7 x 10⁻¹¹ m.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '1(f)',
                    text: `If the work function of two metals X and Y are 4.17 eV and 8.24x10⁻¹⁹J respectively, then for which metal lesser amount of energy will be required to emit an electron?`,
                    answer: `Metal X will require a lesser amount of energy.  This is because its work function (4.17 eV) is lower than that of metal Y (8.24 x 10⁻¹⁹ J ≈ 5.15 eV).  A lower work function means less energy is needed to overcome the binding energy of electrons and emit them.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '1(g)',
                    text: `Arrange the following communication methods/modes in descending order on the basis of their operating frequency.
(i) AM Radio transmission
(ii) Cellular communication
(iii) Sky wave propagation
(iv) Satellite communication`,
                    answer: `Satellite communication > Cellular communication > Sky wave propagation > AM Radio transmission`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '1(h)',
                    text: `The sparkle of a diamond can be explained by which phenomenon of light?`,
                    answer: `Total internal reflection.`,
                    marks: '1',
                    type: 'short'
                }
            
            ]
        ,
            'section-2': [
                
                {
                    id: 'q9',
                    
                    number: '2(a)',
                    text: `A magnetic dipole is oscillating in a magnetic field obeying the following expression.
$
\frac{d^2\theta}{dt^2} + \frac{mB}{I}\theta = 0$
What is the time period of oscillation and mention the nature of oscillation?`,
                    answer: `The given equation $\frac{d^2\theta}{dt^2} + \frac{mB}{I}\theta = 0$ represents a simple harmonic motion (SHM).  Comparing it with the standard SHM equation $\frac{d^2x}{dt^2} + \omega^2 x = 0$, we get $\omega^2 = \frac{mB}{I}$.  Therefore, the angular frequency is $\omega = \sqrt{\frac{mB}{I}}$. The time period T is given by $T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{I}{mB}}$. The oscillation is simple harmonic in nature.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '2(b)',
                    text: `You know that Ampere’s circuital law is mathematically expressed as given below. Also you know that this law was corrected by Maxwell and which is known as Ampere-Maxwell law. Write the general form of the law and name the additional term.`,
                    answer: `Ampere's circuital law in its original form is ∮B.dl = μ₀I, where I is the conduction current.  Maxwell's correction added the displacement current term, resulting in the Ampere-Maxwell law: ∮B.dl = μ₀(I + I<sub>d</sub>), where I<sub>d</sub> represents the displacement current.  The additional term is the displacement current.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '2(c)',
                    text: `Explain in brief — “Infrared waves are sometimes referred to as heat waves.”`,
                    answer: `Infrared waves are called heat waves because they are readily absorbed by water molecules in our body and other materials. This absorption increases the vibrational energy of the molecules, resulting in a rise in temperature.  We experience this as heat.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '2(d)',
                    text: `Under what conditions Doppler effect is called (i) red shift and (ii) blue shift?`,
                    answer: `(i) Red shift occurs when the source of light is moving away from the observer.  The observed wavelength of light increases, shifting it towards the red end of the spectrum.

(ii) Blue shift occurs when the source of light is moving towards the observer. The observed wavelength of light decreases, shifting it towards the blue end of the spectrum.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '2(e)',
                    text: `Draw a neat diagram to show lateral shift of a ray refracted through a parallel-sided slab. Indicate the lateral shift in the diagram by a double-headed arrow.`,
                    answer: `A ray of light incident on a parallel-sided glass slab obliquely refracts at the first surface and emerges parallel to the incident ray from the second surface.  However, the emergent ray is laterally displaced.  [Draw a diagram showing a ray of light incident on a parallel-sided slab at an angle. Show the refraction at both surfaces. The emergent ray should be parallel to the incident ray but shifted to the right (or left depending on the angle of incidence).  Indicate the lateral shift with a double-headed arrow labelled 'Lateral Shift'.]`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '2(f)',
                    text: `Define one coulomb charge. Two point charges at a distance r in air exert a force F on each other. At what distance will these charges experience the same force F in a medium of dielectric constant k?`,
                    answer: `One coulomb is the quantity of charge that, when placed at a distance of 1 metre from a similar charge in vacuum (or air), experiences a repulsive force of 9 × 10⁹ N.

In air (dielectric constant K=1), the force F between two point charges is given by Coulomb's law: F = (1/4πε₀) * (q₁q₂)/r².  In a medium of dielectric constant k, the force becomes F' = F/k = (1/4πε₀k) * (q₁q₂)/r².  For the force to remain the same (F' = F), the distance r must change to r' such that (1/4πε₀) * (q₁q₂)/r² = (1/4πε₀k) * (q₁q₂)/(r')².  Solving for r', we get r' = r√k.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '2(g)',
                    text: `Find the value of current I flowing from A to B in the following circuit.`,
                    answer: `Applying Kirchhoff's first law (junction rule) at point A, the current entering the junction (I) equals the sum of currents leaving the junction (2A + 3A). Therefore, I = 2A + 3A = 5A.  The current flowing from A to B is 5A.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '2(h)',
                    text: `Explain Lenz’s law from the principle of conservation of energy.`,
                    answer: `Lenz's law states that the direction of the induced current in a circuit is such that it opposes the change in magnetic flux that produced it.  This is a direct consequence of the principle of conservation of energy. If the induced current aided the change in magnetic flux, it would further increase the flux, inducing a larger current, and so on, resulting in a self-perpetuating process that would violate the conservation of energy by creating energy from nothing.  The opposing nature of the induced current ensures that energy is conserved; work must be done to overcome the opposing force generated by the induced current.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '2(i)',
                    text: `What is modulation index? If the maximum amplitude of an amplitude modulated wave is 10V and the minimum amplitude is 2V, what is the value of modulation index?`,
                    answer: `Modulation index (μ) is the ratio of the amplitude of the modulating signal to the amplitude of the carrier wave.  It represents the extent of modulation.  Given maximum amplitude (A<sub>max</sub>) = 10V and minimum amplitude (A<sub>min</sub>) = 2V, the modulation index is calculated as: μ = (A<sub>max</sub> - A<sub>min</sub>) / (A<sub>max</sub> + A<sub>min</sub>) = (10 - 2) / (10 + 2) = 8/12 = 2/3 = 0.67.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '2(j)',
                    text: `Obtain an expression for drift velocity of an electron in a conductor.`,
                    answer: `Consider a conductor with free electrons of number density 'n'.  When an electric field E is applied, each electron experiences a force eE, resulting in acceleration a = eE/m (where m is the mass of an electron).  However, electrons collide with the lattice ions, leading to relaxation time τ between collisions. The average velocity acquired between collisions is the drift velocity (v<sub>d</sub>).  Therefore, v<sub>d</sub> = aτ = (eE/m)τ.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '2(k)',
                    text: `Establish the relation between the focal length (f) and radius of curvature (R) for a spherical mirror.`,
                    answer: `For a spherical mirror, the focal length (f) is half of its radius of curvature (R).  This relationship is expressed as: f = R/2.`,
                    marks: '2',
                    type: 'short'
                }
            
            ]
        ,
            'section-3': [
                
                {
                    id: 'q20',
                    
                    number: '3(a)',
                    text: `There is an electric dipole on the X-y plane. Its dipole moment is 4x10⁻⁹ Cm. On the same plane there is also a uniform electric field of magnitude 5x10⁴ NC⁻¹. If the axis of the dipole makes an angle 30° with the electric field, calculate the magnitude of the torque acting on the dipole and also mention the direction of torque.`,
                    answer: `The torque τ acting on an electric dipole in a uniform electric field is given by  τ = pE sinθ, where p is the dipole moment, E is the electric field strength, and θ is the angle between the dipole moment vector and the electric field vector.  Substituting the given values, p = 4 × 10⁻⁹ Cm, E = 5 × 10⁴ NC⁻¹, and θ = 30°, we get:

τ = (4 × 10⁻⁹ Cm)(5 × 10⁴ NC⁻¹)(sin 30°) = 1 × 10⁻⁴ Nm.

The direction of the torque is perpendicular to both the dipole moment and the electric field, determined by the right-hand rule.  Since the dipole is in the x-y plane and the angle is 30°, the torque will be along the z-axis (out of the plane if the rotation is counterclockwise).`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '3(b)',
                    text: `The capacity of a parallel plate capacitor with air is 18 pF. When a dielectric material is inserted in the space between the plates, its capacity becomes 108 pF. Calculate the permittivity of the material. What is the material?`,
                    answer: `The capacitance of a parallel plate capacitor with air is given by C<sub>0</sub> = ε<sub>0</sub>A/d, where ε<sub>0</sub> is the permittivity of free space, A is the area of the plates, and d is the distance between them.  When a dielectric material with permittivity ε is inserted, the capacitance becomes C = εε<sub>0</sub>A/d = kC<sub>0</sub>, where k is the dielectric constant (k = ε/ε<sub>0</sub>).

Given C<sub>0</sub> = 18 pF and C = 108 pF, we have k = C/C<sub>0</sub> = 108 pF / 18 pF = 6.  Therefore, the dielectric constant of the material is 6.  The permittivity of the material is ε = kε<sub>0</sub> = 6ε<sub>0</sub>.  While NCERT doesn't explicitly list materials with their permittivities, a dielectric constant of 6 suggests a material like mica or possibly certain types of glass, though precise identification requires further data.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '3(c)',
                    text: `A current carrying solenoid is shown below. Show that the magnetic field intensity at point P be  $B = \frac{\mu_0 nI}{4\pi r^2}$, where the symbols have their usual meaning.`,
                    answer: `The given formula  B = μ₀nI/(4πr²) is incorrect for the magnetic field at a point P on the axis of a solenoid.  NCERT focuses on the magnetic field *inside* a long solenoid, which is given by B = μ₀nI, where n is the number of turns per unit length and I is the current.  The field outside a long solenoid is approximately zero.  The formula provided suggests a point P outside the solenoid and at a distance r from the center, which is not directly covered by standard NCERT derivations.  A derivation for the magnetic field at an external point would require Biot-Savart law and integration, which is beyond the scope of a typical NCERT class 12 syllabus.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '3(d)',
                    text: `Consider that the electric field amplitude of an electromagnetic wave is E<sub>y</sub> = 120 NC⁻¹ and its frequency is ν = 50 Hz. Determine B<sub>y</sub>, ω and k.`,
                    answer: `The amplitude of the magnetic field is related to the electric field amplitude by B<sub>y</sub> = E<sub>y</sub>/c, where c is the speed of light (3 x 10<sup>8</sup> m/s).  Therefore, B<sub>y</sub> = (120 NC⁻¹)/(3 x 10<sup>8</sup> m/s) ≈ 4 x 10<sup>-7</sup> T.  The angular frequency ω is related to the frequency ν by ω = 2πν = 2π(50 Hz) ≈ 314 rad/s. The wave number k is given by k = 2π/λ = ω/c = (314 rad/s)/(3 x 10<sup>8</sup> m/s) ≈ 1.05 x 10<sup>-6</sup> rad/m.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '3(e)',
                    text: `Show that the total energy of an electron in an atom is negative and it is $E = -\frac{e^2}{8\pi\epsilon_0 r}$. What is the significance of the negative energy.`,
                    answer: `The total energy of an electron in an atom is the sum of its kinetic energy (KE) and potential energy (PE).  The potential energy is given by PE = -e²/4πε₀r, where e is the electronic charge, ε₀ is the permittivity of free space, and r is the distance of the electron from the nucleus.  The kinetic energy is KE = e²/8πε₀r.  Therefore, the total energy E = KE + PE = e²/8πε₀r - e²/4πε₀r = -e²/8πε₀r.  The negative sign signifies that the electron is bound to the nucleus; energy must be supplied (positive work done) to remove the electron from the atom, i.e., to ionize the atom.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '3(f)',
                    text: `Name the only gate which is used in the following circuit. Write the truth table for each of the circuits. Identify the logic operation (i.e. OR, AND, NOT etc.) performed by the circuits.`,
                    answer: `The only gate used is the NAND gate.  The truth table for a NAND gate is:

| A | B | Output (A NAND B) |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

The circuit performs the NAND logic operation.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '3(g)',
                    text: `Two long straight thin conductors carrying currents I₁ and I₂ respectively along the same direction are placed parallel to each other at distance d in air. Find the force per unit length acting on any one of the conductors. Hence define one ampere.`,
                    answer: `The force per unit length between two long parallel conductors carrying currents I₁ and I₂ separated by a distance d in air is given by  F/l = μ₀I₁I₂/(2πd), where μ₀ is the permeability of free space (4π × 10⁻⁷ Tm/A).  This force is attractive if the currents are in the same direction and repulsive if they are in opposite directions.  One ampere is defined as that constant current which, if maintained in two straight parallel conductors of infinite length, of negligible circular cross-section, and placed 1 metre apart in vacuum, would produce between these conductors a force equal to 2 × 10⁻⁷ newton per metre of length.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '3(h)',
                    text: `Draw a ray diagram to show the correction of a myopic eye. The near point of a person with defective eye is 75 cm from the eye. Find the power of lens required to see clearly at 25 cm from the eye.`,
                    answer: `A myopic eye (nearsightedness) is corrected using a concave lens.  The ray diagram shows parallel rays of light from a distant object focused in front of the retina. A concave lens diverges these rays, shifting the focal point onto the retina.

To calculate the power of the lens:

The object distance (u) is -25 cm (sign convention: object distance is negative).  The image distance (v) is -75 cm (the near point, also negative as the image is formed on the same side as the object).

Using the lens formula: 1/f = 1/v - 1/u

1/f = 1/(-75) - 1/(-25) = -1/75 + 1/25 = 2/75

Therefore, f = 75/2 = 37.5 cm = 0.375 m

Power (P) = 1/f (where f is in meters)

P = 1/0.375 = 2.67 D

Therefore, a concave lens of power -2.67 D is required.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '3(i)',
                    text: `What are coherent sources? In a Young’s double slit experiment the intensity of light at a point on the screen where path difference is λ is k units. Find the intensity at a point where the path difference is 4λ.`,
                    answer: `Coherent sources are sources of light that emit waves with a constant phase difference.  In Young's double slit experiment, the intensity at a point on the screen is given by I = 4I₀cos²(Φ/2), where I₀ is the intensity of light from each slit and Φ is the phase difference. Path difference (Δx) and phase difference (Φ) are related by Φ = (2π/λ)Δx, where λ is the wavelength.  When the path difference is λ, the phase difference is 2π, resulting in constructive interference and maximum intensity (k units). When the path difference is 4λ, the phase difference is 8π, which also leads to constructive interference and maximum intensity. Therefore, the intensity at a point where the path difference is 4λ is also k units.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '3(j)',
                    text: `Explain the source of solar energy with the help of proton-proton cycle. What is the role of cadmium rods in a nuclear reactor?`,
                    answer: `Solar energy originates from nuclear fusion reactions occurring in the Sun's core.  The primary process is the proton-proton cycle, where four protons (hydrogen nuclei) fuse to form a helium nucleus, releasing a tremendous amount of energy in the process. This energy is then radiated outwards, reaching Earth as sunlight.  Cadmium rods in a nuclear reactor act as neutron absorbers, controlling the rate of the chain reaction.  By absorbing neutrons, they prevent the reaction from becoming uncontrolled and potentially dangerous.`,
                    marks: '3',
                    type: 'long'
                }
            
            ]
        ,
            'section-4': [
                
                {
                    id: 'q30',
                    
                    number: '4(a)',
                    text: `"The phenomenon of electro-magnetic induction has been technologically important application in the generation of alternating currents." Name the device which can generate alternating currents. Draw a neat diagram of it. A rectangular coil having area vector A and number of turns N is rotating in a magnetic field B with angular speed ω. If θ be the angle made by the area vector A with the field B at time t, derive an expression for alternating emf ε starting directly from Faraday’s law. Draw a graph to show the generated emf at time 0, T/4, T/2, 3T/4 and T.`,
                    answer: `The device that generates alternating currents is an AC generator (alternator).  A simple AC generator consists of a rectangular coil of N turns with area A, rotating with a constant angular speed ω in a uniform magnetic field B.

[Diagram: A rectangular coil rotating within a magnetic field.  The coil should be shown connected to slip rings and brushes.  Arrows indicating the direction of rotation and induced current should be included.]

According to Faraday's law of electromagnetic induction, the induced emf is given by the rate of change of magnetic flux. The magnetic flux (Φ) through the coil at any instant t is given by Φ = NBA cos θ = NBA cos(ωt), where θ = ωt is the angle between the area vector A and the magnetic field B at time t.

The emf induced in the coil is given by:

ε = -N(dΦ/dt) = -N d(NBA cos ωt)/dt = NBAω sin ωt

Since sin ωt varies sinusoidally with time, the induced emf ε is also alternating.  The maximum emf (ε<sub>0</sub>) is NBAω.

[Graph: A sine wave showing the variation of emf (ε) with time (t).  The values of emf at t = 0, T/4, T/2, 3T/4, and T should be clearly marked on the graph.  At t=0, ε=0; at t=T/4, ε=ε<sub>0</sub>; at t=T/2, ε=0; at t=3T/4, ε=-ε<sub>0</sub>; at t=T, ε=0.]`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '4(b)',
                    text: `State Kirchhoff’s (i) Junction rule and (ii) Loop rule. Determine the equivalent resistance of the network given below and the total current going out of the battery. Given, each resistor has resistance of 1.2 Ω.`,
                    answer: `Kirchhoff’s Junction Rule states that the algebraic sum of currents entering a junction is equal to the algebraic sum of currents leaving the junction.  Kirchhoff’s Loop Rule states that the algebraic sum of potential differences in any closed loop of a circuit is zero.

The given network consists of four 1.2 Ω resistors.  Two resistors are in series, their equivalent resistance is 1.2 Ω + 1.2 Ω = 2.4 Ω. This 2.4 Ω resistance is in parallel with another 1.2 Ω resistor. The equivalent resistance of this parallel combination is given by: 1/R<sub>eq</sub> = 1/2.4 Ω + 1/1.2 Ω = 5/2.4 Ω. Therefore, R<sub>eq</sub> = 2.4 Ω/5 = 0.48 Ω. This 0.48 Ω is in series with the last 1.2 Ω resistor.  Hence, the total equivalent resistance of the network is 0.48 Ω + 1.2 Ω = 1.68 Ω.

Assuming the battery voltage is V volts, the total current (I) going out of the battery is given by Ohm's law: I = V/R<sub>eq</sub> = V/1.68 Ω.  Without knowing the battery voltage (V), the numerical value of the current cannot be determined.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q32',
                    
                    number: '4(c)',
                    text: `You know that the modulated signal in amplitude modulation (AM) is expressed as given below
C<sub>m</sub>(t) = A<sub>c</sub> sin ω<sub>c</sub>t + m cos(ω<sub>c</sub> - ω<sub>m</sub>)t - m cos(ω<sub>c</sub> + ω<sub>m</sub>)t. Plot the frequency spectrum of the signal i.e. a plot of amplitude versus ω. Write what will happen if the modulation index m > 1. What are sidebands? Write the full forms of PAM, PDM, PWM and PPM.`,
                    answer: `The frequency spectrum of the AM modulated signal Cm(t) = Ac sin ωct + m cos(ωc - ωm)t - m cos(ωc + ωm)t will show a central peak at frequency ωc (carrier frequency) with amplitude Ac.  Two sidebands will appear, one at ωc - ωm (lower sideband) and another at ωc + ωm (upper sideband), each with amplitude mAc/2.

If the modulation index m > 1, overmodulation occurs. This leads to distortion of the modulated signal as the amplitude of the sidebands exceeds the carrier amplitude, resulting in a loss of information and non-linearity.  The signal will be clipped and the information will not be faithfully reproduced at the receiver.

Sidebands are the frequency components generated in the process of modulation, located above and below the carrier frequency. They contain the information signal.

PAM: Pulse Amplitude Modulation; PDM: Pulse Duration Modulation; PWM: Pulse Width Modulation; PPM: Pulse Position Modulation.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q33',
                    
                    number: '4(d)',
                    text: `A source of emf, V<sub>m</sub> Sin ωt is connected in series with an inductor L, capacitor C and resistor R. Calculate the impedance and resonant frequency of the circuit. Also write an application of the resonant circuit.`,
                    answer: `The given circuit is a series LCR circuit.  The impedance (Z) of the circuit is given by Z = √[R² + (ωL - 1/ωC)²], where R is the resistance, L is the inductance, C is the capacitance, and ω is the angular frequency (ω = 2πf, where f is the frequency).  Resonance occurs when the inductive reactance (ωL) equals the capacitive reactance (1/ωC), leading to minimum impedance.  The resonant frequency (f<sub>r</sub>) is calculated using the formula f<sub>r</sub> = 1/(2π√LC).  A key application of resonant circuits is in radio and television receivers, where they are used to select a specific radio frequency from a range of frequencies broadcast by different stations.  The resonant circuit is tuned to the desired frequency, allowing only that frequency to pass through and be amplified, while rejecting others.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q34',
                    
                    number: '4(e)',
                    text: `For refraction at a convex spherical surface of radius of curvature R from a medium of refractive index n₁ to a medium of refractive index n₂ (n₂ > n₁), establish the relation $
\frac{n_2}{v} - \frac{n_1}{u} = \frac{n_2 - n_1}{R}
$. What will be the behaviour of a convex lens of refractive index 1.47 when it is immersed in a liquid of refractive index 1.47?`,
                    answer: `Consider a convex spherical surface separating two media of refractive indices n₁ and n₂. Let a point object O be placed in the rarer medium (refractive index n₁) at a distance u from the pole P of the spherical surface. The image is formed at I in the denser medium (refractive index n₂) at a distance v from P.  Let a ray OA incident at A close to P, refract along AI.  Applying Snell's law at A, we have n₁sin i = n₂sin r.  Since A is close to P, i and r are small, so sin i ≈ i and sin r ≈ r.  Therefore, n₁i = n₂r.  From the geometry of the figure (refer to NCERT diagram for refraction at a single spherical surface), we have i = α + γ and r = γ - β. Substituting these in n₁i = n₂r, we get n₁(α + γ) = n₂(γ - β).  For small angles, α ≈ tan α = h/u, β ≈ tan β = h/v, and γ ≈ tan γ = h/R. Substituting these approximations, we get: n₁(h/u + h/R) = n₂(h/R - h/v).  Dividing by h and simplifying, we obtain the desired relation:  n₂/v - n₁/u = (n₂ - n₁)/R.

When a convex lens of refractive index 1.47 is immersed in a liquid of refractive index 1.47, the refractive index of the lens relative to the liquid becomes 1 (since n<sub>lens</sub>/n<sub>liquid</sub> = 1.47/1.47 = 1).  The lens will behave as a plane sheet of glass; it will not refract light and will not form an image.`,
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
          <h1>Physics PYQ Solutions - 2019</h1>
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

      .cont  h2 {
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

export default ExamSolutions1912Phy;
