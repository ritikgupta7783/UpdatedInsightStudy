import React, { useState } from 'react';

const ExamSolutions2012chem = () => {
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
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    
            'section-a': [
                
                {
                    id: 'q1',
                    
                    number: '1',
                    text: `Choose the correct answer:
When temperature of a solution increases then —
(a) Molarity decreases and molality increases
(b) Molality decreases and molarity increases
(c) No change occurs for both molarity and molality
(d) Molarity increases and no change in molality.`,
                    answer: `(d) Molarity increases and no change in molality.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '2',
                    text: `Explain the galvanic cell in which the following reaction takes place. Further show which of the electrode is negatively charged. Zn(s) + 2Ag⁺(aq) → Zn²⁺(aq) + 2Ag(s)`,
                    answer: `A galvanic cell for the given reaction consists of a zinc electrode (anode) immersed in a Zn²⁺(aq) solution and a silver electrode (cathode) immersed in an Ag⁺(aq) solution.  The two solutions are connected by a salt bridge to allow ion flow and maintain electrical neutrality.  At the anode, Zn(s) is oxidized to Zn²⁺(aq) releasing electrons, while at the cathode, Ag⁺(aq) is reduced to Ag(s) consuming electrons. The zinc electrode (anode) is negatively charged because it releases electrons.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '3',
                    text: `What is observed when a beam of light is passed through a colloidal solution?`,
                    answer: `When a beam of light is passed through a colloidal solution, the path of the light beam becomes visible. This is known as the Tyndall effect.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '4',
                    text: `Which form of iron is the purest form of commercial iron?`,
                    answer: `Wrought iron.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '5',
                    text: `Arrange the following in the order of increasing bond dissociation enthalpy: F₂, Cl₂, Br₂, I₂`,
                    answer: `I₂ < Br₂ < Cl₂ < F₂`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '6',
                    text: `Which of the following alkyl halides is more reactive towards SN₁ reaction and why?
CH₃ — CH — CH₂ — Cl     CH₃ — CH₂ — CH₂ — Cl
     |     |
     CH₃     CH₃`,
                    answer: `CH₃ — CH — CH₂ — Cl is more reactive towards SN₁ reaction.  This is because the tertiary alkyl halide forms a more stable carbocation intermediate (tertiary carbocation) during the reaction compared to the primary carbocation formed from CH₃ — CH₂ — CH₂ — Cl.  Greater stability of the carbocation leads to a faster SN₁ reaction rate.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '7',
                    text: `Explain Reimer-Tiemann reaction.`,
                    answer: `The Reimer-Tiemann reaction is a chemical reaction used to convert phenols into salicylaldehydes.  It involves the reaction of a phenol with chloroform in the presence of a strong base (like NaOH) to introduce a formyl group (-CHO) at the ortho position.  The reaction proceeds through the formation of a dichlorocarbene intermediate, which then attacks the aromatic ring.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '8',
                    text: `Arrange the following compounds in increasing order of their acid strength:
CH₃CH₂CH(Br)COOH, CH₃CH(Br)CH₂COOH, (CH₃)₂CHCOOH, (CH₃)₃CCOOH`,
                    answer: `The increasing order of acid strength is: (CH₃)₃CCOOH < (CH₃)₂CHCOOH < CH₃CH(Br)CH₂COOH < CH₃CH₂CH(Br)COOH.  Acid strength is determined by the stability of the conjugate base formed after losing a proton.  Electron-withdrawing groups stabilize the conjugate base, increasing acidity.  The closer the electron-withdrawing bromine atom is to the carboxyl group, the greater the stabilization and hence the stronger the acid.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '9',
                    text: `(a) Give the significance of a ‘lattice point’. Which point defect increases the density of a crystal? 1+1=2
(b) Define a semiconductor. Classify each of the following as being either a p-type or an n-type semiconductor: 1+(½+½)=2
(a) Ge doped with In
(b) B doped with Si`,
                    answer: `(a) A lattice point represents the position of a constituent particle (atom, ion or molecule) in a crystal lattice.  Interstitial defects increase the density of a crystal.

(b) A semiconductor is a material whose electrical conductivity lies between that of a conductor and an insulator.  (a) Ge doped with In is a p-type semiconductor. (b) B doped with Si is a p-type semiconductor.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '10',
                    text: `Why are ionic solids electrical conductors in the molten state but not in the solid state?`,
                    answer: `In the solid state, ions are held tightly in a fixed lattice structure, restricting their movement and preventing the flow of charge.  However, when molten, the ions are free to move, allowing the flow of electric current.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '11',
                    text: `Define the following terms (any four): 1x4=2
(i) Krafft temperature
(ii) Mole fraction
(iii) Isotonic solutions
(iv) van't Hoff factor
(v) Ideal solution`,
                    answer: `(i) Krafft temperature: The temperature above which the solubility of a surfactant in water increases sharply, forming micelles.

(ii) Mole fraction: The ratio of the number of moles of a particular component to the total number of moles of all components present in a solution.  For component A, it is given by:  X<sub>A</sub> = n<sub>A</sub> / (n<sub>A</sub> + n<sub>B</sub> + ...), where n represents the number of moles.

(iii) Isotonic solutions: Solutions having the same osmotic pressure at a given temperature.

(iv) van't Hoff factor (i): The ratio of the actual number of particles produced when a substance is dissolved to the number of formula units dissolved.  It accounts for the dissociation or association of solute particles in a solution.

(v) Ideal solution: A solution that obeys Raoult's law over the entire range of concentrations.  The interactions between the molecules of the components are similar to the interactions between the molecules of the same component.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '12',
                    text: `(a) A solution is obtained by mixing 300g of 25% solution and 400g of 40% solution by mass. Calculate the mass percentage (w/w) of solute in the resulting solution.
OR
(b) A 1.00 molal aqueous solution of trichloroacetic acid (CCl₃COOH) is heated to its boiling point. The solution has a boiling point of 100.18°C. Determine the van’t Hoff factor for trichloroacetic acid. (K<sub>b</sub> for water = 0.512 K kg mol⁻¹)`,
                    answer: `**(a)** Mass of solute in 300g of 25% solution = (25/100) × 300g = 75g
Mass of solute in 400g of 40% solution = (40/100) × 400g = 160g
Total mass of solute = 75g + 160g = 235g
Total mass of solution = 300g + 400g = 700g
Mass percentage (w/w) of solute = (235g/700g) × 100% = 33.57%


**(b)** ΔTb = Kb × m × i
where ΔTb is the elevation in boiling point, Kb is the molal elevation constant, m is the molality, and i is the van't Hoff factor.
Given: ΔTb = 100.18°C - 100°C = 0.18°C, Kb = 0.512 K kg mol⁻¹, m = 1.00 molal
0.18 = 0.512 × 1 × i
i = 0.18 / 0.512 ≈ 0.35
The van't Hoff factor for trichloroacetic acid is approximately 0.35.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '13',
                    text: `Define molar conductivity of a solution. Explain how molar conductivity changes with change in concentration of solution for a weak and a strong electrolyte. 1+1=2`,
                    answer: `Molar conductivity (Λm) is defined as the conductivity of a solution containing one mole of electrolyte.  For strong electrolytes, Λm increases slightly with dilution (decrease in concentration) as interionic attractions decrease. For weak electrolytes, Λm increases significantly with dilution because the degree of dissociation increases substantially with decreasing concentration.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '14',
                    text: `Write the reactions that occur at the cathode during the electrolysis of aqueous silver chloride.
Ag⁺(aq) + e⁻ → Ag(s)  E° = +0.80V
H⁺(aq) + e⁻ → ½H₂(g)  E° = 0.00V
On the basis of their standard reduction electrode potential (E°) values, which reaction is feasible at the cathode and why?`,
                    answer: `At the cathode, reduction occurs.  Comparing the standard reduction potentials, Ag⁺(aq) + e⁻ → Ag(s) (E° = +0.80V) has a higher positive value than H⁺(aq) + e⁻ → ½H₂(g) (E° = 0.00V).  Therefore, the reduction of Ag⁺ ions to Ag is more feasible at the cathode because it has a higher tendency to get reduced.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '15',
                    text: `State Kohlrausch’s law of independent migration of ions. Write an expression for the molar conductivity of acetic acid at infinite dilution according to Kohlrausch’s law.`,
                    answer: `Kohlrausch's law states that the limiting molar conductivity of an electrolyte at infinite dilution is the sum of the individual contributions of its cations and anions.  For acetic acid (CH₃COOH), the expression for molar conductivity at infinite dilution (Λ₀) is: Λ₀(CH₃COOH) = λ₀(CH₃COO⁻) + λ₀(H⁺), where λ₀(CH₃COO⁻) and λ₀(H⁺) represent the limiting molar conductivities of acetate ion and hydrogen ion respectively.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '16',
                    text: `(a) A reaction is first order in A and second order in B.
(a) Write the differential rate equation.
(b) How is the rate affected on increasing the concentration of B three times? 1+1=2
OR
(b) For a certain chemical reaction, variation in the concentration [R] vs time (s) plot is given below.
-ln[R] vs t(s)
For this reaction:
(i) What is the order of the reaction?
(ii) What is the unit of rate constant k?
(iii) Write the relationship between k and t₁/₂.
(iv) What does the slope of the above line indicate?`,
                    answer: `(a) (a) The differential rate equation is: Rate = k[A][B]²  (b) Increasing the concentration of B three times will increase the rate by a factor of 3² = 9.

OR

(b) (i) The order of the reaction is first order.  (ii) The unit of the rate constant k is s⁻¹. (iii) The relationship between k and t₁/₂ is: t₁/₂ = 0.693/k. (iv) The slope of the line represents the rate constant k.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '17',
                    text: `What are “minerals” and “ores”? Differentiate between them. 1+1=2
OR
(b) What are roasting and calcination? Explain with a chemical equation of each. 1+1=2`,
                    answer: `Minerals are naturally occurring inorganic solids with a definite chemical composition and a crystalline structure. Ores are minerals or rocks that contain sufficient quantities of valuable metallic minerals to make their extraction economically viable.  The key difference is that all ores are minerals, but not all minerals are ores.  For example, bauxite is an ore of aluminium, but quartz is a mineral that may not be considered an ore unless it contains economically viable amounts of a valuable substance.


OR

Roasting is a process involving heating of the concentrated ore in the presence of air to convert the metal sulfide into metal oxide. For example, the roasting of zinc sulfide: 2ZnS(s) + 3O₂(g) → 2ZnO(s) + 2SO₂(g). Calcination is the process of heating the concentrated ore in the absence or limited supply of air to remove volatile impurities like moisture, carbon dioxide, etc. For example, the calcination of limestone: CaCO₃(s) → CaO(s) + CO₂(g).`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '18',
                    text: `Explain the bleaching action of chlorine.  Why is Cr²⁺ reducing and Mn³⁺ oxidizing when both have d⁴ configuration?`,
                    answer: `Chlorine bleaches by oxidizing the coloured substances to colourless substances.  It does this by releasing nascent oxygen which is a strong oxidizing agent.  Cr²⁺ is reducing and Mn³⁺ is oxidizing despite both having a d⁴ configuration due to their different electronic configurations and relative stability of their higher and lower oxidation states. Cr²⁺ readily loses an electron to attain the stable Cr³⁺ (d³ configuration, half-filled t2g orbitals), making it a reducing agent.  Mn³⁺, on the other hand, readily gains an electron to achieve the more stable Mn²⁺ (d⁵ configuration, half-filled d orbitals), making it an oxidizing agent.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '19',
                    text: `For a first order reaction, show that the time required for 99% completion is twice the time required for the completion of 90% of the reaction.`,
                    answer: `For a first-order reaction, the integrated rate law is given by:  ln(A<sub>t</sub>/A<sub>0</sub>) = -kt, where A<sub>0</sub> is the initial concentration, A<sub>t</sub> is the concentration at time t, and k is the rate constant.

For 90% completion, A<sub>t</sub> = 0.1A<sub>0</sub>. Substituting this into the integrated rate law gives: ln(0.1A<sub>0</sub>/A<sub>0</sub>) = -kt<sub>90</sub>, which simplifies to  ln(0.1) = -kt<sub>90</sub>.  Therefore, t<sub>90</sub> = -ln(0.1)/k.

For 99% completion, A<sub>t</sub> = 0.01A<sub>0</sub>.  Substituting this gives: ln(0.01A<sub>0</sub>/A<sub>0</sub>) = -kt<sub>99</sub>, simplifying to ln(0.01) = -kt<sub>99</sub>. Therefore, t<sub>99</sub> = -ln(0.01)/k.

Since ln(0.01) = 2ln(0.1), it follows that t<sub>99</sub> = 2t<sub>90</sub>.  Thus, the time required for 99% completion is twice the time required for 90% completion.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '20',
                    text: `(a) What are emulsions? What are their different types? Give an example of each type. 1+1+1=3
OR
(b) What is shape selective catalysis? Describe some features of catalysis by zeolites. 1+2=3`,
                    answer: `(a) Emulsions are mixtures of two immiscible liquids, where one liquid is dispersed as small droplets within the other.  There are two types: oil-in-water (o/w) emulsions, where oil droplets are dispersed in water (e.g., milk), and water-in-oil (w/o) emulsions, where water droplets are dispersed in oil (e.g., butter).


OR

(b) Shape-selective catalysis is a process where the catalytic reaction is influenced by the pore structure of the catalyst.  Zeolites, being microporous aluminosilicates, exhibit shape selectivity.  Features of catalysis by zeolites include their ability to selectively adsorb reactants based on molecular size and shape, leading to increased reaction rates and selectivity for specific products.  Their acidic sites also play a crucial role in catalyzing various reactions.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '21',
                    text: `(a) Answer the following:
(i) What is lanthanide contraction? Why is actinide contraction greater from element to element than lanthanide contraction? 1+1=2
(ii) Why are Ti⁴⁺ salts colourless while Cu²⁺ salts are coloured?
OR
(b) Answer the following:
(i) Use Hund’s rule to derive the electronic configuration of Ce³⁺ ion and calculate its magnetic moment. 1+1=2
(ii) Cu(I) has d¹⁰ configuration, while Cu(II) has d⁹ configuration. Still Cu(II) is more stable in aqueous solution than Cu(I). Why?`,
                    answer: `(a)(i) Lanthanide contraction is the steady decrease in the atomic and ionic radii of lanthanides with increasing atomic number.  This is due to the poor shielding effect of 4f electrons. Actinide contraction is greater because the 5f electrons shield the outer electrons even less effectively than the 4f electrons due to their diffused nature and greater penetration.

(ii) Ti⁴⁺ has a d⁰ configuration, meaning it has no unpaired electrons.  Absence of unpaired electrons prevents d-d transitions, resulting in colourless salts. Cu²⁺ has a d⁹ configuration with one unpaired electron, allowing for d-d transitions which absorb visible light, leading to coloured salts.


OR

(b)(i) Ce has an electronic configuration of [Xe] 4f¹ 5d¹ 6s². Ce³⁺ loses three electrons (6s² and one from 4f or 5d), resulting in [Xe] 4f¹.  According to Hund's rule, the single electron occupies one of the seven 4f orbitals.  The magnetic moment (μ) is calculated using the formula μ = √[n(n+2)] BM, where n is the number of unpaired electrons.  Therefore, μ = √[1(1+2)] BM = √3 BM ≈ 1.73 BM.

(ii) Although Cu(I) has a stable d¹⁰ configuration, Cu(II) is more stable in aqueous solution due to the higher hydration enthalpy of Cu²⁺. The higher charge density of Cu²⁺ leads to stronger interaction with water molecules, making the hydration process more exothermic and thus stabilizing Cu²⁺ in aqueous solution.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '22',
                    text: `Answer either (a) and (b) or (c) and (d):
(a) A solution of [Ni(H₂O)₆]²⁺ is green but a solution of [Ni(CN)₄]²⁻ is colourless. Explain.
(b) Define the term ‘coordination sphere’ with one example.
(c) What are ambidentate ligands? Give one suitable example of an ambidentate ligand. 1+1=2
(d) How many geometrical isomers are possible in the coordination entity [Cr(C₂O₄)₃]³⁻?`,
                    answer: `(a)  [Ni(H₂O)₆]²⁺ is green because of d-d transitions.  Ni²⁺ has partially filled d orbitals, and water is a weak field ligand causing a small splitting of d orbitals. This allows visible light absorption, resulting in the green colour.  [Ni(CN)₄]²⁻ is colourless because CN⁻ is a strong field ligand, causing a large splitting of d orbitals. This large energy gap prevents absorption of visible light.

(b) The coordination sphere is the central metal ion or atom and the ligands directly bonded to it, enclosed in square brackets in the formula of a coordination compound. For example, in [Co(NH₃)₆]³⁺, [Co(NH₃)₆] is the coordination sphere.

(c) Ambidentate ligands are ligands that can bind to the central metal atom through two different donor atoms.  A suitable example is the nitrite ion (NO₂⁻), which can bind through either the nitrogen atom or one of the oxygen atoms.

(d) [Cr(C₂O₄)₃]³⁻ has only one geometrical isomer, which is the facial (fac) isomer.  The oxalate ion (C₂O₄²⁻) is a bidentate ligand, and the three oxalate ions occupy all six coordination sites around the chromium(III) ion.  There is no possibility of a meridional (mer) isomer in this case.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '23',
                    text: `(a) Give reasons:
(i) C—Cl bond length in chlorobenzene is shorter than C—Cl bond length in chloromethane.
(ii) Haloalkanes easily dissolve in organic solvents.
(iii) The presence of a nitro group (-NO₂) at o/p positions increases the reactivity of haloarenes towards nucleophilic substitution reactions.
OR
(b) Write the mechanism of the following reaction:
CH₃CH₂OH → CH₃CH₂Br + H₂O`,
                    answer: `(a)(i) In chlorobenzene, the C—Cl bond has partial double bond character due to resonance with the benzene ring. This results in a shorter C—Cl bond length compared to the purely single C—Cl bond in chloromethane.  (ii) Haloalkanes are non-polar molecules and dissolve readily in other non-polar organic solvents due to similar intermolecular forces (like dissolves like). (iii) The nitro group (-NO₂) is an electron-withdrawing group.  Its presence at the ortho (o) or para (p) positions increases the electrophilic character of the benzene ring, making it more susceptible to nucleophilic attack, thus increasing the reactivity towards nucleophilic substitution.

OR

(b) The conversion of ethanol to bromoethane involves an SN1 mechanism.  The reaction proceeds in two steps: Step 1: Protonation of the hydroxyl group of ethanol by HBr makes it a better leaving group (water). Step 2: The carbocation formed in step 1 is attacked by the bromide ion (Br⁻) leading to the formation of bromoethane.  The overall reaction is: CH₃CH₂OH + HBr → CH₃CH₂Br + H₂O`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '24',
                    text: `Write the structures of A, B and C in the following reactions:
CH₃ — CH₂ — Br  ——<sup>(i) Alc. KOH</sup>——> A ——<sup>(ii) Br₂/CCl₄</sup>——> B ——<sup>(iii) KCN</sup>——> C`,
                    answer: `A is CH₂=CH₂ (ethene), formed by dehydrohalogenation of bromoethane with alcoholic KOH.  B is CHBr=CHBr (1,2-dibromoethene), formed by addition of bromine across the double bond of ethene. C is CHBr=CHCN (1-bromo-2-cyanoethene), formed by nucleophilic substitution of one bromine atom in B by the cyanide ion.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '25',
                    text: `(a) Give the main product(s) in each of the following reactions: 1+1+1=3
(i) CH₃ — CH — CH₃ + HI →
       |
       OH
(ii) C₆H₅ — CH₂ — OH ——<sup>(i) 3H₂O₂/OH⁻</sup>——>
(iii) C₆H₅ — OH ——<sup>(i) aq. NaOH (ii) CO₂, H⁺</sup>——>
OR
(b) How do you convert the following? 1+1+1=3
(i) Phenol to anisole
(ii) Propan-2-ol to 2-methylpropan-2-ol
(iii) Aniline to phenol`,
                    answer: `(a) (i) CH₃CH(OH)CH₃ + HI → CH₃CHI CH₃ (2-iodopropane).  This is an example of nucleophilic substitution following SN1 mechanism.

(ii) C₆H₅CH₂OH ———<sup>(i) 3H₂O₂/OH⁻</sup>——> C₆H₅CHO (Benzaldehyde). This is an oxidation reaction using hydrogen peroxide in basic medium.

(iii) C₆H₅OH ———<sup>(i) aq. NaOH (ii) CO₂, H⁺</sup>——> C₆H₄(OH)COOH (Salicylic acid). This is a Kolbe's reaction where phenol reacts with sodium hydroxide followed by carbon dioxide and acidification to form salicylic acid.


OR

(b) (i) Phenol to anisole:  Phenol is treated with dimethyl sulfate (or diazomethane) in the presence of a base like NaOH to yield anisole (methoxybenzene).

(ii) Propan-2-ol to 2-methylpropan-2-ol: This conversion involves dehydration of propan-2-ol to propene followed by addition of methyl magnesium bromide (Grignard reagent) and subsequent hydrolysis.

(iii) Aniline to phenol: Aniline is diazotized using NaNO₂/HCl at low temperature (0-5°C) to form benzene diazonium chloride. This is then treated with water in the presence of dilute acid to yield phenol.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '26',
                    text: `(a) Arrange the following in decreasing order of their pKₐ values: C₂H₅NH₂, C₂H₅OH, (C₂H₅)₂NH and CH₃COOH. 1+1=2
OR
(b) Write the important structural and functional differences between DNA and RNA.`,
                    answer: `(a) The decreasing order of pKa values is: (C₂H₅)₂NH > C₂H₅NH₂ > C₂H₅OH > CH₃COOH.  A higher pKa value indicates a weaker acid.  Secondary amines are weaker acids than primary amines, alcohols are weaker acids than amines, and carboxylic acids are the strongest acids among these.


OR

(b) DNA and RNA differ structurally in their sugar component (deoxyribose in DNA, ribose in RNA) and one of their nitrogenous bases (thymine in DNA, uracil in RNA). Functionally, DNA stores genetic information, while RNA plays various roles in gene expression, including carrying genetic information (mRNA), transferring amino acids (tRNA), and forming ribosomes (rRNA).`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '27',
                    text: `(a) What is the difference between a nucleoside and a nucleotide?
(b) What type of bonding helps in stabilizing the α-helix structure of proteins?
(c) Classify the following as addition polymer or condensation polymer:
(i) Teflon
(ii) Bakelite`,
                    answer: `(a) A nucleoside is a combination of a nitrogenous base and a pentose sugar, while a nucleotide is a nucleoside with one or more phosphate groups attached to the pentose sugar.

(b) Hydrogen bonds between the NH group of one amino acid and the CO group of another amino acid stabilize the α-helix structure of proteins.

(c) (i) Teflon is an addition polymer.  (ii) Bakelite is a condensation polymer.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '28',
                    text: `Answer either (a) and (b) or (c) and (d):
(a) (i) Although nitrogen exhibits +5 oxidation state, it does not form pentahalides.
(ii) Halogens are coloured.
(iii) NH₃ forms hydrogen bonds but PH₃ does not. 1+1+1=3
(b) Complete the following reactions:
P₄ + O₂ → ?
(c) When HCl reacts with finely powdered iron, it forms ferrous chloride and not ferric chloride. Why?
(d) (i) What is the oxidation state of phosphorus in H₃PO₃?
(ii) How can you prepare Cl₂ from HCl and HCl from Cl₂? Write reactions only. 1+1+2=4`,
                    answer: `(a)(i) Nitrogen's small size and high electronegativity prevent it from accommodating five large halide atoms around it, thus it doesn't form pentahalides.  (ii) Halogens are coloured due to the absorption of light in the visible region, which excites electrons to higher energy levels. The energy difference corresponds to the visible region, resulting in colour. (iii) NH₃ forms hydrogen bonds due to the high electronegativity of nitrogen and the presence of a lone pair of electrons.  Phosphorus is less electronegative and its lone pair is less available for hydrogen bonding.

(b) P₄ + 5O₂ → P₄O₁₀

(c)  Iron reacts with HCl to form ferrous chloride (FeCl₂) because HCl is a weak oxidizing agent.  It lacks the oxidizing power to oxidize Fe²⁺ to Fe³⁺.  To obtain ferric chloride (FeCl₃), a stronger oxidizing agent like chlorine gas is needed.

(d)(i)  In H₃PO₃, the oxidation state of phosphorus is +3. (ii)  Preparation of Cl₂ from HCl: 4HCl + MnO₂ → MnCl₂ + 2H₂O + Cl₂. Preparation of HCl from Cl₂: H₂ + Cl₂ → 2HCl`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '29',
                    text: `(a) How will you convert the following? Give equations only. 1+1=2
(i) Benzene to acetophenone
(ii) Benzoic acid to benzaldehyde
OR
(b) Although phenoxide ion has more resonating structures than carboxylate ion, carboxylic acid is a stronger acid than phenol. Why?
(c) An organic compound contains 69.77% carbon, 11.63% hydrogen and the rest oxygen. The molecular mass of the compound is 86. It does not reduce Tollens’ reagent but forms an addition compound with sodium hydrogensulphite and gives a positive iodoform test. On vigorous oxidation, it gives ethanoic and propanoic acid. Identify the compound and write equations for the chemical reactions involved.`,
                    answer: `(a)(i)  C₆H₆ + CH₃COCl  → AlCl₃ → C₆H₅COCH₃ + HCl

(ii) C₆H₅COOH + SOCl₂ → C₆H₅COCl + SO₂ + HCl ; C₆H₅COCl + H₂  → Pd/BaSO₄ → C₆H₅CHO + HCl


OR

(b) Although phenoxide ion has more resonating structures, the negative charge is delocalized over the less electronegative carbon atoms in the benzene ring. In carboxylate ion, the negative charge is delocalized over two highly electronegative oxygen atoms.  The greater stability of the carboxylate ion due to better charge delocalization makes carboxylic acids stronger acids than phenols.


(c)  The compound's empirical formula is C₅H₁₀O (calculated from percentage composition).  Since the molecular mass is 86, and the empirical formula mass is also 86, the molecular formula is C₅H₁₀O.  The compound doesn't reduce Tollens' reagent (indicating no aldehyde group), forms an addition compound with sodium hydrogensulphite (indicating a carbonyl group), and gives a positive iodoform test (indicating a methyl ketone). Vigorous oxidation gives ethanoic and propanoic acids, indicating a methyl ketone with a propyl group. Therefore, the compound is 3-pentanone.

Reactions:

1. Iodoform test: CH₃COCH₂CH₂CH₃ + 3I₂ + 4NaOH → CHI₃ + CH₃CH₂COONa + 3NaI + 3H₂O

2. Addition with sodium hydrogensulphite: CH₃COCH₂CH₂CH₃ + NaHSO₃ → CH₃CO(OH)(SO₃Na)CH₂CH₃

3. Vigorous oxidation: CH₃COCH₂CH₂CH₃ + [O] → CH₃COOH + CH₃CH₂COOH`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '30',
                    text: `(a) Explain the term copolymerisation and give one example. 1+1=2
(b) Why should medicines not be taken without consulting doctors?
(c) Which forces are involved in holding the drugs to the active site of enzymes?
OR
(d) What is meant by the term ‘broad spectrum antibiotics’? Explain with an example.`,
                    answer: `(a) Copolymerisation is the process of polymerisation in which two or more different monomers are polymerised together to form a copolymer.  An example is Buna-S, a copolymer of styrene and butadiene.

(b) Medicines should not be taken without consulting doctors because self-medication can lead to adverse effects, drug interactions, masking of symptoms, and development of drug resistance.  Incorrect dosage can also be harmful.

(c)  The forces involved in holding drugs to the active site of enzymes are hydrogen bonds, ionic interactions, van der Waals forces, and hydrophobic interactions.

(d) Broad-spectrum antibiotics are antibiotics that are effective against a wide range of bacteria, both Gram-positive and Gram-negative.  An example is tetracycline.`,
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
          <h1>Chemistry PYQ Solutions - 2020</h1>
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
            key='Section A'
            className={activeSection === 'section-a' ? 'active' : ''}
            onClick={() => setActiveSection('section-a')}
          >
            Section A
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

export default ExamSolutions2012chem;
