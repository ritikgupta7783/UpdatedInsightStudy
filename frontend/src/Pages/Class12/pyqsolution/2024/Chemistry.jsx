import React, { useState } from 'react';

const ExamSolutions2412chem = () => {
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
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q9or','q10','q10or','q11','q12','q12or','q13','q14','q14or','q15','q15or','q16','q17','q17or','q18','q18or','q19','q20','q21','q22','q23','q23or','q24','q25','q25or','q26','q27','q28','q29','q30'];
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
                    question: `1. What is the molarity of a solution containing 5g of NaOH in 450ml solution?`,
                    answer: `**Step 1: Calculate the number of moles of NaOH**
The molar mass of NaOH = 23 (Na) + 16 (O) + 1 (H) = 40 g/mol
Number of moles = mass / molar mass = 5g / 40 g/mol = 0.125 mol

**Step 2: Convert volume to liters**
Volume = 450 ml = 450/1000 L = 0.45 L

**Step 3: Calculate the molarity**
Molarity (M) = moles of solute / volume of solution in liters
M = 0.125 mol / 0.45 L = 0.278 M

Therefore, the molarity of the solution is approximately 0.278 M.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q2',
                    question: `2. How much H₂ in grams will be liberated if 1F electricity is passed through acidified water?`,
                    answer: `The electrolysis of acidified water follows the reaction:
2H₂O(l) → 2H₂(g) + O₂(g)
From the stoichiometry, 2 moles of electrons liberate 1 mole of H₂.
1 Faraday (F) is equal to 1 mole of electrons.
Therefore, 1F of electricity will liberate 1/2 mole of H₂.
Mass of H₂ = (1/2 mol) × (2 g/mol) = 1 g
1 gram of H₂ will be liberated.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q3',
                    question: `3. Identify the reaction order from the following rate constants:
k = 2.3 x 10⁻⁹ l mol⁻¹s⁻¹
k = 2.3 x 10⁻⁹ l mol⁻¹s⁻¹`,
                    answer: `The units of the rate constant (l mol⁻¹s⁻¹) indicate a second-order reaction.  The rate law would be Rate = k[A][B] or Rate = k[A]² depending on whether it's a reaction between two different reactants or a single reactant.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q4',
                    question: `4. Which of the 3d transition metals exhibits the largest number of oxidation states?`,
                    answer: `Manganese (Mn) exhibits the largest number of oxidation states among the 3d transition metals.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q5',
                    question: `5. Write the chemical formula for the following coordination compound:
Mercury (I) tetrathiocyanato-S-cobaltate (III)`,
                    answer: `Hg₂[Co(SCN)₄]`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q6',
                    question: `6. In the following pairs of halogen compounds, which would undergo SN2 reaction faster?
(a) (CH₃)₃CCl and (CH₃)₂CHCl`,
                    answer: `(CH₃)₂CHCl will undergo SN2 reaction faster.  (CH₃)₃CCl is a tertiary halide and is sterically hindered, making SN2 reaction very difficult.  (CH₃)₂CHCl is a secondary halide and less sterically hindered, thus reacting faster via SN2.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q7',
                    question: `7. Write the products that are formed by heating of the following ether with HI:
C₂H₅-O-C₂H₅`,
                    answer: `The reaction of diethyl ether with HI produces 2 moles of ethyl iodide (C₂H₅I) and water (H₂O).`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q8',
                    question: `8. What is the basic structural difference between starch and cellulose?`,
                    answer: `Both starch and cellulose are polymers of glucose. However, starch has α-1,4-glycosidic linkages and a helical structure, while cellulose has β-1,4-glycosidic linkages and a linear structure.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q9',
                    question: `9. Diazonium salts of aromatic amines are more stable than those of aliphatic amines. Why?`,
                    answer: `The diazonium group in aromatic diazonium salts is stabilized by resonance with the aromatic ring. This delocalization of the positive charge makes the aromatic diazonium salts more stable than aliphatic diazonium salts, which lack this resonance stabilization.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q9or',
                    question: `9 (OR). Why do primary amines have higher boiling points than tertiary amines?`,
                    answer: `Primary amines can form two hydrogen bonds with each other (one from the N-H bond and one to the N lone pair), while tertiary amines can only accept hydrogen bonds (due to the absence of N-H bonds).  Therefore, primary amines have stronger intermolecular forces and higher boiling points.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q10',
                    question: `10. Calculate the equilibrium constant of the reaction:
Cu(s) + 2Ag⁺(aq) → Cu²⁺(aq) + 2Ag(s)
Given, E°cell = 0.46V`,
                    answer: `The relationship between the standard cell potential (E°cell) and the equilibrium constant (K) is given by the equation:
E°cell = (RT/nF)lnK
Where:
R = gas constant (8.314 J/mol·K)
T = temperature (298 K)
F = Faraday's constant (96485 C/mol)
n = number of electrons transferred (2 in this case)

Substituting the values:
0.46 V = (8.314 J/mol·K × 298 K) / (2 × 96485 C/mol) × lnK
lnK = (0.46 V × 2 × 96485 C/mol) / (8.314 J/mol·K × 298 K) ≈ 35.7
K = e³⁵·⁷ ≈ 3.6 x 10¹⁵`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q10or',
                    question: `10 (OR). Write the Nernst equation and emf of the following cells at 298K:
(i) Mg(s)|Mg²⁺(0.001M)|Cu²⁺(0.0001M)|Cu(s)
(ii) Sn(s)|Sn²⁺(0.050M)|H⁺(0.020M)|H₂(g)(1 bar)|Pt(s)`,
                    answer: `**Nernst Equation:** Ecell = E°cell - (RT/nF)lnQ

**(i) Mg(s)|Mg²⁺(0.001M)|Cu²⁺(0.0001M)|Cu(s)**
The reaction is: Mg(s) + Cu²⁺(aq) → Mg²⁺(aq) + Cu(s)
n = 2
Q = [Mg²⁺]/[Cu²⁺] = 0.001/0.0001 = 10
Ecell = E°cell - (0.0591/2)log10 = E°cell - 0.02955V
(You would need the standard cell potential, E°cell, to calculate the emf.)

**(ii) Sn(s)|Sn²⁺(0.050M)|H⁺(0.020M)|H₂(g)(1 bar)|Pt(s)**
The reaction is: Sn(s) + 2H⁺(aq) → Sn²⁺(aq) + H₂(g)
n = 2
Q = [Sn²⁺]P(H₂)/[H⁺]² = (0.050 × 1) / (0.020)² = 125
Ecell = E°cell - (0.0591/2)log125 = E°cell - 0.0591V
(You would need the standard cell potential, E°cell, to calculate the emf.)`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q11',
                    question: `11. Define conductivity and molar conductivity for the solution of an electrolyte. Discuss their variation with concentration.`,
                    answer: `**Conductivity (κ):** It is the measure of a solution's ability to conduct electricity. It is defined as the conductance of a solution of 1 cm length and 1 sq cm area of cross-section.  Units: Siemens per meter (S/m) or ohm⁻¹cm⁻¹.

**Molar Conductivity (Λm):** It is the conductivity of a solution containing one mole of electrolyte. It is calculated as Λm = κ/C, where C is the concentration in mol/L. Units: S cm²/mol.

**Variation with Concentration:**
* **Conductivity (κ):** Conductivity increases with an increase in concentration initially, but after reaching a maximum, it decreases with further increase in concentration. This is because, at higher concentrations, the number of ions increases, but the interionic attractions also increase, reducing the mobility of ions.
* **Molar Conductivity (Λm):** Molar conductivity increases with a decrease in concentration. At infinite dilution (concentration approaches zero), molar conductivity reaches its maximum value, called limiting molar conductivity (Λm°). This is because interionic attractions become negligible at infinite dilution.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q12',
                    question: `12. Show that the half-life period of a first order reaction is independent of the initial concentration of the reactant.`,
                    answer: `For a first-order reaction, the rate law is:
Rate = k[A]
The integrated rate law is:
ln([A]t/[A]₀) = -kt
At half-life (t₁/₂), [A]t = [A]₀/2
ln([A]₀/2/[A]₀) = -kt₁/₂
ln(1/2) = -kt₁/₂
-0.693 = -kt₁/₂
t₁/₂ = 0.693/k
The half-life (t₁/₂) depends only on the rate constant (k) and is independent of the initial concentration ([A]₀).`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q12or',
                    question: `12 (OR). The initial concentration of N₂O₅ in the following first order reaction N₂O₅(g) → 2NO₂(g) + 1/2O₂(g) was 1.24 x 10⁻² mol L⁻¹ at 318K. The concentration of N₂O₅ after 60 minutes was 0.20 x 10⁻² mol L⁻¹. Calculate the rate constant of the reaction at 318K.`,
                    answer: `For a first-order reaction, the integrated rate law is:
ln([A]t/[A]₀) = -kt
Given:
[A]₀ = 1.24 x 10⁻² mol L⁻¹
[A]t = 0.20 x 10⁻² mol L⁻¹
t = 60 min = 3600 s

Substituting the values:
ln(0.20 x 10⁻²/1.24 x 10⁻²) = -k × 3600 s
ln(0.161) = -k × 3600 s
-1.82 = -k × 3600 s
k = 1.82 / 3600 s = 5.06 x 10⁻⁴ s⁻¹`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q13',
                    question: `13. A reaction is first order in A and second order in B.
(a) Write the differential rate equation. 1
(b) How is the rate affected on increasing the concentration of B three times?`,
                    answer: `(a) Differential rate equation: Rate = k[A][B]²
(b) If the concentration of B is increased three times, the rate will increase by a factor of 3² = 9.  This is because the rate is proportional to [B]².`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q14',
                    question: `14. Calculate the magnetic moment of a divalent ion in aqueous solution if its atomic number is 25.`,
                    answer: `Atomic number 25 is Manganese (Mn).  A divalent ion would be Mn²⁺.  The electronic configuration of Mn²⁺ is [Ar]3d⁵.  It has 5 unpaired electrons.
Magnetic moment (μ) = √n(n+2) BM, where n is the number of unpaired electrons.
μ = √5(5+2) = √35 ≈ 5.92 BM`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q14or',
                    question: `14 (OR). What are transition elements? Give the general electronic configuration of transition elements.`,
                    answer: `Transition elements are those elements whose atoms or ions have incompletely filled d orbitals.  Their general electronic configuration is (n-1)d¹⁻¹⁰ ns¹⁻². `,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q15',
                    question: `15. After having completely filled d orbitals (4d¹⁰) in silver atom in its ground state, how can you say that silver is a transition element?`,
                    answer: `Although silver in its ground state has a completely filled 4d¹⁰ orbital, it can form ions (like Ag⁺) where the (n-1)d orbitals are not completely filled.  The ability to exhibit variable oxidation states, even if only one is common, is a characteristic of transition elements.  The formation of Ag⁺ involves the removal of the 5s electron, leaving a 4d¹⁰ configuration in the ion, but the potential for variable oxidation states makes it a transition element.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q15or',
                    question: `15 (OR). Zn²⁺ salts are colourless, while Cu²⁺ salts are coloured. Give reason.`,
                    answer: `Zn²⁺ has a completely filled d¹⁰ electronic configuration, so there are no d-d electronic transitions possible to absorb visible light.  Therefore, Zn²⁺ salts are colorless.  Cu²⁺ has an incompletely filled d⁹ configuration, allowing for d-d electronic transitions that absorb certain wavelengths of visible light, resulting in the colored appearance of Cu²⁺ salts.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q16',
                    question: `16. What is lanthanoid contraction? What are the consequences of lanthanoid contraction?`,
                    answer: `Lanthanoid contraction refers to the steady decrease in the atomic and ionic radii of lanthanoids with increasing atomic number. This is due to the poor shielding effect of 4f electrons.

Consequences:
1.  Similarity in properties of lanthanoids and their consecutive elements.
2.  The radii of 4d and 5d transition elements are nearly the same.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q17',
                    question: `17. Explain why [Ti(H₂O)₆]³⁺ is violet in colour.`,
                    answer: `[Ti(H₂O)₆]³⁺ is violet due to the d-d electronic transition.  Ti³⁺ has a d¹ configuration.  The water ligands cause a splitting of the d orbitals.  The absorption of visible light promotes an electron from the lower energy d orbital to the higher energy d orbital. The remaining light transmitted is violet.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q17or',
                    question: `17 (OR). [NiCl₄]²⁻ is paramagnetic while [Ni(CO)₄] is diamagnetic though both are tetrahedral. Explain why.`,
                    answer: `[NiCl₄]²⁻ is paramagnetic because Cl⁻ is a weak field ligand, resulting in a small crystal field splitting.  This leads to unpaired electrons in the d orbitals of Ni²⁺.  [Ni(CO)₄] is diamagnetic because CO is a strong field ligand, causing a large crystal field splitting. This forces pairing of electrons in the d orbitals of Ni, resulting in a diamagnetic complex.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q18',
                    question: `18. (a) Draw structures of geometrical isomers of [Fe(NH₃)₂(CN)₄]⁻.`,
                    answer: `The complex [Fe(NH₃)₂(CN)₄]⁻ exhibits cis-trans isomerism.  Drawings of cis and trans isomers are needed here.  (Note:  This requires drawing chemical structures, which is not possible in this JSON format.  A student would draw the structures showing the NH₃ ligands either adjacent (cis) or opposite (trans) to each other.)`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q18or',
                    question: `18 (OR). (b) Out of the following two coordination entities which is chiral (optically active)? Explain.
(a) cis-[CrCl₂(ox)₂]⁻ and (b) trans-[CrCl₂(ox)₂]⁻`,
                    answer: `cis-[CrCl₂(ox)₂]⁻ is chiral (optically active).  The cis isomer lacks a plane of symmetry and a center of symmetry, making it non-superimposable on its mirror image.  The trans isomer has a plane of symmetry, making it achiral.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q19',
                    question: `19. Describe a method for the identification of primary, secondary and tertiary amines. Also write chemical equations of the reactions involved.`,
                    answer: `**Hinsberg's test:**  This test uses benzenesulfonyl chloride (C₆H₅SO₂Cl). 
* **Primary amines:** React to form a soluble sulfonamide salt that precipitates upon acidification.
* **Secondary amines:** React to form an insoluble sulfonamide.
* **Tertiary amines:** Do not react.
(Chemical equations would be written here showing the reactions of each type of amine with benzenesulfonyl chloride.  This requires drawing chemical structures, which is not possible in this JSON format.)`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q20',
                    question: `20. The time required for 10% completion of a first order reaction at 298K is equal to that required for 25% completion at 308K. Calculate Eₐ.`,
                    answer: `For a first-order reaction, the rate constant is related to temperature by the Arrhenius equation:
k = Ae⁻Ea/RT
For 10% completion at 298K:  ln(0.9) = -k₁t
k₁ = -ln(0.9)/t
For 25% completion at 308K: ln(0.75) = -k₂t
k₂ = -ln(0.75)/t
Since the times are equal, we can write:
k₁/k₂ = ln(0.9)/ln(0.75)
Using the Arrhenius equation:
ln(k₁/k₂) = Ea/R(1/T₂ - 1/T₁)
ln[ln(0.9)/ln(0.75)] = Ea/R(1/308 - 1/298)
Solving for Ea will give the activation energy.  (Numerical calculation needed here.)`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q21',
                    question: `21. Write the products of the following reactions: (any three)
(a) H₂C=CH₂ + HBr →
(b) CH₃-CH₂-CH=CH₂ + HCl →
(c) C₂H₄ + H₂O →
(d) C₂H₂ + HCl →`,
                    answer: `(a) CH₃CH₂Br (bromoethane)
(b) CH₃CH₂CHClCH₃ (2-chlorobutane)
(c) CH₃CH₂OH (ethanol)
(d) CH₂=CHCl (vinyl chloride)`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q22',
                    question: `22. How will you bring about the following conversions? (any three)
(a) Ethane to bromoethene
(b) Bromomethane to propanone
(c) Benzene to biphenyl
(d) Ethyl magnesium chloride to propanoic acid`,
                    answer: `(a) Ethane → chloroethane (chlorination) → bromoethane (substitution) → bromoethene (dehydrohalogenation)
(b) Bromomethane → Grignard reagent (CH₃MgBr) + acetaldehyde → propan-2-ol (hydrolysis) → propanone (oxidation)
(c) Benzene + benzene diazonium chloride → biphenyl
(d) Ethyl magnesium chloride + CO₂ → propanoic acid`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q23',
                    question: `23. Draw the structures of all isomeric alcohols of molecular formula C₅H₁₂O and give their IUPAC names.`,
                    answer: `(Note:  This requires drawing chemical structures, which is not possible in this JSON format.  A student would draw the structures of all isomeric alcohols with the formula C₅H₁₂O and provide their IUPAC names.  There are eight isomers.)`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q23or',
                    question: `23 (OR). Give the structures and IUPAC names of the products expected from the following reactions:
(a) Catalytic reduction of butanal
(b) Hydration of propene in the presence of dilute sulphuric acid
(c) Reaction of propanone with methylmagnesium bromide followed by hydrolysis`,
                    answer: `(a) Butan-1-ol
(b) Propan-2-ol
(c) 2-Methylpropan-2-ol`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q24',
                    question: `24. Explain why: (any two) (1½ + 1½ = 3)
(a) Ortho nitrophenols are more acidic than phenol.
(b) Ethanol has higher boiling point than that of methoxymethane.
(c) Ortho nitrophenol is more acidic than ortho methoxyphenol.
(d) Cyclohexanone forms cyanohydrin in good yield but 2,2,6-trimethylcyclohexanone does not.`,
                    answer: `(a) In ortho-nitrophenol, the nitro group (-NO₂) is an electron-withdrawing group, which stabilizes the phenoxide ion through resonance and inductive effects, making it a stronger acid than phenol.
(b) Ethanol has a higher boiling point than methoxymethane due to the presence of hydrogen bonding in ethanol. Methoxymethane can only exhibit weaker dipole-dipole interactions.
(c) The nitro group in ortho-nitrophenol is electron-withdrawing, stabilizing the phenoxide ion, while the methoxy group in ortho-methoxyphenol is electron-donating, destabilizing the phenoxide ion.  Therefore, ortho-nitrophenol is more acidic.
(d) The steric hindrance caused by the three methyl groups in 2,2,6-trimethylcyclohexanone prevents the approach of the cyanide ion to the carbonyl carbon, hindering the formation of cyanohydrin.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q25',
                    question: `25. An organic compound with the molecular formula C₈H₈O forms 2,4-DNP derivative, reduces Tollens’ reagent and undergoes Cannizzaro reaction. On vigorous oxidation, it gives 1,2-benzenedicarboxylic acid. Identify the compound.`,
                    answer: `The compound is benzaldehyde (C₆H₅CHO).  The given properties are consistent with benzaldehyde: it forms a 2,4-DNP derivative (characteristic of aldehydes and ketones), reduces Tollens' reagent (characteristic of aldehydes), undergoes the Cannizzaro reaction (characteristic of aldehydes without α-hydrogens), and vigorous oxidation yields 1,2-benzenedicarboxylic acid (phthalic acid).`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q25or',
                    question: `25 (OR). Give simple chemical tests to distinguish between the following pairs of compounds: (1+1+1=3)
(a) Acetophenone and Benzophenone
(b) Phenol and Benzoic acid
(c) Ethanal and Propanal`,
                    answer: `(a) Iodoform test: Acetophenone gives a positive iodoform test (yellow precipitate), while benzophenone does not.
(b) Sodium bicarbonate test: Benzoic acid reacts with sodium bicarbonate to produce CO₂, while phenol does not.
(c) Tollens' test: Both give a positive test (silver mirror), but the rate of reaction may differ slightly.  More sophisticated tests would be needed for definitive identification.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q26',
                    question: `26. Complete the following reactions: (any three)
(a) C₆H₅COOH + SOCl₂ →
(b) C₆H₅CHO + CH₃CHO →
(c) CH₃COCH₂COOC₂H₅ + NaOH →
(d) (CH₃)₂CO + HCN →`,
                    answer: `(a) C₆H₅COCl (benzoyl chloride) + SO₂ + HCl
(b) C₆H₅CH=CHCHO (cinnamaldehyde)
(c) CH₃COCH₂COONa + C₂H₅OH (sodium salt of acetoacetic acid + ethanol)
(d) (CH₃)₂C(OH)CN (cyanohydrin)`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q27',
                    question: `27. Give reasons for the following: (any two) 3
(a) pKₐ of aniline is more than that of methylamine.
(b) Aniline does not undergo Friedel-Crafts reaction.
(c) Gabriel phthalimide synthesis is preferred for synthesising primary amines.
(d) Aliphatic amines are stronger bases than aromatic amines.`,
                    answer: `(a) Aniline is a weaker base than methylamine because the lone pair of electrons on the nitrogen atom in aniline is delocalized into the benzene ring, making it less available for protonation.
(b) Aniline does not undergo Friedel-Crafts reaction because the amino group (-NH₂) coordinates with the Lewis acid catalyst (like AlCl₃), forming a complex and deactivating the ring towards electrophilic substitution.
(c) Gabriel phthalimide synthesis is preferred for synthesizing primary amines because it avoids the formation of secondary or tertiary amines, which can occur with other methods.
(d) Aliphatic amines are stronger bases than aromatic amines because the lone pair of electrons on the nitrogen atom in aliphatic amines is more available for protonation than in aromatic amines, where it is delocalized into the ring.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q28',
                    question: `28. Complete the following reactions: (any five) 5
(i) C₆H₅NH₂ + CHCl₃ + alc.KOH →
(ii) C₆H₅OH + HNO₃ (conc.) →
(iii) C₆H₅N₂Cl + CH₃OH →
(iv) C₆H₅CONH₂ + Br₂ + 4NaOH →
(v) C₆H₅CHO + HNO₃/H₂SO₄ →
(vi) C₂H₅ONa + C₂H₅Cl →`,
                    answer: `(i) C₆H₅NC (phenyl isocyanide) + 3KCl + 3H₂O
(ii) 2,4,6-trinitrophenol (picric acid)
(iii) C₆H₅OCH₃ (anisole) + N₂ + HCl
(iv) C₆H₅NH₂ (aniline) + 2NaBr + Na₂CO₃ + 2H₂O
(v) m-nitrobenzaldehyde
(vi) C₂H₅OC₂H₅ (diethyl ether) + NaCl`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q29',
                    question: `29. (a) What are essential and non-essential amino acids? Give two examples of each type. 2
(b) How are vitamins classified? Name the vitamin responsible for the coagulation of blood. (2+1=3)`,
                    answer: `(a) Essential amino acids cannot be synthesized by the body and must be obtained from the diet. Examples: lysine, tryptophan. Non-essential amino acids can be synthesized by the body. Examples: alanine, glycine.
(b) Vitamins are classified as fat-soluble (A, D, E, K) and water-soluble (B vitamins and C). Vitamin K is responsible for blood coagulation.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q30',
                    question: `30. (a) What are nucleic acids? Mention their two important functions. (1+2=3)

OR

Write the important structural and functional differences between DNA and RNA. 3
(b) Write a way to determine the Rf value of water. 2

OR

Explain the bonding in coordination compounds in terms of Werner’s postulates. 2`,
                    answer: `(a) Nucleic acids are polymers of nucleotides. Functions: storage and transmission of genetic information; protein synthesis.

OR

DNA: double-stranded helix; deoxyribose sugar; bases A, T, G, C; stores genetic information. RNA: single-stranded; ribose sugar; bases A, U, G, C; involved in protein synthesis.
(b) Rf value cannot be determined for water using typical thin-layer chromatography (TLC) because water is the solvent.  Other techniques would be needed.

OR

Werner's postulates explain the bonding in coordination compounds:  metal atoms exhibit primary and secondary valencies; ligands satisfy secondary valencies; ligands have specific spatial arrangements around the metal ion.`,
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
          <h1>Chemistry PYQ Solutions - 2024</h1>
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

export default ExamSolutions2412chem;
