import React, { useState } from 'react';

const ExamSolutions2312chem = () => {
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
    const allQuestionIds = ['q334345','q858543','q422992','q763184','q936543','q41034','q605651','q896940','q692577','q314152','q250651','q48344','q314152','q857152','q314152','q737702','q314152','q299351','q955609','q26118','q906486','q442122','q314152','q928047','q414000','q623481','q600541','q567550','q246123','q314152','q408280','q532568','q314152','q756075','q259270','q84615','q335808','q314152'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    
            'very-short-answer-questions': [
                
                {
                    id: 'q334345',
                    number: '1',
                    text: `Why is ZnO colourless at room temperature and turns yellow on heating?`,
                    // 
                    answer: `ZnO is colourless at room temperature due to the presence of completely filled d-orbitals in Zn²⁺ ions, preventing d-d transitions.  Upon heating, it loses oxygen, forming zinc interstitials and oxygen vacancies.  This results in the presence of excess Zn²⁺ ions, leading to the yellow colour.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q858543',
                    number: '2',
                    text: `How much percentage of space is empty in a hexagonal closed packed solid?`,
                    // 
                    answer: `26%`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q422992',
                    number: '3',
                    text: `Write the name of the catalyst used during the synthesis of Cl₂ from HCl by Deacon’s process.`,
                    
                    answer: `CuCl₂`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q763184',
                    number: '4',
                    text: `Name the following chemical reaction:
(i) CO, 400K/4-7 atm
Na₂H
(ii) Dil. HCl`,
                    
                    answer: `(i)  This reaction is the reduction of carbon monoxide to form sodium formate.  (ii) This is a simple acid-base reaction where sodium formate reacts with dilute hydrochloric acid.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q936543',
                    number: '5',
                    text: `Write two significances of Hoffmann bromamide degradation reaction.`,
                    
                    answer: `It converts primary amides to amines with one carbon atom less.  It helps in determining the structure of amides.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q41034',
                    number: '6',
                    text: `Arrange the following in increasing order of their pKₐ values in aqueous solution:
(C₂H₅)₃N, NH₃, (C₂H₅)₂NH and C₂H₅NH₂`,
                    
                    answer: `(C₂H₅)₃N < (C₂H₅)₂NH < C₂H₅NH₂ < NH₃`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q605651',
                    number: '7',
                    text: `Which of the following compounds would undergo Cannizzaro reaction?
(a) Formaldehyde
(b) Acetaldehyde`,
                    
                    answer: `(a) Formaldehyde`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q896940',
                    number: '8',
                    text: `Among the isomeric alkanes of molecular formula C₅H₁₂, identify the one that on photochemical chlorination yields a single monochloride.`,
                    
                    answer: `Neopentane (2,2-dimethylpropane).`,
                    marks: '1',
                    type: 'short'
                }
            
            ]
        ,
            'short-answer-questions-(2-marks-each)': [
                
                {
                    id: 'q692577',
                    number: '9',
                    text: `Element B crystallizes in body centered cubic (bcc) unit cell. Calculate the approximate number of unit cells in 9.2 gm of element B. (Atomic number of B = 23 u)`,
                    
                    answer: `In a bcc unit cell, there are 2 atoms per unit cell.  The molar mass of element B is 23 g/mol.  Number of moles = mass/molar mass = 9.2 g / 23 g/mol = 0.4 mol.  Number of atoms = 0.4 mol × 6.022 × 10²³ atoms/mol ≈ 2.4 × 10²³ atoms.  Since there are 2 atoms per unit cell, the approximate number of unit cells is (2.4 × 10²³ atoms) / (2 atoms/unit cell) ≈ 1.2 × 10²³ unit cells.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q314152',
                    number: 'OR',
                    text: `The edge length of a face centered cubic cell of an ionic substance is 508 pm. If the radius of the cation is 110 pm, then calculate the radius of the anion.`,
                    
                    answer: `In a face-centered cubic (fcc) unit cell, the relationship between the edge length (a) and the radii of the cation (r⁺) and anion (r⁻) is given by:  a = 2(r⁺ + r⁻).  Given a = 508 pm and r⁺ = 110 pm, we can solve for r⁻: 508 pm = 2(110 pm + r⁻).  Therefore, r⁻ = (508 pm / 2) - 110 pm = 144 pm.  The radius of the anion is 144 pm.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q250651',
                    number: '10',
                    text: `What is meant by negative deviation from Raoult’s law? What type of non-ideal solution is formed when ethanol is mixed with water?`,
                    
                    answer: `Negative deviation from Raoult's law occurs when the partial vapour pressure of each component in a solution is lower than predicted by Raoult's law.  This happens when the intermolecular forces between the components (A-B) are stronger than the intermolecular forces between the molecules of the individual components (A-A and B-B). When ethanol is mixed with water, a solution showing negative deviation from Raoult's law is formed.  This is because strong hydrogen bonding exists between ethanol and water molecules, which is stronger than the hydrogen bonding between ethanol molecules themselves or between water molecules themselves.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q48344',
                    number: '11',
                    text: `The following limiting molar conductivity are given:
Λ°(H₂SO₄) = x S cm²mol⁻¹
Λ°(K₂SO₄) = y S cm²mol⁻¹
Λ°(CH₃COOK) = z S cm²mol⁻¹
Calculate limiting molar conductivity of acetic acid.`,
                    
                    answer: `Λ°(CH₃COOH) = ½[Λ°(H₂SO₄) + 2Λ°(CH₃COOK) - Λ°(K₂SO₄)] = ½[x + 2z - y] S cm²mol⁻¹`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q314152',
                    number: 'OR',
                    text: `The cell potential for the following cell is 0.576 V at 298 K. Calculate the pH of the solution:
Pt|H₂(g)|H⁺(aq)||Cu²⁺(0.01 M)|Cu(s)
Given, E°(Cu²⁺/Cu) = 0.34 V`,
                    
                    answer: `The cell reaction is: Cu²⁺(aq) + H₂(g) → 2H⁺(aq) + Cu(s).  Using the Nernst equation, E<sub>cell</sub> = E°<sub>cell</sub> - (RT/nF)lnQ, where Q is the reaction quotient.  E°<sub>cell</sub> = E°<sub>Cu²⁺/Cu</sub> - E°<sub>H⁺/H₂</sub> = 0.34 V - 0 V = 0.34 V.  Substituting the given values (E<sub>cell</sub> = 0.576 V,  n=2,  [Cu²⁺] = 0.01 M,  P<sub>H₂</sub> = 1 atm), we get: 0.576 = 0.34 - (0.0591/2)log([H⁺]²/0.01). Solving for [H⁺], we obtain [H⁺] = 10⁻⁴ M. Therefore, pH = -log[H⁺] = 4.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q857152',
                    number: '12',
                    text: `For the first order reaction A → 2B, 1 mole of reactant A gives 0.4 moles of B after 100 minutes. Calculate the half-life period of the reaction.`,
                    
                    answer: `For a first-order reaction, the rate constant (k) is related to the half-life (t<sub>1/2</sub>) by the equation: t<sub>1/2</sub> = 0.693/k.  Since 1 mole of A gives 0.4 moles of B, 0.2 moles of A have reacted (as 1 mole A → 2 moles B).  Using the integrated rate law for first order reaction, ln([A]<sub>t</sub>/[A]<sub>0</sub>) = -kt, where [A]<sub>t</sub> = 0.8 mol and [A]<sub>0</sub> = 1 mol, and t = 100 min, we can calculate k:  k = -ln(0.8)/100 min. Substituting this value of k into the half-life equation gives the half-life period.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q314152',
                    number: 'OR',
                    text: `The decomposition of NH₃ on platinum surface is a zero order reaction. What are the rates of production of N₂ and H₂ if K = 2.5 x 10⁻⁴ mol⁻¹L s⁻¹?`,
                    
                    answer: `The balanced chemical equation for the decomposition of NH₃ is: 2NH₃ → N₂ + 3H₂.  For a zero-order reaction, the rate is independent of reactant concentration and is equal to the rate constant, k.  Therefore, the rate of decomposition of NH₃ is 2.5 x 10⁻⁴ mol L⁻¹ s⁻¹.  From the stoichiometry, the rate of production of N₂ is (1/2) * rate of decomposition of NH₃ = 1.25 x 10⁻⁴ mol L⁻¹ s⁻¹, and the rate of production of H₂ is (3/2) * rate of decomposition of NH₃ = 3.75 x 10⁻⁴ mol L⁻¹ s⁻¹.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q737702',
                    number: '13',
                    text: `Why is Cr²⁺ reducing and Mn³⁺ oxidizing when both have d⁴ configuration?`,
                    
                    answer: `Cr²⁺ is reducing because it readily loses one electron to attain the stable d³ configuration (half-filled t<sub>2g</sub> orbitals), which has extra stability.  Mn³⁺ is oxidizing because it readily gains one electron to achieve the stable d⁵ configuration (half-filled d orbitals), also possessing extra stability.  Both ions have a d⁴ configuration, but their differing electronic configurations after electron transfer lead to their contrasting redox behaviour.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q314152',
                    number: 'OR',
                    text: `Out of Cu⁺ and Cu²⁺, which ion is more stable in aqueous solution and why?`,
                    
                    answer: `Cu²⁺ is more stable in aqueous solution.  This is because the hydration enthalpy of Cu²⁺ is much higher than that of Cu⁺, which more than compensates for the second ionization enthalpy.  The larger charge density of Cu²⁺ leads to stronger interaction with water molecules, resulting in greater hydration enthalpy.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q299351',
                    number: '14',
                    text: `Define atomisation enthalpy. Arrange the following in increasing order of their atomisation enthalpy.
Mn, Fe, Zn`,
                    
                    answer: `Atomisation enthalpy is the enthalpy change on converting one mole of gaseous atoms from the elemental form into isolated gaseous atoms.  The increasing order of atomisation enthalpy for Mn, Fe, and Zn is Zn < Mn < Fe. This is because the strength of metallic bonding increases across the 3d series from left to right (Zn is a d<sup>10</sup> element and has weaker metallic bonding than Mn and Fe) resulting in higher atomisation enthalpy.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q955609',
                    number: '15',
                    text: `Answer the following questions:
(a) How do polar solvents help in the first step in Sɴ1 mechanism?
(b) Write the structure of the major organic product produced in the following reaction:
CH₃CH₂I + AgCN → C₂H₅OH/H₂O`,
                    
                    answer: `(a) Polar solvents stabilize the carbocation intermediate formed in the first step of the S<sub>N</sub>1 mechanism by solvating it. This stabilization lowers the activation energy and facilitates the rate-determining step.

(b) CH₃CH₂NC`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q26118',
                    number: '16',
                    text: `Write the mechanism of the reaction of HI with methoxyethane.`,
                    
                    answer: `HI reacts with methoxyethane (ethyl methyl ether) via nucleophilic substitution (SN1).  The iodide ion acts as a nucleophile, attacking the less hindered carbon atom (methyl carbon) leading to the formation of methanol and iodoethane.  This reaction proceeds through a carbocation intermediate.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q906486',
                    number: '17',
                    text: `Carboxylic acid and alcohol can form intermolecular hydrogen bonding. But the boiling point of carboxylic acid is more than that of the corresponding alcohol. Why?`,
                    
                    answer: `Carboxylic acids form stronger intermolecular hydrogen bonds than alcohols due to the presence of two oxygen atoms in the carboxyl group (-COOH).  The dimerization of carboxylic acid molecules through two hydrogen bonds significantly increases their intermolecular forces, leading to higher boiling points compared to alcohols with similar molecular weight.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q442122',
                    number: '18',
                    text: `A coordination compound with molecular formula CrCl₃.5H₂O precipitates two moles of AgCl with AgNO₃ solution. What is the structure of the compound?`,
                    
                    answer: `The compound is [Cr(H₂O)₅Cl]Cl₂.  Since two moles of AgCl precipitate, two chloride ions are present outside the coordination sphere.  The remaining three chloride ions are one inside and two outside the coordination sphere.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q314152',
                    number: 'OR',
                    text: `Draw the facial and meridional isomers of the complex compound [Co(NH₃)₃(NO₂)₃].`,
                    
                    answer: `The complex [Co(NH₃)₃(NO₂)₃] exhibits geometrical isomerism.  Two isomers are possible: facial (fac) and meridional (mer).  In the fac isomer, three identical ligands (NH₃ or NO₂) occupy one face of the octahedron. In the mer isomer, three identical ligands occupy a plane passing through the central metal ion.`,
                    marks: '2',
                    type: 'short'
                }
            
            ]
        ,
            'short-answer-questions-(3-marks-each)': [
                
                {
                    id: 'q928047',
                    number: '19',
                    text: `Show that for the reactions of first order, half-life period is independent of initial concentrations. What is the unit of rate constant of a zero order reaction?`,
                    
                    answer: `For a first-order reaction, the rate law is given by:  Rate = k[A], where k is the rate constant and [A] is the concentration of reactant A.  The half-life (t<sub>1/2</sub>) is the time required for the concentration of reactant to reduce to half its initial value.  Integrating the rate law and substituting [A] = [A]₀/2 at t = t<sub>1/2</sub>, we get t<sub>1/2</sub> = 0.693/k.  Since the half-life depends only on the rate constant (k), which is independent of the initial concentration, the half-life of a first-order reaction is independent of initial concentration.  The unit of the rate constant for a zero-order reaction is mol L<sup>-1</sup> s<sup>-1</sup>.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q414000',
                    number: '20',
                    text: `Answer the following questions (any three):
(a) What is the effect of pressure on the adsorption of gases on solids?
(b) Why are hydrophobic sols easily coagulated?
(c) How do emulsifiers stabilize emulsions?
(d) Give an example of a biochemical catalyst.`,
                    
                    answer: `(a) Adsorption of gases on solids increases with an increase in pressure.  This is because higher pressure leads to a higher concentration of gas molecules near the solid surface, increasing the chances of adsorption.

(b) Hydrophobic sols are easily coagulated because the particles have a very weak affinity for the dispersion medium (water).  A small amount of electrolyte can easily neutralize the charge on the colloidal particles, leading to their aggregation and precipitation.

(c) Emulsifiers stabilize emulsions by reducing the interfacial tension between the two immiscible liquids. They form a layer around the dispersed phase droplets, preventing them from coalescing and thus maintaining the stability of the emulsion.  This is achieved because emulsifiers are amphiphilic, possessing both hydrophilic and hydrophobic parts, allowing them to interact with both the aqueous and oily phases.

(d) Enzymes are biochemical catalysts.  For example,  sucrase is an enzyme that catalyses the hydrolysis of sucrose into glucose and fructose.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q623481',
                    number: '21',
                    text: `Answer the following questions:
(a) The elevation in boiling point for 1 molal solution of non-volatile solute A is 3 K and the depression in freezing point for 2 molal solution of A in the same solvent is 6 K. What is the ratio of K<sub>b</sub> and K<sub>f</sub>?
(b) A gaseous mixture of two substances A and B, under a total pressure of 0.8 atm is in equilibrium with an ideal liquid solution. If the mole fraction of substance A is 0.5 in the vapour phase and 0.2 in the liquid phase, then calculate the vapour pressure of pure liquid A.`,
                    
                    answer: `(a)  Elevation in boiling point, ΔT<sub>b</sub> = K<sub>b</sub>m, where m is molality.  Depression in freezing point, ΔT<sub>f</sub> = K<sub>f</sub>m.  For solution A, 3 K = K<sub>b</sub>(1 molal) and 6 K = K<sub>f</sub>(2 molal). Therefore, K<sub>b</sub> = 3 K kg mol<sup>-1</sup> and K<sub>f</sub> = 3 K kg mol<sup>-1</sup>. The ratio K<sub>b</sub>/K<sub>f</sub> = 1.

(b) According to Raoult's law, the partial pressure of A in the vapour phase (P<sub>A</sub>) is given by P<sub>A</sub> = x<sub>A</sub><sup>liquid</sup> P<sub>A</sub><sup>o</sup>, where x<sub>A</sub><sup>liquid</sup> is the mole fraction of A in the liquid phase and P<sub>A</sub><sup>o</sup> is the vapour pressure of pure liquid A.  Also, the total pressure (P<sub>total</sub>) is given by P<sub>total</sub> = P<sub>A</sub> + P<sub>B</sub> = 0.8 atm.  Given x<sub>A</sub><sup>vapour</sup> = 0.5 and x<sub>A</sub><sup>liquid</sup> = 0.2. Using the relation  x<sub>A</sub><sup>vapour</sup> = (P<sub>A</sub>/P<sub>total</sub>), we get 0.5 = P<sub>A</sub>/0.8 atm.  Therefore, P<sub>A</sub> = 0.4 atm.  Substituting this into Raoult's law: 0.4 atm = 0.2 P<sub>A</sub><sup>o</sup>. Solving for P<sub>A</sub><sup>o</sup>, we get P<sub>A</sub><sup>o</sup> = 2 atm.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q600541',
                    number: '22',
                    text: `Why is a solution of [Ni(H₂O)₆]²⁺ green while a solution of [Ni(CN)₄]²⁻ is colourless? What is the primary valency of Ni in [Ni(CO)₄]?`,
                    
                    answer: `[Ni(H₂O)₆]²⁺ is green because of d-d transitions.  Ni²⁺ has eight d electrons, and in an octahedral field of water ligands, these electrons are split into t₂g and eg levels.  Absorption of visible light causes electronic transitions between these levels, resulting in the complementary green colour.  [Ni(CN)₄]²⁻ is colourless because it is a square planar complex with a diamagnetic Ni²⁺ ion.  In this complex, the crystal field splitting energy is large enough to pair up the electrons, preventing d-d transitions in the visible region.  The primary valency of Ni in [Ni(CO)₄] is zero, as CO is a neutral ligand.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q567550',
                    number: '23',
                    text: `Answer the following questions: [Either (a) and (b) or only (c)]
(a) What will happen when vapour of 3° alcohol is passed over heated copper at 573 K?
(b) How to synthesize aspirin from salicylic acid?
(c) How will you convert the following?
    (i) Acetaldehyde to isopropanol
    (ii) Phenol to 2,4,6 tribromophenol
    (iii) Ethanol to chloroform`,
                    
                    answer: `(a) When vapours of a 3° alcohol are passed over heated copper at 573 K, dehydration occurs.  However, 3° alcohols do not undergo dehydration easily under these conditions, unlike primary and secondary alcohols.  Therefore, no significant reaction will be observed.

(b) Aspirin (acetylsalicylic acid) is synthesized by the acetylation of salicylic acid using acetic anhydride in the presence of an acid catalyst like concentrated sulfuric acid or phosphoric acid.

(c) (i) Acetaldehyde can be converted to isopropanol by first reducing it to ethanol using a reducing agent like LiAlH₄ or NaBH₄.  Then, ethanol is dehydrated to ethene, followed by addition of water in the presence of an acid catalyst to form ethanol. Finally, ethanol is reacted with methyl magnesium bromide (Grignard reagent) followed by hydrolysis to yield isopropanol.

(ii) Phenol reacts with bromine water to form 2,4,6-tribromophenol.  The reaction occurs readily at room temperature due to the activating effect of the hydroxyl group on the benzene ring.

(iii) Ethanol is converted to chloroform by first oxidizing it to ethanal using an oxidizing agent like acidified potassium dichromate. Ethanal is then treated with bleaching powder (Ca(OCl)₂) to yield chloroform.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q246123',
                    number: '24',
                    text: `Answer the following questions:
Convert the following:
(i) Ethyl amine to Ethyl isocyanide
(ii) Aniline to p-Nitroaniline
(iii) Acetamide to Methyl amine`,
                    
                    answer: `(i) Ethyl amine to Ethyl isocyanide:  Ethyl amine reacts with chloroform in the presence of alcoholic KOH to form ethyl isocyanide (Carbylamine reaction).

(ii) Aniline to p-Nitroaniline:  Aniline is first nitrated using a mixture of concentrated nitric acid and concentrated sulfuric acid at a low temperature (273-278 K) to prevent the formation of meta-isomer.  This gives p-nitroaniline as the major product.

(iii) Acetamide to Methyl amine: Acetamide undergoes Hoffmann bromamide degradation reaction.  Treatment of acetamide with bromine in an aqueous or ethanolic solution of sodium hydroxide gives methyl amine.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q314152',
                    number: 'OR',
                    text: `Explain why:
(i) The pKₐ value of aniline is more than that of methylamine.
(ii) Amine is soluble in water but aniline is not.
(iii) Aniline does not undergo Friedel-Craft reaction.`,
                    
                    answer: `(i) Aniline's pKₐ value is higher than methylamine's because the lone pair of electrons on the nitrogen atom in aniline is delocalized over the benzene ring through resonance. This reduces the availability of the lone pair for protonation, making aniline a weaker base and thus having a higher pKₐ value compared to methylamine, where the lone pair is readily available for protonation.

(ii)  Amines, like methylamine, are soluble in water due to hydrogen bonding between the nitrogen atom's lone pair and water molecules.  Aniline, however, has a large hydrophobic benzene ring which hinders the formation of hydrogen bonds with water, making it less soluble. The reduced hydrogen bonding outweighs the effect of the amine group.

(iii) Aniline does not undergo Friedel-Crafts reactions because the lone pair of electrons on the nitrogen atom coordinates with the Lewis acid catalyst (like AlCl₃) used in these reactions. This forms a complex, deactivating the ring towards electrophilic substitution and preventing the reaction from proceeding.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q408280',
                    number: '25',
                    text: `Answer the following questions:
(a) Which structure of protein is normally unaffected during denaturation of protein?
OR
A non-reducing sugar on hydrolysis gives two reducing monosaccharides. Write the name of the non-reducing sugar.
(b) Name the central metal ion present in Vitamin B₁₂.
OR
What pyrimidine bases are present in DNA?
(c) Why are vitamins also called coenzymes?`,
                    
                    answer: `(a) Primary structure.  Denaturation affects only the secondary, tertiary, and quaternary structures of a protein, leaving the primary structure (sequence of amino acids) intact.

OR

Sucrose.

(b) Cobalt (Co²⁺).

OR

Cytosine and Thymine.

(c) Vitamins act as coenzymes because many enzymes require a non-protein part called a cofactor for their activity.  Vitamins often function as these cofactors, assisting enzymes in carrying out their catalytic functions.  They are therefore called coenzymes.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q532568',
                    number: '26',
                    text: `(a) Classify the following as addition and condensation polymers:
Terylene, Bakelite, Polyvinyl Chloride, Polythene
(b) Give an example of a biodegradable aliphatic polyester.`,
                    
                    answer: `(a)  Terylene and Bakelite are condensation polymers.  Terylene is formed by condensation polymerization of terephthalic acid and ethylene glycol, eliminating a water molecule. Bakelite is formed by condensation polymerization of phenol and formaldehyde. Polyvinyl Chloride (PVC) and Polythene (polyethylene) are addition polymers.  PVC is formed by the addition polymerization of vinyl chloride monomers, while polythene is formed by the addition polymerization of ethene monomers.


(b)  PHBV (Polyhydroxybutyrate-co-β-hydroxyvalerate) is an example of a biodegradable aliphatic polyester.`,
                    marks: '4+1=5',
                    type: 'short'
                }
            ,
                {
                    id: 'q314152',
                    number: 'OR',
                    text: `Which of the following polymers can be formed by using the following monomer unit?  (Structure provided in original)`,
                    
                    answer: `The provided monomer unit (structure needed) is crucial for determining the polymer.  Assuming the monomer unit is a simple alkene (like ethene, propene etc.), it would undergo addition polymerization.  This involves the monomers adding to each other without the loss of any atoms, forming long chains.  For example, if the monomer is ethene (CH2=CH2), the resulting polymer would be polyethene (-CH2-CH2-)n, a common plastic.  If the monomer has a different substituent on the alkene, a different polymer with varying properties would result.  The specific polymer formed depends entirely on the structure of the given monomer.  Without the structure, a definitive answer cannot be provided.`,
                    marks: '5',
                    type: 'short'
                }
            ,
                {
                    id: 'q756075',
                    number: '27',
                    text: `Three electrolytic cells A, B and C containing electrolytes ZnSO₄, AgNO₃ and CaSO₄ respectively were connected in series. A steady current of 1.5 A was passed through them and 1.45 g Ag was deposited at the cathode of cell B.
(i) How long did the current flow?
(ii) What mass of copper and zinc were deposited?
(Given: Atomic mass of Cu = 63.5 u, Zn = 65.3 u and Ag = 108 u)`,
                    
                    answer: `(i)  The deposition of silver at the cathode follows Faraday's first law of electrolysis:  m = ZIt, where m is the mass deposited, Z is the electrochemical equivalent, I is the current, and t is the time.  For silver, Z = (108 g/mol) / (96500 C/mol) = 1.118 × 10⁻³ g/C.  Rearranging the equation and substituting the given values (m = 1.45 g, I = 1.5 A), we get t = m / (ZI) = 1.45 g / (1.118 × 10⁻³ g/C × 1.5 A) ≈ 865 s.

(ii) Since the cells are connected in series, the same amount of charge flows through each.  The mass of zinc deposited in cell A can be calculated using the same Faraday's law.  The electrochemical equivalent of zinc is Z<sub>Zn</sub> = (65.3 g/mol) / (2 × 96500 C/mol) (since Zn²⁺ requires 2 electrons).  The mass of zinc deposited is m<sub>Zn</sub> = Z<sub>Zn</sub>It =  (65.3 g/mol) / (2 × 96500 C/mol) × 1.5 A × 865 s ≈ 0.43 g.  The question asks for the mass of copper deposited, which is not relevant as copper is not involved in the given electrolytic cells.  Therefore, only the mass of zinc is calculated.`,
                    marks: '3',
                    type: 'long'
                }
            
            ]
        ,
            'long-answer-questions-(5-marks-each)': [
                
                {
                    id: 'q259270',
                    number: '28',
                    text: `(a) Answer the following (any three):
(i) Arrange the following compounds in increasing order of their boiling points: H₂S, H₂O, H₂Te, H₂Se
(ii) What is the number of non-ionisable hydrogen atoms present in the final product obtained from the hydrolysis of PCl₅?
(iii) What will form (mainly) when red phosphorus is heated in a sealed tube at 803 K?
(iv) Write the chemical formula of the xenon compound which has a pyramidal structure.
(b) What will happen when (any two):
(i) Lead nitrate is heated at 673 K.
(ii) Xe reacts with KF.
(iii) Chlorine gas is passed through hot and concentrated NaOH solution.`,
                    
                    answer: `(a)(i) The order of boiling points is H₂S < H₂Se < H₂Te < H₂O.  While H₂S, H₂Se, and H₂Te show a gradual increase in boiling point due to increasing molecular weight and van der Waals forces, H₂O has exceptionally high boiling point due to strong hydrogen bonding.

(ii) PCl₅ hydrolyses to form phosphoric acid (H₃PO₄).  In H₃PO₄, only one hydrogen atom is ionisable, while the other two are non-ionisable. Therefore, there are two non-ionisable hydrogen atoms.

(iii) When red phosphorus is heated in a sealed tube at 803 K, it converts to white phosphorus.

(iv) Xenon difluoride (XeF₂) is a xenon compound with a linear structure.  However,  XeOF₂ has a pyramidal structure.


(b)(i) When lead nitrate is heated at 673 K, it decomposes to form lead(II) oxide (PbO), nitrogen dioxide (NO₂), and oxygen (O₂).  The reaction is: 2Pb(NO₃)₂(s) → 2PbO(s) + 4NO₂(g) + O₂(g).

(ii) Xenon does not react with KF.  Xenon forms compounds with highly electronegative elements like fluorine and oxygen under specific conditions.

(iii) When chlorine gas is passed through hot and concentrated NaOH solution, it disproportionates to form sodium chloride (NaCl), sodium chlorate(V) (NaClO₃), and water (H₂O).  The reaction is: 3Cl₂ + 6NaOH → 5NaCl + NaClO₃ + 3H₂O.`,
                    marks: '5',
                    type: 'short'
                }
            ,
                {
                    id: 'q84615',
                    number: '29',
                    text: `(a) Answer the following:
(i) n-Butyl bromide has a higher boiling point than t-butyl bromide. Why?
(ii) Arrange the following in increasing order of their rate towards Sɴ1 reaction: CH₂=CH-CH₂-Cl, (CH₃)₂CH-Cl, CH₂=CH-CH₂-I
(iii) Write the Finkelstein reaction.
OR
An alkyl chloride (C₅H₁₁Cl) is an optically active compound. The compound was treated with metallic magnesium in ether and the product on treatment with ethanol produced 2-methylbutane. Write all the reactions and find out the structure of the alkyl chloride.
(b) Complete the following reactions:
(i)  Reaction with Na in dry ether (Reactants provided in original)
(ii) Reaction with Fe/HCl followed by HNO₃/0-5°C (Reactants provided in original)`,
                    
                    answer: `(a)(i) n-Butyl bromide has a higher boiling point than t-butyl bromide due to stronger intermolecular van der Waals forces.  n-Butyl bromide, being a linear molecule, has a larger surface area for interaction compared to the branched t-butyl bromide, leading to stronger London dispersion forces.

(ii) The increasing order of rate towards S<sub>N</sub>1 reaction is: (CH₃)₂CH-Cl < CH₂=CH-CH₂-Cl < CH₂=CH-CH₂-I.  S<sub>N</sub>1 reactions proceed via the formation of a carbocation intermediate.  The stability of the carbocation determines the rate.  (CH₃)₂CH-Cl forms a secondary carbocation, while CH₂=CH-CH₂-Cl forms an allylic carbocation (resonance stabilized), and CH₂=CH-CH₂-I forms an allylic carbocation. Allylic carbocations are more stable than secondary carbocations.  Iodide is a better leaving group than chloride, further enhancing the rate for CH₂=CH-CH₂-I.

(iii) The Finkelstein reaction is a halogen exchange reaction where an alkyl halide is treated with a sodium halide (NaI or NaBr) in dry acetone to replace one halogen with another.  For example, CH<sub>3</sub>CH<sub>2</sub>Cl + NaI → CH<sub>3</sub>CH<sub>2</sub>I + NaCl.  Acetone is used as a polar aprotic solvent which favours S<sub>N</sub>2 reaction.


OR

The optically active alkyl chloride (C₅H₁₁Cl) reacts with magnesium in ether to form a Grignard reagent. This Grignard reagent then reacts with ethanol to produce 2-methylbutane.  This indicates that the alkyl chloride must be a secondary halide. The reaction sequence is:

C₅H₁₁Cl + Mg → C₅H₁₁MgCl (Grignard reagent)
C₅H₁₁MgCl + C₂H₅OH → C₅H₁₂ + MgCl(OC₂H₅)

Since the product is 2-methylbutane, the Grignard reagent must be 2-methylbutylmagnesium chloride.  Therefore, the optically active alkyl chloride is 2-chlorobutane.  Only the chiral 2-chlorobutane will give this product.


(b)(i)  *(This requires the reactants to be provided.  A general example assuming the reactant is an alkyl halide is given below)*  Reaction with sodium in dry ether is a Wurtz reaction.  Two molecules of alkyl halide react to form a higher alkane. For example: 2CH<sub>3</sub>CH<sub>2</sub>Br + 2Na → CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub> + 2NaBr

(ii) *(This requires the reactants to be provided. A general example assuming the reactant is an aromatic compound is given below)* Reaction with Fe/HCl followed by HNO₃/0-5°C is a nitration reaction.  Fe/HCl generates an electrophile, and the nitronium ion (NO₂⁺) attacks the aromatic ring. For example, benzene reacts to form nitrobenzene: C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O.  The Fe/HCl acts as a catalyst.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q335808',
                    number: '30',
                    text: `An organic compound (A) with molecular formula C₈H₈O forms an orange-red precipitate (B) with Brady’s reagent and gives a yellow precipitate (C) on heating with iodine in the presence of sodium hydroxide. It neither reduces Tollens’ or Fehling’s reagent, nor does it decolourise bromine water or Baeyer’s reagent. On drastic oxidation with chromic acid, it gives carboxylic acid (D) having molecular formula C₇H₆O₂. Write all the necessary chemical reactions and mark all compounds from (A) to (D).`,
                    
                    answer: `Compound (A) is a ketone, C₈H₈O, that doesn't react with Tollens' or Fehling's reagent (indicating the absence of an aldehyde group) or bromine water/Baeyer's reagent (ruling out unsaturation).  The formation of an orange-red precipitate (B) with Brady's reagent (2,4-dinitrophenylhydrazine) confirms the presence of a carbonyl group, specifically a ketone. The yellow precipitate (C) obtained with iodine and NaOH indicates the presence of a methyl ketone group (iodoform test).  Drastic oxidation with chromic acid yields a carboxylic acid (D), C₇H₆O₂, suggesting the presence of a benzene ring.  Considering these observations, compound (A) is acetophenone (phenyl methyl ketone).

The reactions are:

(A) Acetophenone (C₈H₈O) + Brady's reagent → (B) 2,4-dinitrophenylhydrazone (orange-red precipitate)

(A) Acetophenone (C₈H₈O) + I₂/NaOH → (C) Iodoform (CHI₃, yellow precipitate) + Sodium benzoate

(A) Acetophenone (C₈H₈O) + Chromic acid (drastic oxidation) → (D) Benzoic acid (C₇H₆O₂)`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q314152',
                    number: 'OR',
                    text: `Complete the following reactions: (Reactions provided in original)`,
                    
                    answer: `Please provide the reactions to be completed.  I need the chemical equations to answer this question.`,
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
          <h1>Chemistry PYQ Solutions - 2023</h1>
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
            key='Long Answer Questions (5 marks each)'
            className={activeSection === 'long-answer-questions-(5-marks-each)' ? 'active' : ''}
            onClick={() => setActiveSection('long-answer-questions-(5-marks-each)')}
          >
            Long Answer Questions (5 marks each)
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
                    {/* <span className="marks-badge">{q.marks} mark{q.marks !== '1' ? 's' : ''}</span> */}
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
        /* Styles remain the same as previous version */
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
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding: 20px;
          cursor: pointer;
          background: #f8f9fa;
          position: relative;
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
          flex-grow: 1;
        }

        .marks-badge {
          position: absolute;
          top: 10px;
          right: 80px;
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
          border-top: 1px solid #eee;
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
          
          .marks-badge {
            position: static;
            margin-top: 10px;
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

export default ExamSolutions2312chem
