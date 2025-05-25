import React, { useState } from 'react';

const ExamSolutions2212chem = () => {
  const [expandedQuestions, setExpandedQuestions] = useState({});
  const [activeSection, setActiveSection] = useState('very-short-answer-questions');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleQuestion = (questionId) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const toggleAllQuestions = (expand) => {
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32','q33','q34','q35','q36'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    
            'very-short-answer-questions': [
                
                {
                    id: 'q1',
                    
                    number: '1',
                    text: `A metal crystallises in a body-centred cubic structure. If ‘a’ is the edge length of its unit cell, ‘r’ is the radius of the sphere, what is the relationship between ‘r’ and ‘a’?`,
                    answer: `For a body-centred cubic (bcc) structure, the relationship between the radius (r) of the sphere and the edge length (a) of the unit cell is:  4r = a√3.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '2',
                    text: `Arrange the following compounds in the increasing order of their boiling points:
CH₃ — CHO, CH₃ — CH₂ — OH, CH₃ — CH₂ — CH₃`,
                    answer: `CH₃ — CH₂ — CH₃ < CH₃ — CHO < CH₃ — CH₂ — OH.  Boiling points increase with increasing strength of intermolecular forces.  Alkanes have only weak van der Waals forces, aldehydes have dipole-dipole interactions, and alcohols have strong hydrogen bonding.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '3',
                    text: `Write down the formula of Tetraamineaquachloridocobalt(III) chloride.`,
                    answer: `[Co(NH₃)₄(H₂O)Cl]Cl₂`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '4',
                    text: `Write the IUPAC name of the following compound:
CH₂ = CH — CH₂OH`,
                    answer: `Prop-2-en-1-ol`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '5',
                    text: `What will be the impact on Kf when the molality of a solution is doubled?`,
                    answer: `Kf remains unchanged.  Kf is the cryoscopic constant, a property of the solvent, and is independent of the molality of the solution.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '6',
                    text: `Which is a stronger oxidizing agent — Bi(V) or Sb(V)?`,
                    answer: `Bi(V) is a stronger oxidizing agent than Sb(V).  This is due to the inert pair effect, which is more pronounced in heavier p-block elements like bismuth.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '7',
                    text: `pKₐ of aniline is more than that of methylamine. Why?`,
                    answer: `Aniline's pKa is higher than methylamine's because the lone pair of electrons on the nitrogen atom in aniline is delocalized into the benzene ring through resonance, making it less available for protonation.  This reduces aniline's basicity and thus increases its pKa.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '8',
                    text: `Which of the following compounds can undergo Hell-Volhard-Zelinsky reaction?
(i) Benzoic acid
(ii) Propanoic acid`,
                    answer: `Propanoic acid.  The Hell-Volhard-Zelinsky reaction requires an α-hydrogen atom, which is present in propanoic acid but absent in benzoic acid.`,
                    marks: '1',
                    type: 'short'
                }
            
            ]
        ,
            'short-answer-questions-(2-marks-each)': [
                
                {
                    id: 'q9',
                    
                    number: '9',
                    text: `The freezing point depression constant for water is 1.86 °C m⁻¹. If 5.0 g of Na₂SO₄ is dissolved in 45 g of water, then the freezing point is changed by 3.80 °C. Calculate the Van't Hoff factor for Na₂SO₄.`,
                    answer: `The freezing point depression, ΔTf, is given by ΔTf = i Kf m, where i is the Van't Hoff factor, Kf is the cryoscopic constant (1.86 °C m⁻¹ for water), and m is the molality of the solution.  Molality (m) = (moles of solute) / (kg of solvent).  Moles of Na₂SO₄ = 5.0 g / 142 g/mol ≈ 0.0352 mol.  Kg of water = 45 g / 1000 g/kg = 0.045 kg.  Therefore, m ≈ 0.0352 mol / 0.045 kg ≈ 0.782 m.  Substituting the values in ΔTf = i Kf m, we get 3.80 °C = i × 1.86 °C m⁻¹ × 0.782 m. Solving for i, we get i ≈ 2.6.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: 'OR',
                    text: `State Henry’s law. Why do gases nearly always tend to be less soluble in liquids as the temperature is raised?`,
                    answer: `Henry's law states that the solubility of a gas in a liquid is directly proportional to the partial pressure of the gas above the liquid at a constant temperature.  As temperature increases, the kinetic energy of gas molecules increases. This increased kinetic energy allows more gas molecules to overcome the intermolecular forces holding them in the liquid, leading to decreased solubility.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '10',
                    text: `Calculate the pH at which the potential of hydrogen electrode will be 0.059 V.`,
                    answer: `The Nernst equation for the hydrogen electrode is E = E° - (0.059/n)log([H⁺]/P<sub>H₂</sub>).  At standard conditions (E°=0, P<sub>H₂</sub>=1 atm),  0.059 V = -0.059 log[H⁺]. Solving for [H⁺] gives [H⁺] = 10⁻¹. Therefore, pH = -log[H⁺] = 1.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    
                    number: 'OR',
                    text: `The chemistry of corrosion of iron is essentially an electrochemical phenomenon. Explain the reactions occurring during the corrosion of iron in the atmosphere.`,
                    answer: `Corrosion of iron in the atmosphere is an electrochemical process involving oxidation and reduction reactions.  At anodic sites, iron is oxidised to Fe²⁺ ions: Fe(s) → Fe²⁺(aq) + 2e⁻.  These electrons flow to cathodic sites where oxygen is reduced in the presence of H⁺ ions (from H₂O or H₂CO₃): O₂(g) + 4H⁺(aq) + 4e⁻ → 2H₂O(l).  The overall reaction is: 2Fe(s) + O₂(g) + 4H⁺(aq) → 2Fe²⁺(aq) + 2H₂O(l).  The Fe²⁺ ions further react with atmospheric oxygen to form rust, which is hydrated ferric oxide, Fe₂O₃.xH₂O.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '11',
                    text: `Why H₂ and O₂ do not react at room temperature? Write the rate equation for the reaction A₂ + 3B₂ → 2C₂, if the overall order of the reaction is zero.`,
                    answer: `H₂ and O₂ do not react at room temperature because the reaction requires a high activation energy to break the strong O=O and H-H bonds.  The rate-determining step has a high activation energy barrier.  For the reaction A₂ + 3B₂ → 2C₂, if the overall order is zero, the rate equation is Rate = k, where k is the rate constant.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q14',
                    
                    number: 'OR',
                    text: `A first order reaction has a rate constant of 0.0051 min⁻¹. If we begin with 0.10 M concentration of the reactant, what concentration of reactant will remain in solution after 3 hours?`,
                    answer: `For a first-order reaction, the integrated rate law is given by:  ln([A]t/[A]0) = -kt, where [A]t is the concentration at time t, [A]0 is the initial concentration, k is the rate constant, and t is the time.  Here, k = 0.0051 min⁻¹, [A]0 = 0.10 M, and t = 3 hours = 180 minutes.  Substituting these values, we get: ln([A]t/0.10) = - (0.0051 min⁻¹)(180 min). Solving for [A]t gives [A]t = 0.04 M (approximately).`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '12',
                    text: `Answer any two:
(a) Write the mathematical expression for the Freundlich adsorption isotherm and draw the graph log(x/m) vs log P. 
(b) How do emulsifiers stabilize emulsion? Name two emulsifiers. 
(c) Define shape-selective catalysis. Give an example.`,
                    answer: `(a) The Freundlich adsorption isotherm is represented by the equation: x/m = kP^(1/n), where x is the mass of adsorbate, m is the mass of adsorbent, P is the pressure of the adsorbate gas, k and n are constants which depend on the nature of the adsorbate and adsorbent and temperature.  The graph of log(x/m) vs log P is a straight line with a slope of 1/n and intercept of log k.

(b) Emulsifiers stabilize emulsions by reducing the interfacial tension between the two immiscible liquids (oil and water). They form a layer around the dispersed phase droplets, preventing them from coalescing and thus stabilizing the emulsion.  Two examples of emulsifiers are soaps and detergents.

(c) Shape-selective catalysis is a catalytic reaction where the reactant molecule must have a specific shape and size to fit into the pores of the catalyst. Only molecules of the right size and shape can enter the pores and undergo the reaction, while others are excluded.  Zeolites are an example of shape-selective catalysts, used in the petroleum industry for cracking of hydrocarbons.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '13',
                    text: `Why is it that only sulphide ores are concentrated by froth flotation processes? What is the role of depressants in the froth flotation process of dressing of ores?`,
                    answer: `Sulphide ores are preferentially concentrated by froth flotation because they are preferentially wetted by oil, while gangue particles are wetted by water.  Depressants are used to prevent certain types of ore particles from forming froth.  They selectively prevent the flotation of one sulphide ore from another, allowing for the separation of different metal sulphides present in the same ore.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '14',
                    text: `Answer any two:
(a) Ti³⁺ compounds are colourless in aqueous solution but Ti⁴⁺ compounds are violet coloured. Explain.
(b) What is meant by ‘disproportionation’ of an oxidation state? Give an example.
(c) Actinoid contraction is greater than lanthanoid contraction. Why?`,
                    answer: `(a) Ti³⁺ has one unpaired electron (d¹ configuration) while Ti⁴⁺ has a d⁰ configuration.  The d-d transition responsible for colour is absent in Ti⁴⁺, making its compounds colourless.  However, the violet colour in Ti⁴⁺ compounds arises from ligand to metal charge transfer (LMCT).

(b) Disproportionation is a redox reaction where a single species undergoes both oxidation and reduction simultaneously.  For example, copper(I) ion disproportionates in aqueous solution: 2Cu⁺(aq) → Cu²⁺(aq) + Cu(s).  Here, Cu⁺ is both oxidised to Cu²⁺ and reduced to Cu.

(c) Actinoid contraction is greater than lanthanoid contraction because the 5f orbitals in actinoids are less effectively shielded than the 4f orbitals in lanthanoids.  The poor shielding of 5f electrons leads to a stronger effective nuclear charge, resulting in a greater decrease in atomic and ionic radii across the actinoid series.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '15',
                    text: `(i) Write the IUPAC name of the following compound: [Pt(NO₂)(NH₃)BrCl]
(ii) How many geometrical isomers will be possible for [Pt(Py)(NH₃)BrCl] compound?`,
                    answer: `(i)  μ-Bromo-μ-chloro-bis(ammine)platinum(II)

(ii) Two geometrical isomers are possible.  This is because the two ligands (Py and NH₃) can be arranged cis or trans to each other.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q19',
                    
                    number: 'OR',
                    text: `Write the hybridization state of the central atom of the following coordination complexes along with their magnetic properties. [Cu(NH₃)₄]²⁺ and [Ni(CO)₄]`,
                    answer: `[Cu(NH₃)₄]²⁺:  The central copper ion (Cu²⁺) has a d⁹ configuration.  Four ammonia ligands are strong field ligands causing pairing of electrons.  Hence, the hybridization is dsp² leading to a square planar geometry.  It is paramagnetic due to one unpaired electron.

[Ni(CO)₄]: The central nickel atom (Ni) is in the zero oxidation state.  Carbon monoxide is a strong field ligand.  The hybridization is sp³ resulting in a tetrahedral geometry. It is diamagnetic as all electrons are paired.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '16',
                    text: `What is the prime cause of depression? Give an example of an antidepressant drug.`,
                    answer: `Depression's prime cause is not fully understood but is believed to be a complex interplay of biological, psychological, and social factors.  An example of an antidepressant drug is fluoxetine (Prozac).`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q21',
                    
                    number: 'OR',
                    text: `What is the function of a tranquilizer? Give an example of a compound which can be used both as antiseptic and disinfectant.`,
                    answer: `Tranquilizers are used to reduce anxiety and tension.  An example of a compound used as both antiseptic and disinfectant is phenol.`,
                    marks: '2',
                    type: 'short'
                }
            
            ]
        ,
            'short-answer-questions-(3-marks-each)': [
                
                {
                    id: 'q22',
                    
                    number: '17',
                    text: `Mention the type of semiconductor when Si is doped with P. A solid compound XY has NaCl structure. If the radius of the cation (X⁺) is 100 pm then calculate the radius of the anion (Y⁻).`,
                    answer: `When Si is doped with P, an n-type semiconductor is formed.  Phosphorus has five valence electrons, while silicon has four.  The extra electron from phosphorus becomes a free electron, increasing the conductivity.  In the NaCl structure, the radius ratio (r+/r-) is approximately 0.414.  Therefore, the radius of the anion (Y⁻) can be calculated as: r- = r+ / 0.414 = 100 pm / 0.414 ≈ 241 pm.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q23',
                    
                    number: 'OR',
                    text: `What are semiconductors? How does the electrical conductivity of semiconductors vary with temperature? Give one example of intrinsic semiconductors.`,
                    answer: `Semiconductors are materials with electrical conductivity intermediate between conductors and insulators.  Their conductivity increases with increasing temperature, unlike metals where conductivity decreases with increasing temperature. This is because increased temperature provides more energy to electrons in the valence band, allowing them to jump to the conduction band and participate in current flow.  Silicon (Si) is an example of an intrinsic semiconductor.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '18',
                    text: `In the electrochemical cell:
Zn/ZnSO₄(0.1 M)//CuSO₄(0.1 M)/Cu,
the e.m.f. of the Daniell cell is E₁. When the concentration of ZnSO₄ is changed to 1.0 M and CuSO₄ is changed to 0.01 M, the e.m.f. of the cell changes to E₂. Establish the relation between E₁ and E₂.`,
                    answer: `Using the Nernst equation, the emf of the Daniell cell is given by:  E = E° - (RT/nF)ln([Zn²⁺]/[Cu²⁺]).  For the first cell, E₁ = E° - (RT/2F)ln(0.1/0.1) = E°. For the second cell, E₂ = E° - (RT/2F)ln(1.0/0.01) = E° - (RT/2F)ln(100). Therefore, E₂ = E₁ - (RT/2F)ln(100).  Since (RT/2F)ln(100) is a positive value, E₂ < E₁.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q25',
                    
                    number: 'OR',
                    text: `The molar conductance of 0.1 M aqueous solution of NH₄OH is 9.54 ohm⁻¹cm²mol⁻¹ and at infinite dilution molar conductance is 238 ohm⁻¹cm²mol⁻¹. Calculate the degree of ionization of ammonium hydroxide at the same concentration and temperature.`,
                    answer: `The degree of ionization (α) is given by the ratio of molar conductance at a given concentration (Λm) to the molar conductance at infinite dilution (Λm°).  Therefore, α = Λm / Λm°.  Substituting the given values, α = 9.54 ohm⁻¹cm²mol⁻¹ / 238 ohm⁻¹cm²mol⁻¹ = 0.0401.  Thus, the degree of ionization of ammonium hydroxide at 0.1 M concentration is approximately 4.01%.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '19',
                    text: `(a) Define molality of a solution.
(b) State Henry’s law. At the same temperature, CO₂ gas is more soluble in water than O₂ gas. Which one of them will have a higher value of K<sub>H</sub>?`,
                    answer: `(a) Molality of a solution is defined as the number of moles of solute present per kilogram of solvent.  It is represented as 'm'.

(b) Henry's law states that the partial pressure of a gas in the vapor phase (P) is proportional to the mole fraction of the gas (x) in the solution.  Mathematically, it is expressed as P = K<sub>H</sub>x, where K<sub>H</sub> is Henry's law constant.  A higher value of K<sub>H</sub> indicates lower solubility. Since CO₂ is more soluble than O₂, O₂ will have a higher value of K<sub>H</sub>.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '20',
                    text: `Decomposition of H₂O₂ follows a first order reaction. In 50 minutes the concentration of H₂O₂ decreases from 0.5 to 0.125 M in one such decomposition. When the concentration of H₂O₂ reaches 0.05 M, what is the rate of formation of O₂?`,
                    answer: `The decomposition of H₂O₂ is a first-order reaction: 2H₂O₂ → 2H₂O + O₂.  The rate constant (k) can be determined using the integrated rate law for first-order reactions: ln(A₀/A) = kt, where A₀ is the initial concentration, A is the concentration at time t, and t is the time.  Given that the concentration decreases from 0.5 M to 0.125 M in 50 minutes, we have: ln(0.5/0.125) = k × 50 min. Solving for k gives k ≈ 0.0277 min⁻¹.

When [H₂O₂] = 0.05 M, the rate of the reaction is given by: Rate = k[H₂O₂] = 0.0277 min⁻¹ × 0.05 M = 0.001385 M min⁻¹.  Since 1 mole of O₂ is formed for every 2 moles of H₂O₂ decomposed, the rate of formation of O₂ is half the rate of decomposition of H₂O₂. Therefore, the rate of formation of O₂ is 0.001385 M min⁻¹ / 2 ≈ 0.00069 M min⁻¹.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q28',
                    
                    number: 'OR',
                    text: `Show that the integrated rate for a first order reaction R → P is:
k = (2.303/t) log([R]₀/[R])`,
                    answer: `Consider a first-order reaction: R → P.  The rate of the reaction is given by: -d[R]/dt = k[R], where [R] is the concentration of reactant R at time t, and k is the rate constant.  Separating the variables and integrating between the limits [R]₀ (at t=0) and [R] (at time t), we get: ∫<sub>[R]₀</sub><sup>[R]</sup> d[R]/[R] = -k∫<sub>0</sub><sup>t</sup> dt.  This simplifies to ln[R] - ln[R]₀ = -kt. Rearranging, we get ln([R]₀/[R]) = kt.  Finally, converting to base 10 logarithm using the relationship log<sub>10</sub>x = ln x / 2.303, we obtain k = (2.303/t) log([R]₀/[R]).`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '21',
                    text: `What happens when (any three):
(a) HNO₃ is added to P₂O₅
(b) Cl₂ is treated with hot and conc. NaOH
(c) Reaction of ammonia with excess Cl₂ gas
(d) Orthophosphoric acid is heated`,
                    answer: `(a)  When HNO₃ is added to P₂O₅, a redox reaction occurs.  P₂O₅ acts as a reducing agent, and HNO₃ is reduced to NO₂ while P₂O₅ is oxidized to phosphoric acid (H₃PO₄).

(b)  When Cl₂ is treated with hot and concentrated NaOH, disproportionation occurs. Chlorine is simultaneously oxidized to chlorate ions (ClO₃⁻) and reduced to chloride ions (Cl⁻). The overall reaction produces sodium chlorate (NaClO₃) and sodium chloride (NaCl).

(c) Ammonia reacts with excess chlorine gas to form nitrogen trichloride (NCl₃) and hydrogen chloride (HCl).  This is an example of a substitution reaction where chlorine atoms replace hydrogen atoms in ammonia.

(d)  Heating orthophosphoric acid (H₃PO₄) leads to the formation of pyrophosphoric acid (H₄P₂O₇) by the elimination of a water molecule. Further heating can lead to the formation of more condensed phosphoric acids.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '22',
                    text: `(a) Write the chemical reactions for the following transformations (any two):
(i) Benzene to Phenol
(ii) Toluene to Benzyl alcohol
(iii) Benzene to Diphenyl
(b) Why aryl halide undergoes electrophilic substitution reaction rather than nucleophilic substitution reaction?`,
                    answer: `(a) (i) Benzene to Phenol:  Benzene is converted to phenol by cumene hydroperoxide method. Cumene (isopropylbenzene) is first prepared by Friedel-Crafts alkylation of benzene with propylene.  This is then oxidised to cumene hydroperoxide, which on acid treatment gives phenol and acetone.

(ii) Toluene to Benzyl alcohol: Toluene can be converted to benzyl alcohol by side chain oxidation using potassium permanganate (KMnO₄) or potassium dichromate (K₂Cr₂O₇) in acidic medium.


(b) Aryl halides are less reactive towards nucleophilic substitution reactions compared to alkyl halides due to the partial double bond character of the carbon-halogen bond in aryl halides. This is because of resonance of the lone pair of electrons on the halogen atom with the pi electrons of the benzene ring. This resonance effect makes the carbon-halogen bond stronger and shorter, making it difficult for the nucleophile to attack.  Furthermore, the sp² hybridized carbon atom in aryl halides is less accessible to nucleophilic attack compared to the sp³ hybridized carbon atom in alkyl halides.  Therefore, aryl halides preferentially undergo electrophilic substitution reactions, where the electron-rich benzene ring is attacked by an electrophile.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '23',
                    text: `(a) Identify A and B.
OH
|
C₆H₅NH₂  –––<sup>NaNO₂/HCl</sup>–––> A ––––> B
0-5°C
(b) Write only the chemical reactions of the following (any one):
(i) Carbylamine reaction
(ii) Hoffmann bromamide reaction`,
                    answer: `(a) A is benzenediazonium chloride (C₆H₅N₂Cl) formed by the diazotization of aniline (C₆H₅NH₂). B is phenol (C₆H₅OH) formed by the hydrolysis of benzenediazonium chloride.

(b) (i) Carbylamine reaction:  Primary amines react with chloroform and alcoholic potassium hydroxide to form isocyanides (carbylamines) which have an unpleasant odour.  The reaction is: R-NH₂ + CHCl₃ + 3KOH → R-NC + 3KCl + 3H₂O`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q32',
                    
                    number: '24',
                    text: `(a) Give an example of a biodegradable polymer.
(b) Match the following correctly:
Polymer                               Monomer
a. Natural Rubber                     i. 1,3 Butadiene + Styrene
b. Neoprene                           ii. 1,3 Butadiene + Acrylonitrile
c. Buna-N                             iii. Chloroprene
d. Buna-S                             iv. Isoprene`,
                    answer: `(a) Starch is an example of a biodegradable polymer.

(b) a - iv, b - iii, c - ii, d - i`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q33',
                    
                    number: '25',
                    text: `(a) Write the chemical reactions for the following transformations (any two):
(i) Benzyl chloride to benzyl alcohol
(ii) Methyl magnesium bromide to 2-methylpropan-2-ol
(iii) Acetophenone from phenol
(b) Arrange the following in increasing order of acidity:
OH     CH₃
|       ||
C₆H₅   O
       |
       NO₂     CH₃`,
                    answer: `(a) (i) Benzyl chloride can be converted to benzyl alcohol by nucleophilic substitution reaction using aqueous sodium hydroxide (NaOH).  The reaction involves the replacement of the chlorine atom by a hydroxyl group.

(ii)  Methyl magnesium bromide (Grignard reagent) reacts with acetone (propan-2-one) followed by acidic hydrolysis to yield 2-methylpropan-2-ol. This is an example of a Grignard reaction, where the Grignard reagent acts as a nucleophile.

(iii) Acetophenone can be prepared from phenol through Friedel-Crafts acylation.  Phenol is first reacted with acetyl chloride (CH₃COCl) in the presence of anhydrous aluminium chloride (AlCl₃) as a Lewis acid catalyst.


(b)  The increasing order of acidity is:  CH₃-C₆H₄-OH < C₆H₅OH <  NO₂-C₆H₄-OH.  The electron-donating methyl group in CH₃-C₆H₄-OH decreases the acidity of phenol by increasing electron density on the oxygen atom, making it less likely to donate a proton.  The nitro group (NO₂) in NO₂-C₆H₄-OH is an electron-withdrawing group, which increases the acidity by decreasing electron density on the oxygen atom, making it easier to donate a proton.  Phenol (C₆H₅OH) has intermediate acidity.`,
                    marks: '3',
                    type: 'short'
                }
            
            ]
        ,
            'long-answer-questions': [
                
                {
                    id: 'q34',
                    
                    number: '26',
                    text: `(a) What type of bonding helps in stabilizing the secondary structure of proteins?
(b) Answer the following questions (any two):
(i) How are vitamins classified? Name the vitamin deficiency which causes scurvy.
(ii) What is glycogen? How is it different from starch?
(iii) Name the protein which is present in hair. What type of protein is this?`,
                    answer: `(a) Hydrogen bonds stabilize the secondary structure of proteins.  These bonds form between the –NH group of one amino acid and the –CO group of another amino acid in the polypeptide chain.

(b) (i) Vitamins are classified into two groups: fat-soluble vitamins (A, D, E, and K) and water-soluble vitamins (B vitamins and vitamin C). Scurvy is caused by the deficiency of vitamin C (ascorbic acid).

(b) (ii) Glycogen is a branched-chain polysaccharide of glucose that serves as a form of energy storage in animals and fungi.  Unlike starch, which is found in plants and consists of amylose (unbranched) and amylopectin (branched) components, glycogen is more extensively branched, leading to a more compact structure and faster glucose mobilization.

(b) (iii)  The protein present in hair is keratin. Keratin is a fibrous protein.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q35',
                    
                    number: '27',
                    text: `(a) Draw the structure of any one of the following:
(i) Chlorous acid
(ii) S₈
(b) Answer the following questions (any two):
(i) Are the bond lengths of all five P—Cl bonds in PCl₅ molecule equal? Justify your answer.
(ii) Explain why HNO₃ behaves both as oxidizing as well as reducing agent.
(iii) When HCl reacts with finely powdered iron, it forms ferrous chloride and not ferric chloride. Explain why?`,
                    answer: `(a)  Structure of Chlorous acid (HClO₂):  H-O-Cl=O.  The chlorine atom is double bonded to one oxygen atom and single bonded to another oxygen atom, which is further bonded to a hydrogen atom.

(b)(i) No, the bond lengths of all five P—Cl bonds in PCl₅ are not equal. PCl₅ exhibits a trigonal bipyramidal geometry.  It has two types of P-Cl bonds: three equatorial bonds and two axial bonds. The axial bonds are longer than the equatorial bonds due to greater repulsion from the equatorial bonds.

(b)(ii) HNO₃ acts as an oxidizing agent due to the presence of nitrogen in its highest oxidation state (+5).  It readily accepts electrons and gets reduced, typically to NO₂ or NO.  However, under specific conditions (e.g., reaction with a strong oxidizing agent like concentrated H₂SO₄), it can act as a reducing agent, where nitrogen gets oxidized to a higher oxidation state.

(b)(iii)  HCl is a relatively weak oxidizing agent.  When it reacts with iron, it provides only the H⁺ ions for the reaction.  The reaction is primarily controlled by the reducing power of iron.  Iron readily loses two electrons to form Fe²⁺ (ferrous ion), which is more stable than Fe³⁺ (ferric ion) under these conditions.  The formation of ferric chloride requires a stronger oxidizing agent.`,
                    marks: '5',
                    type: 'long'
                }
            ,
//                 {
//                     id: 'q36',
                    
//                     number: '28',
//                     text: `Complete the following reactions: 1x5=5
// (i)  …
// (ii) …
// (iii) …
// (iv) …
// (v) …`,
//                     answer: `The question is incomplete as the reactions (i) to (v) are missing.  Please provide the reactions to be completed.  I need the reactants to provide the completed reactions based on NCERT chemistry.`,
//                     marks: '5',
//                     type: 'long'
//                 }
            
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
          <h1>Chemistry PYQ Solutions - 2022</h1>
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
            key='Very Short Answer Questions'
            className={activeSection === 'very-short-answer-questions' ? 'active' : ''}
            onClick={() => setActiveSection('very-short-answer-questions')}
          >
            Very Short Answer Questions
          </button>
          
          <button
            key='Short Answer Questions (2 marks each)'
            className={activeSection === 'short-answer-questions-(2-marks-each)' ? 'active' : ''}
            onClick={() => setActiveSection('short-answer-questions-(2-marks-each)')}
          >
            Short Answer Questions (2 marks each)
          </button>
          
          <button
            key='Short Answer Questions (3 marks each)'
            className={activeSection === 'short-answer-questions-(3-marks-each)' ? 'active' : ''}
            onClick={() => setActiveSection('short-answer-questions-(3-marks-each)')}
          >
            Short Answer Questions (3 marks each)
          </button>
          
          <button
            key='Long Answer Questions'
            className={activeSection === 'long-answer-questions' ? 'active' : ''}
            onClick={() => setActiveSection('long-answer-questions')}
          >
            Long Answer Questions 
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

      <style >{`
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

export default ExamSolutions2212chem;
