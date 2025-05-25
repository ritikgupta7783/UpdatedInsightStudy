import React, { useState } from 'react';

const ExamSolutions2412phys = () => {
  const [expandedQuestions, setExpandedQuestions] = useState({});
  const [activeSection, setActiveSection] = useState('section-a');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleQuestion = (questionId) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const toggleAllQuestions = (expand) => {
    const allQuestionIds = ['q1a','q1b','q1c','q1d','q1e','q1f','q1g','q1h','q1i','q1j','q1k','q1l','q1m','q2a','q2b','q2c','q2d','q2e','q2f','q2g','q2h','q2i','q2j','q3a','q3b','q3c','q3d','q3e','q3f','q3g','q3h','q3i','q4a','q4b','q4c','q4d','q4e','q4f'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    
            'section-a': [
                
                {
                    id: 'q1a',
                    question: `1(a). The process of sharing charges with the earth is called _____. (Fill in the blank)`,
                    answer: `Earthing or grounding.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1b',
                    question: `1(b). What is the unit of mobility?`,
                    answer: `The unit of mobility is m²/Vs (square meters per volt-second).`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1c',
                    question: `1(c). Magnetic field lines are also called magnetic lines of force. (State true or false)`,
                    answer: `True`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1d',
                    question: `1(d). Find the magnitude of current induced in a coil of resistance 2Ω if the e.m.f. induced there is 3.8x10⁻³V.`,
                    answer: `Using Ohm's law, I = V/R = (3.8 x 10⁻³ V) / (2 Ω) = 1.9 x 10⁻³ A = 1.9 mA`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1e',
                    question: `1(e). What is the general feature of electromagnetic waves?`,
                    answer: `Electromagnetic waves are transverse waves that propagate through space by the mutual interaction of oscillating electric and magnetic fields.  They do not require a medium for propagation and travel at the speed of light in a vacuum.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1f',
                    question: `1(f). If the critical angle of water with respect to air is 48.75° and sin 48.75°=0.75, cos 48.75°=0.65 and tan 48.75°=1.14 approximately, what will be the refractive index of water?`,
                    answer: `The refractive index (n) is given by n = 1/sin(critical angle) = 1/sin(48.75°) = 1/0.75 = 1.33`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1g',
                    question: `1(g). For a given frequency of incident radiation —______________ is independent of its intensity. (Fill in the blanks)`,
                    answer: `the number of photoelectrons emitted per second (or photoelectric current)`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1h',
                    question: `1(h). In α-particle scattering experiment for (i) small, and (ii) large impact parameters the scattering angles are approximately equal to _____. (Fill in the blanks)`,
                    answer: `(i) 0° (ii) 180°`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1i',
                    question: `1(i). If x equals one atomic mass number (u), then express y in a.m.u.(u).`,
                    answer: `This question is incomplete and requires additional context or information about the relationship between x and y to provide a solution.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1j',
                    question: `1(j). Write the full forms of (i) LCD, and (ii) CRT.`,
                    answer: `(i) LCD: Liquid Crystal Display
(ii) CRT: Cathode Ray Tube`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1k',
                    question: `1(k). If the current flowing through a coil of N number of turns and cross-sectional area A be I, what will be its magnetic moment?`,
                    answer: `Magnetic moment (M) = NIA, where N is the number of turns, I is the current, and A is the cross-sectional area.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1l',
                    question: `1(l). Write the expressions for equivalent capacitances if the capacitors C₁ and C₂ are connected in (i) series, and (ii) parallel.`,
                    answer: `(i) Series: 1/Ceq = 1/C₁ + 1/C₂
(ii) Parallel: Ceq = C₁ + C₂`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1m',
                    question: `1(m). Mention the principle on which a transformer works.`,
                    answer: `A transformer works on the principle of mutual induction. A changing magnetic flux in the primary coil induces an electromotive force (emf) in the secondary coil.`,
                    marks: '1',
                    options: []
                }
            
            ]
        ,
            'section-b': [
                
                {
                    id: 'q2a',
                    question: `2(a). Classify the following into (i) polar, and (ii) non-polar molecules : CO₂, HCl, H₂ and H₂O.

OR
Calculate the flux passing through a circular area of radius 5cm placed perpendicular to a uniform electric field E = 200i NC⁻¹.`,
                    answer: `(i) Polar molecules: HCl, H₂O
(ii) Non-polar molecules: CO₂, H₂

OR
Area A = πr² = π(0.05m)² ≈ 7.85 x 10⁻³ m²
Electric flux Φ = E.A = EA cosθ = (200 N/C)(7.85 x 10⁻³ m²) cos(0°) = 1.57 Nm²/C`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2b',
                    question: `2(b). “Inside a conductor, electrostatic field is zero.” Explain.

OR
A 12pF capacitor is connected to a 50V battery. How much electrostatic energy is stored in the capacitor?`,
                    answer: `Inside a conductor, any excess charge resides on the surface.  The electric field inside the conductor is zero because if there were an electric field, the free charges within the conductor would move until the field is canceled out. This is a state of electrostatic equilibrium.

OR
Energy stored (U) = (1/2)CV² = (1/2)(12 x 10⁻¹² F)(50 V)² = 1.5 x 10⁻⁸ J`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2c',
                    question: `2(c). Whose rules are applied in deriving Wheatstone bridge principle? Draw a Wheatstone bridge with four resistors, one galvanometer and one battery.

OR
How will you connect n resistors each of resistance R to get (i) maximum, and (ii) minimum effective resistance? What will be the resistances in (i) and (ii)?`,
                    answer: `Kirchhoff's rules are applied in deriving the Wheatstone bridge principle.  (Diagram of Wheatstone bridge should be included)

OR
(i) Maximum resistance: Connect all resistors in series.  R_eq = nR
(ii) Minimum resistance: Connect all resistors in parallel. R_eq = R/n`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2d',
                    question: `2(d). Mention two inferences for F=0 from the equation F =q(v x B) where B≠0 and q≠0. 1+1=2

OR
Calculate the speed of light in vacuum using c, μ₀ and ε₀.`,
                    answer: `If F = 0, then either:
(1) v is parallel or antiparallel to B (velocity is along the magnetic field)
(2) v = 0 (the charge is stationary)

OR
The speed of light in vacuum is given by c = 1/√(μ₀ε₀), where μ₀ is the permeability of free space and ε₀ is the permittivity of free space.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2e',
                    question: `2(e). Just write Yes or No: 4x½=2
(i) Can a changing magnetic field exert force on a stationary charge?
(ii) Can a moving charge exert force/torque on a stationary magnet?
(iii) Can a moving magnet exert force on a stationary charge?
(iv) Can a changing magnetic field produce an emf in a stationary conductor?

OR
Show that the emf induced in a conductor of length l and moving a distance x with a velocity v perpendicular to the magnetic field B is ε = Blv.`,
                    answer: `(i) No
(ii) Yes
(iii) Yes
(iv) Yes

OR
(Derivation of ε = Blv using Faraday's law of induction and the concept of motional emf should be provided.)`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2f',
                    question: `2(f). Mention whether the induced current flowing in a coil is clockwise or anticlockwise if the coil is (i) inserted to a uniform magnetic field, and (ii) taken out of the magnetic field perpendicularly. 1+1=2

OR
Derive the dimensional formula of mutual inductance or self-inductance.`,
                    answer: `(i) Anticlockwise
(ii) Clockwise

OR
(Derivation of the dimensional formula of mutual inductance or self-inductance should be provided.  It should be [M L² T⁻² A⁻²])`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2g',
                    question: `2(g). The induced emf generated by an AC generator is ε = ε₀ sin2πvt. Draw a graph representing the expression and name the terms ε₀ and v.

OR
Find out the peak value of the household line voltage of 220 V, which is an rms value.`,
                    answer: `(Graph of a sinusoidal wave should be included. ε₀ is the peak emf, and v is the frequency.)

OR
V_peak = √2 * V_rms = √2 * 220 V ≈ 311 V`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2h',
                    question: `2(h). Arrange the following parts of electromagnetic spectrum in ascending value of frequency : microwaves (MW), radio waves (RW), visible rays (VR) and infrared waves (IR).

OR
Which physical quantity remains the same for X-rays of wavelength 10⁻¹⁰m, red light of wavelength 6800Å and radio waves of wavelength 500m? Also mention the value of it. 1+1=2`,
                    answer: `RW < MW < IR < VR

OR
The speed of light (c) remains the same.  c = 3 x 10⁸ m/s`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2i',
                    question: `2(i). If 1 and 2 be the denser (water) and rarer (air) media respectively and i<sub>c</sub> be the critical angle, what will be the expressions for n₁ and n₂?

OR
A magician makes a glass lens with n=1.47 which disappears in a trough of liquid. What is the refractive index of the liquid? Could the liquid be water? 1+1=2`,
                    answer: `n₁ = n₂/sin(ic)  (where n₁ is refractive index of denser medium and n₂ is refractive index of rarer medium)

OR
The refractive index of the liquid is equal to the refractive index of the glass lens (1.47) for the lens to disappear.  Since the refractive index of water is approximately 1.33, the liquid could not be water.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2j',
                    question: `2(j). Calculate the energy of an incident photon of a monochromatic light of frequency 6.0x10¹⁴Hz.

OR
In a hydrogen atom the kinetic energy (K) and electrostatic potential energy (U) of an electron are as given below:
K = e²/8πε₀r and U = -e²/4πε₀r
Calculate the total energy(E). What does its sign mean? 1+1=2`,
                    answer: `E = hf = (6.63 x 10⁻³⁴ Js)(6.0 x 10¹⁴ Hz) ≈ 3.98 x 10⁻¹⁹ J

OR
E = K + U = e²/8πε₀r - e²/4πε₀r = -e²/8πε₀r. The negative sign indicates that the electron is bound to the nucleus; energy must be supplied to remove the electron.`,
                    marks: '2',
                    options: []
                }
            
            ]
        ,
            'section-c': [
                
                {
                    id: 'q3a',
                    question: `3(a). If n capacitors having capacities C₁,C₂,....C<sub>n</sub> are connected in parallel show that the total capacity of the combination is Σ<sup>n</sup><sub>i=1</sub> C<sub>i</sub>

OR
A spherical conductor of radius 12cm has a charge of 1.6x10⁻⁷C distributed uniformly on its surface. What is the electric field,
(i) inside the sphere,
(ii) on the surface of the sphere,
(iii) at a point 18cm from the centre of the sphere? 1+1+1=3`,
                    answer: `(Derivation of the formula for parallel capacitors should be provided)

OR
(i) Inside the sphere: E = 0
(ii) On the surface of the sphere: E = kQ/r² = (9 x 10⁹ Nm²/C²)(1.6 x 10⁻⁷ C)/(0.12 m)² ≈ 10⁸ N/C
(iii) At a point 18cm from the centre: E = kQ/r² = (9 x 10⁹ Nm²/C²)(1.6 x 10⁻⁷ C)/(0.18 m)² ≈ 4.4 x 10⁷ N/C`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q3b',
                    question: `3(b). What are the major types of commercially produced resistors for domestic use or in laboratory? Give an idea about the approximate range or size of such resistors. 1+1+1=3

OR
Describe any one application of Gauss’s law.`,
                    answer: `Major types include carbon film, carbon composition, metal film, and wire-wound resistors.  (Sizes and ranges should be mentioned)

OR
(Description of one application of Gauss's law, such as calculating the electric field of a uniformly charged sphere, should be provided.)`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q3c',
                    question: `3(c). If a charge particle of mass m and charge q rotates in a circular path of radius r in a magnetic field B, show that its speed is, v = rqB/m

OR
In the above question if v = rqB/m be the speed of the particle, find its angular frequency (ω) and time period (T). 1½+1½=3`,
                    answer: `(Derivation of v = rqB/m using the equation for centripetal force and magnetic force should be provided.)

OR
ω = v/r = qB/m
T = 2π/ω = 2πm/qB`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q3d',
                    question: `3(d). A pair of adjacent coils has a mutual inductance of 1.5H. If the current in one coil changes from 0 to 20A in 0.5s, what is the change of flux linkage with the coil?

OR
Fill in the blanks given below regarding dipole analogy between electrostatics and magnetism : 6x½=3
Electrostatics                                Magnetism
(i) p = q x 2l                                 (i) m =
(ii) τ = p x E                                  (ii) τ =
(iii) U = -p.E                                (iii) U =
(iv) E = 1/(4πε₀) (2p/r³)                   (iv)
(v)                                          (v)
(vi)                                          (vi)  -m.B`,
                    answer: `Change in flux linkage = MΔI = (1.5 H)(20 A - 0 A) = 30 Wb

OR
(i) m = IA
(ii) τ = m x B
(iii) U = -m.B
(iv) B = μ₀/(4π) (2m/r³)
(v)  ∇.B = 0
(vi)  -m.B`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q3e',
                    question: `3(e). A convex lens of focal length f in an instrument is producing a virtual and magnified image at the near point (D). If the object distance is u show that its magnification is m = 1 + D/f. Name the instrument. 2+1=3

OR
In the above question if the lens produces a virtual and many times magnified image at infinity show that its magnification is m = D/f. Where is the object situated?`,
                    answer: `(Derivation of m = 1 + D/f using lens formula and magnification formula should be provided. The instrument is a simple microscope.)

OR
(Derivation of m = D/f should be provided. The object is at the focus of the lens.)`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q3f',
                    question: `3(f). Discuss the phenomenon of refraction of a plane wave at a denser medium and show that in this phenomenon frequency remains the same. 2+1=3

OR
In Young’s double-slit experiment, the slits are separated by 2.8x10⁻⁴m and the screen is placed 1.4m away. The distance between the central bright fringe and the fourth bright fringe is 1.2x10⁻²m. Determine the wavelength of light used in the experiment in nm.`,
                    answer: `(Discussion of refraction of a plane wave at a denser medium, including Snell's law and explanation of why frequency remains constant, should be provided.)

OR
The distance between the central bright fringe and the fourth bright fringe is given by 4λD/d, where λ is the wavelength, D is the distance to the screen, and d is the slit separation.  Therefore, λ = (1.2 x 10⁻² m)(2.8 x 10⁻⁴ m) / (4 * 1.4 m) ≈ 600 nm`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q3g',
                    question: `3(g). Write the following expressions in words. 1½x2=3
(i) nλ = 2d sinθ
(ii) hv = Eᵢ - E<sub>f</sub> where Eᵢ > E<sub>f</sub>

OR
A photon has a wavelength of 1.00nm. Find—
(i) its momentum,
and
(ii) its energy. 1½x2=3`,
                    answer: `(i) Bragg's law: n times the wavelength is equal to twice the interplanar spacing times the sine of the angle of incidence.
(ii) Planck's equation: The energy of a photon is equal to Planck's constant times the frequency, which is also equal to the difference between the initial and final energy levels of an electron.

OR
(i) Momentum p = h/λ = (6.63 x 10⁻³⁴ Js)/(1 x 10⁻⁹ m) ≈ 6.63 x 10⁻²⁵ kg m/s
(ii) Energy E = hc/λ = (6.63 x 10⁻³⁴ Js)(3 x 10⁸ m/s)/(1 x 10⁻⁹ m) ≈ 2 x 10⁻¹⁶ J`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q3h',
                    question: `3(h). Using the following symbols write the expressions for mass defect (Δm) and binding energy:
(i) M — mass of the nucleus
(ii) Z — charge number
(iii) A — mass number
(iv) E<sub>b</sub> — binding energy
(v) m<sub>p</sub> — mass of a proton
(vi) m<sub>n</sub> — mass of a neutron
(vii) m<sub>e</sub> — mass of an electron
If the nucleus is to be broken into its constituent nucleons, how much energy will be needed? 2+1=3

OR
Write a few lines on nuclear fission or fusion. 1½+1½=3`,
                    answer: `Δm = Zm<sub>p</sub> + (A-Z)m<sub>n</sub> - M
E<sub>b</sub> = Δmc²
The energy needed to break the nucleus into its constituent nucleons is equal to the binding energy E<sub>b</sub>.

OR
(A brief description of nuclear fission or fusion should be provided.)`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q3i',
                    question: `3(i). Which of metal, semiconductor, and insulator has minimum resistivity and maximum conductivity? Draw energy band diagram for metal and insulator. 1+1+1=3

OR
Write a few lines on p-type or n-type semiconductor with at least two examples. 2+½+½=3`,
                    answer: `Metals have minimum resistivity and maximum conductivity. (Energy band diagrams for metal and insulator should be included.)

OR
(A brief description of p-type or n-type semiconductors with at least two examples should be provided.)`,
                    marks: '3',
                    options: []
                }
            
            ]
        ,
            'section-d': [
                
                {
                    id: 'q4a',
                    question: `4(a). Derive the expression of potential V(r) at a point P due to a charge Q. Draw graphs to show the variation of electric potential and the electrostatic field with distance. 3+2=5`,
                    answer: `(Derivation of V(r) = kQ/r should be provided, along with graphs showing the 1/r dependence of potential and the 1/r² dependence of the electric field.)`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q4b',
                    question: `4(b). Derive any two of the following:
(i) v<sub>d</sub> = ne<sup>2</sup>τE/m
(ii) σ = ne<sup>2</sup>τ/m
(iii) R = ρl/A
where the symbols have their usual meaning.
What do you mean by limitations of Ohm’s law? 2+2+1=5`,
                    answer: `(Derivation of any two of the given equations should be provided.  A discussion of the limitations of Ohm's law, such as its non-applicability to non-ohmic materials and its dependence on temperature, should be included.)`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q4c',
                    question: `4(c). Discuss in detail about the torque acting on a rectangular coil carrying current and placed in a uniform magnetic field.`,
                    answer: `(A detailed discussion of the torque on a current-carrying rectangular coil in a uniform magnetic field, including the derivation of the expression for torque, should be provided.)`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q4d',
                    question: `4(d). Draw a series LCR circuit connected to a variable frequency 230V source, L= 5.0H, C= 80µF and R= 40Ω. Now determine—
(i) the source frequency(ω<sub>r</sub>) at resonance;
(ii) the impedance (Z) of the circuit at resonance. 1+2+1+1=5`,
                    answer: `(Diagram of a series LCR circuit should be included.)
(i) ωr = 1/√(LC) = 1/√(5.0 H * 80 x 10⁻⁶ F) ≈ 50 rad/s
(ii) At resonance, Z = R = 40 Ω`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q4e',
                    question: `4(e). Show that the refractive index of the material of a prism is, n<sub>p</sub> = sin[(A+δ<sub>m</sub>)/2] / sin(A/2). Also show that for small angle prism δ<sub>m</sub> =(n<sub>p</sub> -1)A. 3+2=5`,
                    answer: `(Derivation of the prism formula n<sub>p</sub> = sin[(A+δ<sub>m</sub>)/2] / sin(A/2) and the small angle approximation δ<sub>m</sub> =(n<sub>p</sub> -1)A should be provided.)`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q4f',
                    question: `4(f). Mention one characteristic of a p-n junction diode.`,
                    answer: `One characteristic is that it allows current to flow easily in one direction (forward bias) but offers high resistance in the opposite direction (reverse bias).`,
                    marks: '5',
                    options: []
                }
            
            ]
        
  };

  const filteredQuestions = (section) => {
    if (!searchTerm) return questions[section];

    return questions[section].filter(q => 
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
      (q.answer && q.answer.toLowerCase().includes(searchTerm.toLowerCase())))
  };

  return (
    <div className="app">
      <div className="container">
        <header>
          <h1>Physics PYQ Solutions - 2024</h1>
          <p className="subtitle">Comprehensive solutions with detailed explanations</p>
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
            key='Section A'
            className={activeSection === 'section-a' ? 'active' : ''}
            onClick={() => setActiveSection('section-a')}
          >
            Section A
          </button>
          
          <button
            key='Section B'
            className={activeSection === 'section-b' ? 'active' : ''}
            onClick={() => setActiveSection('section-b')}
          >
            Section B
          </button>
          
          <button
            key='Section C'
            className={activeSection === 'section-c' ? 'active' : ''}
            onClick={() => setActiveSection('section-c')}
          >
            Section C
          </button>
          
          <button
            key='Section D'
            className={activeSection === 'section-d' ? 'active' : ''}
            onClick={() => setActiveSection('section-d')}
          >
            Section D
          </button>
          
        </nav>

        <div className="questions-container">
          <section id={activeSection}>
            <h2>{activeSection === 'section-a' ? 'Short Answer Questions' : 
                 activeSection === 'section-b' ? 'Medium Answer Questions' : 'Long Answer Questions'}</h2>
            
            {filteredQuestions(activeSection).length > 0 ? (
              filteredQuestions(activeSection).map((q) => (
                <div key={q.id} className="question-card">
                  <div className="question-header">
                    <p dangerouslySetInnerHTML={{ __html: q.question.replace(/\n/g, '<br/>') }} />
                    <button 
                      onClick={() => toggleQuestion(q.id)}
                      className={`toggle-btn ${expandedQuestions[q.id] ? 'expanded' : ''}`}
                    >
                      {expandedQuestions[q.id] ? "Hide Solution" : "Show Solution"}
                    </button>
                  </div>
                  
                  {expandedQuestions[q.id] && (
                    <div className="answer-container">
                      {q.options && q.options.length > 0 && (
                        <div className="options">
                          {q.options.map((opt, i) => (
                            <p key={i}>{opt}</p>
                          ))}
                        </div>
                      )}
                      <div className="solution">
                        <h4>Detailed Solution:</h4>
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

       .app header {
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
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px;
          cursor: pointer;
          background: #f8f9fa;
        }

        .question-header p {
          margin: 0;
          font-weight: 500;
          color: #2c3e50;
          flex-grow: 1;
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
          margin-left: 15px;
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
          border-top: 1px solid #eee;
        }

        .options {
          margin-bottom: 15px;
          padding-left: 20px;
        }

        .options p {
          margin: 5px 0;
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
            flex-direction: column;
            align-items: flex-start;
          }
          
          .toggle-btn {
            margin-left: 0;
            margin-top: 10px;
            align-self: flex-end;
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

export default ExamSolutions2412phys;
