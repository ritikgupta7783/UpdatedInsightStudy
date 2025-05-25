import React, { useState } from 'react';

const ExamSolutions1912Chem = () => {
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
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32','q33','q34','q35','q36','q37','q38','q39','q40','q41','q42','q43'];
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
                    text: `Which of the following lattices has the highest packing efficiency?
(a) simple cubic closed packed (ccp) lattice
(b) body-centered cubic (bcc) lattice
(c) hexagonal closed packed (hcp) lattice`,
                    answer: `(c) hexagonal closed packed (hcp) lattice and (a) simple cubic closed packed (ccp) lattice.  Both hcp and ccp lattices have the highest packing efficiency of 74%.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '2',
                    text: `Define molality of a solution.`,
                    answer: `Molality is the number of moles of solute present in 1 kg (1000 g) of solvent.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '3',
                    text: `For a zero order reaction, will the molecularity be equal to zero? Explain.`,
                    answer: `No. Molecularity refers to the number of reacting species involved in an elementary reaction.  A zero-order reaction is one whose rate is independent of the concentration of reactants.  This does not imply zero reacting species; it simply means the rate-determining step involves something other than the concentration of reactants (e.g., surface area in heterogeneous catalysis).`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '4',
                    text: `In the first transition series of elements, which element shows the highest oxidation state?`,
                    answer: `Manganese (Mn) shows the highest oxidation state (+7) in the first transition series.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '5',
                    text: `Write the IUPAC names of [Co(NH₃)₄Cl(NO₂)]Cl and K₂[NiCl₄].`,
                    answer: `Tetraamminechloronitrito-N-cobalt(III) chloride and Potassium tetrachloronickelate(II).`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '6',
                    text: `Give one example of a globular protein.`,
                    answer: `Haemoglobin.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '7',
                    text: `The curve showing the variation of adsorption with pressure at constant temperature is called ______. (Fill in the blank)`,
                    answer: `Adsorption isotherm`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '8',
                    text: `What are the monomers of Buna-S rubber?`,
                    answer: `Styrene and 1,3-butadiene.`,
                    marks: '1',
                    type: 'short'
                }
            
            ]
        ,
            'short-answer-questions-(2-marks-each)': [
                
                {
                    id: 'q9',
                    
                    number: '9',
                    text: `What is meant by positive deviations from Raoult’s law? How is the sign of ΔmixH related to positive deviations from Raoult’s law?`,
                    answer: `Positive deviations from Raoult's law occur when the partial vapour pressure of each component in a solution is greater than what is expected according to Raoult's law.  This happens when the intermolecular forces between the components (A-B) are weaker than the intermolecular forces between the molecules of the individual components (A-A and B-B).  ΔmixH is positive for solutions exhibiting positive deviations from Raoult's law, indicating that energy is absorbed during the mixing process.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '10',
                    text: `Calculate the mass of compound (molar mass = 256 g mol⁻¹) to be dissolved in 75 g of benzene to lower its freezing point by 0.48 K (K<sub>f</sub> = 5.12 K kg mol⁻¹).`,
                    answer: `Using the formula for depression in freezing point, ΔT<sub>f</sub> = K<sub>f</sub> × m, where m is the molality.  We have ΔT<sub>f</sub> = 0.48 K and K<sub>f</sub> = 5.12 K kg mol⁻¹.  Therefore, molality (m) = ΔT<sub>f</sub> / K<sub>f</sub> = 0.48 K / 5.12 K kg mol⁻¹ = 0.09375 mol kg⁻¹.  Molality is defined as moles of solute per kg of solvent.  Let the mass of the compound be 'x' grams.  Moles of solute = x g / 256 g mol⁻¹.  Molality = (x g / 256 g mol⁻¹) / (75 g / 1000 g kg⁻¹) = 0.09375 mol kg⁻¹. Solving for x, we get x ≈ 1.8 g.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '10',
                    text: `1.0 g of a nonelectrolyte solute dissolved in 50 g of benzene lowered the freezing point of benzene by 0.40 K. The freezing point depression constant of benzene is 5.12 K kg mol⁻¹. Find the molar mass of the solute.`,
                    answer: `The molality (m) of the solution can be calculated using the formula ΔTf = Kf × m, where ΔTf is the freezing point depression (0.40 K), Kf is the cryoscopic constant of benzene (5.12 K kg mol⁻¹), and m is the molality.  Therefore, m = ΔTf / Kf = 0.40 K / 5.12 K kg mol⁻¹ = 0.078 mol/kg.  Since 1.0 g of solute is dissolved in 50 g (0.05 kg) of benzene, the number of moles of solute is 0.078 mol/kg × 0.05 kg = 0.0039 mol.  The molar mass of the solute is then calculated as mass/moles = 1.0 g / 0.0039 mol ≈ 256 g/mol.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '11',
                    text: `State Faraday’s first law. How much charge in terms of Faraday is required for the reduction of 1 mole of Cu²⁺ to Cu?`,
                    answer: `Faraday's first law of electrolysis states that the amount of a substance deposited or liberated at an electrode is directly proportional to the quantity of electricity passed through the electrolyte.  For the reduction of 1 mole of Cu²⁺ to Cu (Cu²⁺ + 2e⁻ → Cu), 2 moles of electrons are required. Since 1 Faraday is the charge of 1 mole of electrons, 2 Faradays of charge are needed.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '11',
                    text: `Define conductivity of an electrolytic solution. How does it vary with a decrease in concentration and why?`,
                    answer: `Conductivity of an electrolytic solution is the measure of its ability to conduct electricity.  It is defined as the conductance of a solution of 1 cm length and 1 sq cm area of cross-section.  With a decrease in concentration, conductivity decreases. This is because a decrease in concentration reduces the number of ions present per unit volume of the solution, thereby reducing the number of charge carriers available for conduction.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '12',
                    text: `Calculate the e.m.f. of the following cell at 298 K:
2Cr(s) + 3Fe²⁺(0.1M) → 2Cr³⁺(0.01M) + 3Fe(s)
Given: E°(Cr³⁺/Cr) = -0.74 V, E°(Fe²⁺/Fe) = -0.44 V`,
                    answer: `The cell reaction is 2Cr(s) + 3Fe²⁺(0.1M) → 2Cr³⁺(0.01M) + 3Fe(s).  The Nernst equation is used to calculate the EMF: E<sub>cell</sub> = E°<sub>cell</sub> - (RT/nF)lnQ.  Here, E°<sub>cell</sub> = E°<sub>cathode</sub> - E°<sub>anode</sub> = -0.44V - (-0.74V) = 0.30V.  Q = [Cr³⁺]²/ [Fe²⁺]³ = (0.01)²/(0.1)³ = 0.1.  Substituting values (R=8.314 J/Kmol, T=298K, n=6, F=96500 C/mol), E<sub>cell</sub> ≈ 0.30V - (0.0591/6)log(0.1) ≈ 0.30V + 0.00985V ≈ 0.31V.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '12',
                    text: `What type of battery is the lead storage battery? Write the anode and the cathode reactions and the overall reaction occurring in a lead storage battery.`,
                    answer: `Lead storage battery is a secondary battery.  The anode is lead and the cathode is lead dioxide.  The electrolyte is sulphuric acid.  Anode reaction: Pb(s) + SO₄²⁻(aq) → PbSO₄(s) + 2e⁻. Cathode reaction: PbO₂(s) + SO₄²⁻(aq) + 4H⁺(aq) + 2e⁻ → PbSO₄(s) + 2H₂O(l). Overall reaction: Pb(s) + PbO₂(s) + 2H₂SO₄(aq) → 2PbSO₄(s) + 2H₂O(l).`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '13',
                    text: `For a reaction A + B → P, the rate is given by:
Rate = [A][B]²
(i) How is the rate of reaction affected if the concentration of B is doubled?
(ii) What is the overall order of reaction if A is present in large excess?`,
                    answer: `(i) If the concentration of B is doubled, the rate of reaction will increase by a factor of four (2²). This is because the rate is directly proportional to the square of the concentration of B.

(ii) If A is present in large excess, its concentration remains effectively constant.  The rate law then becomes Rate = k'[B]², where k' = k[A] (k is the original rate constant).  Therefore, the overall order of the reaction becomes 2 (second order) with respect to B.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '13',
                    text: `For a reaction: 2NH₃(g) → N₂(g) + 3H₂(g)
Rate = k
(i) Write the order and molecularity of this reaction.
(ii) Write the unit of k.`,
                    answer: `(i) Order of the reaction is zero and molecularity is two.

(ii) Unit of k is mol L⁻¹ s⁻¹.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '14',
                    text: `What are alloys? Name the metals used for the formation of bronze.`,
                    answer: `Alloys are homogeneous mixtures of two or more metals, or a metal and a non-metal.  Bronze is an alloy made from copper and tin.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '15',
                    text: `Ti²⁺ salts are colourless while Cu²⁺ salts are coloured. Give reason.`,
                    answer: `Ti²⁺ ions have d² configuration, while Cu²⁺ ions have d⁹ configuration.  In Ti²⁺, there are no unpaired electrons available for d-d transitions, resulting in colourless salts.  However, Cu²⁺ has one unpaired electron, allowing for d-d electronic transitions which absorb visible light, resulting in coloured salts.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '15',
                    text: `Calculate the number of unpaired electrons in Cr³⁺ and V²⁺ ions.`,
                    answer: `Cr (chromium) has an electronic configuration of [Ar] 3d⁵ 4s¹.  Cr³⁺ loses three electrons, two from 4s and one from 3d, resulting in a configuration of [Ar] 3d³.  This leaves three unpaired electrons. V (vanadium) has an electronic configuration of [Ar] 3d³ 4s². V²⁺ loses two electrons from the 4s orbital, giving a configuration of [Ar] 3d³.  Therefore, V²⁺ also has three unpaired electrons.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '16',
                    text: `How will you convert the following (any two)? Give chemical equations only.
(i) Ethane to bromoethene
(ii) Benzene to biphenyl
(iii) Aniline to chlorobenzene`,
                    answer: `(i)  CH₃CH₃ + Br₂ → CH₂=CHBr + HBr (UV light)

(iii) C₆H₅NH₂ + NaNO₂ + HCl → C₆H₅N₂⁺Cl⁻ (0-5°C) ; C₆H₅N₂⁺Cl⁻ + CuCl/HCl → C₆H₅Cl + N₂`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '17',
                    text: `Give reasons:
(a) n-Butyl bromide has a higher boiling point than t-Butyl bromide.
(b) A racemic mixture is optically inactive.`,
                    answer: `(a) n-Butyl bromide has a higher boiling point than t-butyl bromide due to its greater surface area and stronger intermolecular forces.  n-Butyl bromide is a linear molecule allowing for greater surface contact and stronger London dispersion forces compared to the more compact, spherical t-butyl bromide.

(b) A racemic mixture is optically inactive because it contains equal amounts of enantiomers (d and l isomers) that rotate plane-polarized light in opposite directions. The rotations cancel each other out, resulting in no net rotation and thus optical inactivity.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '17',
                    text: `What are ambident nucleophiles? Give two examples of it.`,
                    answer: `Ambident nucleophiles are nucleophiles having two nucleophilic sites.  They can attack the electrophile from either of the two sites, leading to the formation of two different products. Examples include nitrite ion (NO₂⁻) which can attack through either the nitrogen or the oxygen atom, and thiocyanate ion (SCN⁻) which can attack through either the sulfur or the nitrogen atom.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '18',
                    text: `Answer the following questions: (any one)
(i) Give a reason for the higher boiling point of ethanol in comparison to methoxymethane.
(ii) Aniline does not undergo Friedel-Crafts reaction. Why?`,
                    answer: `Ethanol has a higher boiling point than methoxymethane due to the presence of intermolecular hydrogen bonding in ethanol.  Methoxymethane, lacking a hydroxyl group, can only exhibit weaker dipole-dipole interactions.  Hydrogen bonding is a stronger intermolecular force, requiring more energy to overcome, thus resulting in a higher boiling point for ethanol.`,
                    marks: '2',
                    type: 'short'
                }
            
            ]
        ,
            'short-answer-questions-(3-marks-each)': [
                
                {
                    id: 'q25',
                    
                    number: '19',
                    text: `(a) A compound forms a hexagonal close packed (hcp) structure. What is the total number of voids in 0.5 mol of it? How many of these are tetrahedral voids?
(b) What is the formula of a compound in which the element Y forms a cubic close packed (ccp) lattice and atoms of X occupy 1/3 of tetrahedral voids?`,
                    answer: `(a) In a hexagonal close-packed (hcp) structure, the number of tetrahedral voids is twice the number of atoms and the number of octahedral voids is equal to the number of atoms.  0.5 mol of the compound contains 0.5 × 6.022 × 10²³ atoms (Avogadro's number). Therefore, the total number of voids is 3 × 0.5 × 6.022 × 10²³ = 9.033 × 10²³ voids.  The number of tetrahedral voids is 2 × 0.5 × 6.022 × 10²³ = 6.022 × 10²³.

(b) In a cubic close-packed (ccp) structure, the number of atoms is equal to the number of octahedral voids and twice the number of tetrahedral voids. If atoms of X occupy 1/3 of tetrahedral voids, and the number of atoms of Y in ccp is 'N', then the number of tetrahedral voids is 2N.  Therefore, the number of X atoms is (1/3) × 2N = (2/3)N. The formula of the compound is X<sub>(2/3)N</sub>Y<sub>N</sub>, which simplifies to X₂Y₃.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '19',
                    text: `Calculate the packing efficiency of a simple cubic lattice.`,
                    answer: `In a simple cubic lattice, only one atom is present per unit cell, located at the corners.  Each corner atom is shared by eight adjacent unit cells, contributing 1/8th of its volume to each. Therefore, the total number of atoms per unit cell is 1 (8 corners × 1/8 atom/corner).  The volume occupied by one atom is (4/3)πr³, where 'r' is the atomic radius.  In a simple cubic lattice, the edge length (a) is equal to 2r.  The volume of the unit cell is a³ = (2r)³ = 8r³.  Packing efficiency is calculated as [(Volume occupied by atoms in the unit cell) / (Total volume of the unit cell)] × 100.  Substituting the values, we get [(1 × (4/3)πr³) / (8r³)] × 100 = (π/6) × 100 ≈ 52.4%.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '20',
                    text: `(a) What will be the effect of temperature on the rate constant?
(b) A first-order reaction has a rate constant of 10⁻² s⁻¹. How much time will be taken for 20 g of the reactant to be reduced to 5 g?`,
                    answer: `(a)  Increasing the temperature increases the rate constant.  This is because higher temperatures lead to a greater fraction of molecules possessing the minimum activation energy required for the reaction to occur.

(b) For a first-order reaction, the integrated rate law is given by:  t = (2.303/k) log ([R]₀/[R]t), where k is the rate constant, [R]₀ is the initial concentration, and [R]t is the concentration at time t.  Here, [R]₀ = 20 g and [R]t = 5 g.  Substituting the values, t = (2.303/10⁻² s⁻¹) log (20 g/5 g) = 138.6 s (approximately).`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '21',
                    text: `What are the differences between physisorption and chemisorption? Give a reason why a finely divided substance is more effective as an adsorbent.`,
                    answer: `Physisorption is caused by weak van der Waals forces, is non-specific, has low enthalpy of adsorption, is reversible, and forms multimolecular layers.  Chemisorption involves strong chemical bond formation, is highly specific, has high enthalpy of adsorption, is irreversible, and forms unimolecular layers.  A finely divided substance has a larger surface area per unit mass, providing more sites for adsorption, making it a more effective adsorbent.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '21',
                    text: `What is an adsorption isotherm? In reference to the Freundlich adsorption isotherm, write the expression for the absorption of gases on solids in the form of an equation.`,
                    answer: `An adsorption isotherm is a curve that shows the variation in the amount of gas adsorbed by a solid adsorbent with pressure at a constant temperature.  The Freundlich adsorption isotherm is an empirical relationship describing the adsorption of gases on solids.  It is expressed mathematically as: x/m = kP^(1/n), where x is the mass of gas adsorbed, m is the mass of the adsorbent, P is the pressure of the gas, k and n are constants that depend on the nature of the adsorbent and the gas at a particular temperature.  'n' is always greater than 1.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '22',
                    text: `Explain the role of the following in the processes mentioned:
(i) Depressant in the froth flotation process
(ii) Limestone in the metallurgy of iron.`,
                    answer: `(i) Depressants in froth flotation prevent certain types of gangue particles from forming froth along with the ore particles.  They selectively inhibit the wetting of unwanted minerals by the frothing agent, ensuring that only the desired ore particles are concentrated in the froth.

(ii) Limestone (CaCO₃) acts as a flux in the metallurgy of iron.  In the blast furnace, it reacts with silica (SiO₂) present in the ore as an impurity, forming calcium silicate (CaSiO₃) slag. This slag is less dense than molten iron and floats on top, allowing for easy removal, thus purifying the iron.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '22',
                    text: `Write short notes on:
(i) Zone refining
(ii) Froth flotation process`,
                    answer: `(i) Zone refining is a purification technique used for producing semiconductors and other materials of very high purity.  It is based on the principle that the impurities are more soluble in the melt than in the solid state. A molten zone is created and moved along a rod of the impure material, sweeping the impurities to one end.

(ii) Froth flotation is a method used for concentrating sulfide ores.  It is based on the difference in wettability of the ore and gangue particles.  The finely ground ore is mixed with water and a collector (e.g., pine oil) which preferentially wets the ore particles. Air is then blown through the mixture, creating froth. The ore particles, being hydrophobic, attach to the air bubbles and float to the surface, while the gangue particles remain in the water.  The froth containing the concentrated ore is skimmed off.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q32',
                    
                    number: '23',
                    text: `Answer the following:
(a) Noble gases have very low boiling points. Why?
(b) Copper does not dissolve in HCl while it does dissolve in HNO₃. Explain.`,
                    answer: `(a) Noble gases are monoatomic and have weak London dispersion forces between their atoms due to their complete octet and lack of polarity.  These weak forces require minimal energy to overcome, resulting in very low boiling points.

(b) Copper is a less reactive metal than hydrogen.  HCl is a non-oxidising acid, and thus cannot oxidise copper to Cu²⁺ ions.  However, HNO₃ is an oxidising acid.  The nitrate ions (NO₃⁻) in HNO₃ oxidise copper to Cu²⁺ ions, and the resulting Cu²⁺ ions then react with the nitrate ions to form copper nitrate, allowing copper to dissolve.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q33',
                    
                    number: '24',
                    text: `Explain the following with an example:
(i) Kolbe’s reaction.
(ii) Reimer-Tiemann reaction.`,
                    answer: `(i) Kolbe’s reaction involves the carboxylation of phenol to form salicylic acid.  Phenoxide ion reacts with carbon dioxide under high pressure and temperature (126°C and 4-7 atm) to form sodium salicylate, which upon acidification yields salicylic acid.  For example, sodium phenoxide reacts with CO₂ to give sodium salicylate, which on acidification gives salicylic acid.

(ii) Reimer-Tiemann reaction is the ortho-formylation of phenols.  Phenol reacts with chloroform in the presence of a strong alkali (NaOH) to give salicylaldehyde.  The reaction proceeds through the formation of a dichlorocarbene intermediate, which attacks the phenol ring at the ortho position.  For example, phenol reacts with chloroform and NaOH to produce salicylaldehyde.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q34',
                    
                    number: '24',
                    text: `(i) A Grignard reagent reacts with methanal to form CH₃-CH(CH₃)-CH₂-OH. Identify the Grignard reagent.
(ii) Name the reaction:
OH OH
CHO
CHCl₃ + aq. NaOH → ?
(iii) Write the IUPAC names of the following ether.
OC₂H₅`,
                    answer: `(i) The Grignard reagent reacts with methanal (formaldehyde) to form a secondary alcohol.  The product, CH₃-CH(CH₃)-CH₂-OH, is 3-methylbutan-2-ol. This indicates that the Grignard reagent must be isopropylmagnesium halide ( (CH₃)₂CHMgX, where X is a halide).

(ii) This reaction is the Haloform reaction.  It involves the reaction of a methyl ketone with sodium hydroxide and a halogen (here, chlorine) to produce a carboxylate ion and a haloform (chloroform in this case).

(iii) The IUPAC name of the given ether is ethoxy ethane.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q35',
                    
                    number: '25',
                    text: `What happens when:
(i) Cyclohexanecarbaldehyde reacts with PhMgBr and then H₃O⁺.
(ii) A carbonyl compound is treated with zinc-amalgam and concentrated hydrochloric acid.
(iii) Write the major and minor products of bromination of anisole in ethanoic acid medium.`,
                    answer: `(i) Cyclohexanecarbaldehyde reacts with PhMgBr (Grignard reagent) to form an adduct. Subsequent hydrolysis with H₃O⁺ yields 1-phenylcyclohexanol.  This is an example of nucleophilic addition to a carbonyl group.

(ii) Treatment of a carbonyl compound with zinc-amalgam and concentrated hydrochloric acid (Clemmensen reduction) results in the reduction of the carbonyl group (C=O) to a methylene group (CH₂).  For example, a ketone will be reduced to an alkane.

(iii) Bromination of anisole (methoxybenzene) in ethanoic acid medium is an electrophilic aromatic substitution. The major product is p-bromoanisole due to the activating and ortho/para-directing effect of the methoxy group. The minor product is o-bromoanisole.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q36',
                    
                    number: '25',
                    text: `An organic compound with the molecular formula C₉H₁₀O forms a 2,4-DNP derivative, reduces Tollens’ reagent and undergoes the Cannizzaro reaction. On vigorous oxidation, it gives 1,2-benzenedicarboxylic acid. Identify the compound.`,
                    answer: `The compound is 2-hydroxybenzaldehyde (salicylaldehyde).  It forms a 2,4-DNP derivative because it contains an aldehyde group.  Reduction of Tollens' reagent confirms the presence of an aldehyde group. The Cannizzaro reaction indicates the absence of an α-hydrogen atom adjacent to the aldehyde group. Vigorous oxidation yields 1,2-benzenedicarboxylic acid (phthalic acid), indicating a benzene ring with substituents at the 1 and 2 positions.  The hydroxyl group is placed at the 2 position to account for the Cannizzaro reaction.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q37',
                    
                    number: '26',
                    text: `Identify the product of the following reactions: (any two)
(a) CH₃-CHO ---(i) CH₃MgBr, (ii) H₂O → ?
(b) CH₃COCH₃ + I₂ + NaOH → ?
(c) 2CH₃CHO + conc. KOH → ?`,
                    answer: `(a) CH₃-CHO reacts with Grignard reagent (CH₃MgBr) to form an adduct, which on hydrolysis with H₂O gives isopropyl alcohol (CH₃)₂CHOH.

(b) CH₃COCH₃ undergoes iodoform reaction with I₂ and NaOH to produce iodoform (CHI₃) and sodium acetate (CH₃COONa).

(c)  2CH₃CHO undergoes aldol condensation in the presence of conc. KOH to form 3-hydroxybutanal.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q38',
                    
                    number: '27',
                    text: `Give one chemical test to distinguish between the following pairs of compounds:
(i) Methylamine and dimethylamine
(ii) Aniline and benzylamine`,
                    answer: `(i)  Methylamine and dimethylamine can be distinguished using the Carbylamine test.  Only primary amines like methylamine react with chloroform and alcoholic KOH to form isocyanides (carbylamines), which have a foul smell. Dimethylamine, being a secondary amine, will not give this test.

(ii) Aniline and benzylamine can be distinguished using the Hinsberg test.  Aniline, being a primary aromatic amine, reacts with Hinsberg reagent (benzenesulfonyl chloride) to form a sulfonamide which is insoluble in alkali. Benzylamine, a primary aliphatic amine, also reacts with Hinsberg reagent to form a sulfonamide, but this sulfonamide is soluble in alkali.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q39',
                    
                    number: '27',
                    text: `Account for the following:
(i) Ethylamine is soluble in water whereas aniline is not.
(ii) Methylamine in water reacts with ferric chloride to precipitate hydrated ferric oxide.`,
                    answer: `(i) Ethylamine forms hydrogen bonds with water due to the presence of a small alkyl group and a highly polar N-H bond. This strong interaction leads to its solubility. Aniline, however, has a large hydrophobic benzene ring which hinders the formation of hydrogen bonds with water, resulting in its low solubility.

(ii) Methylamine is a stronger base than water.  In aqueous solution, it accepts a proton from water, forming methylammonium ions and hydroxide ions. These hydroxide ions react with ferric chloride, precipitating hydrated ferric oxide (Fe2O3.xH2O) as a reddish-brown precipitate.  The reaction can be represented as: 3CH3NH2 + FeCl3 + 3H2O → Fe(OH)3 + 3CH3NH3+ + 3Cl−`,
                    marks: '3',
                    type: 'short'
                }
            
            ]
        ,
            'long-answer-questions-(5-marks-each)': [
                
                {
                    id: 'q40',
                    
                    number: '28',
                    text: `Answer the following questions:
(a) In which classes are polymers classified on the basis of molecular forces?
(b) Sleeping pills are recommended to patients suffering from sleeplessness, but it is not advisable to take them without consulting a doctor. Justify.
(c) What are tranquilizers? Give an example.
(d) Name one chemical responsible for the antiseptic property of Dettol.`,
                    answer: `(a) Polymers are classified into elastomers, fibres, and thermosetting polymers based on the molecular forces of attraction between their polymer chains.

(b) Sleeping pills, or hypnotics, are drugs that induce sleep.  Taking them without consulting a doctor is inadvisable because they can be addictive, have side effects like drowsiness and impaired coordination, and may interact negatively with other medications.  Incorrect dosage can also be harmful.  A doctor can assess the underlying cause of sleeplessness and prescribe the appropriate medication and dosage.

(c) Tranquilizers are neurologically active drugs that are used for the treatment of stress, anxiety, and mild or severe mental diseases. They reduce anxiety and tension without inducing sleep.  An example is diazepam.

(d) Chloroxylenol is one of the chemicals responsible for the antiseptic property of Dettol.`,
                    marks: '5',
                    type: 'short'
                }
            ,
                {
                    id: 'q41',
                    
                    number: '29',
                    text: `Answer the following:
(a) What happens when sulphur dioxide gas is passed through acidified potassium permanganate solution? Write the equation.
(b) Draw the structure of the following molecule and mention its shape: XeF₄
(c) Complete the following reactions: (any two)`,
                    answer: `(a) When sulphur dioxide gas is passed through acidified potassium permanganate solution, the purple colour of the solution disappears due to the reduction of Mn<sup>7+</sup> to Mn<sup>2+</sup>.  Sulphur dioxide acts as a reducing agent, getting oxidised to sulphuric acid. The equation is: 5SO<sub>2</sub> + 2KMnO<sub>4</sub> + 2H<sub>2</sub>O → K<sub>2</sub>SO<sub>4</sub> + 2MnSO<sub>4</sub> + 2H<sub>2</sub>SO<sub>4</sub>


(b) XeF₄ has a square planar shape.  The central Xenon atom is surrounded by four fluorine atoms and two lone pairs of electrons.  The lone pairs occupy the axial positions, resulting in a square planar geometry.  [Diagram showing square planar structure with Xe in the center and four F atoms at the corners, and lone pairs indicated above and below the plane is expected here.  A simple drawing suffices].


(c)  [Choose any two from the following examples, if the question did not provide specific reactions to complete.  NCERT examples should be chosen if possible.  If specific reactions were given in the original question, complete those instead.]

* **Example 1:**  Reaction of chlorine with cold dilute NaOH: Cl<sub>2</sub> + 2NaOH → NaCl + NaClO + H<sub>2</sub>O (Disproportionation reaction)
* **Example 2:**  Reaction of PCl<sub>5</sub> with water: PCl<sub>5</sub> + 4H<sub>2</sub>O → H<sub>3</sub>PO<sub>4</sub> + 5HCl
* **Example 3:**  Reaction of concentrated sulphuric acid with sugar:  C<sub>12</sub>H<sub>22</sub>O<sub>11</sub> + H<sub>2</sub>SO<sub>4</sub> → 12C + 11H<sub>2</sub>O  (Dehydration reaction)


[Note:  If the original question provided specific reactions to complete, those should be answered instead of these examples.  The choice of two reactions depends on the original question's context.]`,
                    marks: '5',
                    type: 'short'
                }
            ,
                {
                    id: 'q42',
                    
                    number: '29',
                    text: `(a) H₂S acts only as a reducing agent while SO₂ acts as an oxidizing as well as a reducing agent. Why?
(b) Describe the manufacture of ammonia by Haber’s process with favourable conditions.`,
                    answer: `(a) H₂S acts only as a reducing agent because sulphur is in its lowest oxidation state (-2) and can only increase its oxidation state by losing electrons.  SO₂, on the other hand, contains sulphur in an intermediate oxidation state (+4).  It can therefore either gain electrons (reduction) to form lower oxidation states (e.g., +2 in H₂S) or lose electrons (oxidation) to form higher oxidation states (e.g., +6 in SO₄²⁻).

(b) Haber's process involves the direct combination of nitrogen and hydrogen gases to form ammonia: N₂(g) + 3H₂(g) ⇌ 2NH₃(g).  The process is carried out at high pressure (200 atm) to shift the equilibrium towards the product side (as per Le Chatelier's principle, since the number of moles decreases).  A moderate temperature (773K) is used; a higher temperature would favour the reverse reaction (endothermic), while a lower temperature would slow down the reaction rate.  A catalyst (finely divided iron with molybdenum or potassium oxide as promoters) is employed to increase the rate of reaction without affecting the equilibrium.  The unreacted gases are recycled to maximize ammonia yield.  The ammonia formed is liquefied and removed, further shifting the equilibrium to the right.`,
                    marks: '5',
                    type: 'short'
                }
            ,
                {
                    id: 'q43',
                    
                    number: '30',
                    text: `Answer the following questions:
(a) Specify the oxidation numbers of the metals in the following coordination entities:
(i) [Co(H₂O)(CN)(en)₂]²⁺
(ii) [CoBr₂(en)₂]⁺
(iii) [PtCl₄]²⁻
(iv) K₃[Fe(CN)₆]
(b) What are carbohydrates? Give the general formula of carbohydrates. Why are polysaccharides called non-sugars?`,
                    answer: `(a) (i)  In [Co(H₂O)(CN)(en)₂]²⁺, let the oxidation number of Co be x.  The oxidation number of H₂O is 0, CN is -1, and en (ethylenediamine) is 0. Therefore, x + 0 + (-1) + 0 = +2,  so x = +3.  The oxidation number of Co is +3.

(ii) In [CoBr₂(en)₂]⁺, let the oxidation number of Co be x. The oxidation number of Br is -1 and en is 0. Therefore, x + 2(-1) + 0 = +1, so x = +3. The oxidation number of Co is +3.

(iii) In [PtCl₄]²⁻, let the oxidation number of Pt be x. The oxidation number of Cl is -1. Therefore, x + 4(-1) = -2, so x = +2. The oxidation number of Pt is +2.

(iv) In K₃[Fe(CN)₆], let the oxidation number of Fe be x. The oxidation number of K is +1 and CN is -1. Therefore, 3(+1) + x + 6(-1) = 0, so x = +3. The oxidation number of Fe is +3.


(b) Carbohydrates are polyhydroxy aldehydes or ketones, or compounds which produce these on hydrolysis.  Their general formula is C<sub>x</sub>(H₂O)<sub>y</sub>, where x and y are integers. Polysaccharides are called non-sugars because they are large polymers of monosaccharides and do not have a sweet taste unlike monosaccharides and disaccharides.  They are also insoluble in water and do not readily crystallize.  Examples include starch and cellulose.`,
                    marks: '5',
                    type: 'short'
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
          <h1>Chemistry PYQ Solutions - 2019</h1>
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

export default ExamSolutions1912Chem;
