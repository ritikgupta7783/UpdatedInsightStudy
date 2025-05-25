import React from 'react'

const Chemicalreactions = () => {
    return (
        <>
            <h1>
                <title>Class 10 Science - Chapter 1: Chemical Reactions and Equations</title>
                <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" />
            </h1>

            <div className="cont">
                <h1>Class 10 Science - Chapter 1: Chemical Reactions and Equations</h1>

                {/* Section 1: Basics of Chemical Reactions */}
                <section>
                    <h2>1. Basics of Chemical Reactions</h2>

                    <div className='question'>1. Why should a magnesium ribbon be cleaned before burning in air?</div>
                    <div className='answer'>
                        Magnesium ribbon reacts with atmospheric oxygen to form a protective layer of magnesium oxide (MgO). Cleaning removes this layer to ensure proper combustion.
                        <div className='equation'>2Mg(s) + O<sub>2</sub>(g) → 2MgO(s)</div>
                    </div>

                    <div className='question'>2. Write the balanced equations for:</div>
                    <div className='answer'>
                        <div className='sub-question'>(i) Hydrogen + Chlorine → Hydrogen chloride</div>
                        <div className='equation'>H<sub>2</sub>(g) + Cl<sub>2</sub>(g) → 2HCl(g)</div>

                        <div className='sub-question'>(ii) Barium chloride + Aluminium sulphate → Barium sulphate + Aluminium chloride</div>
                        <div className='equation'>3BaCl<sub>2</sub>(aq) + Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub>(aq) → 3BaSO<sub>4</sub>(s) + 2AlCl<sub>3</sub>(aq)</div>

                        <div className='sub-question'>(iii) Sodium + Water → Sodium hydroxide + Hydrogen</div>
                        <div className='equation'>2Na(s) + 2H<sub>2</sub>O(l) → 2NaOH(aq) + H<sub>2</sub>(g)</div>
                    </div>

                    <div className='question'>3. Write balanced chemical equations with state symbols for:</div>
                    <div className='answer'>
                        <div className='sub-question'>(i) Barium chloride + Sodium sulphate → Barium sulphate + Sodium chloride</div>
                        <div className='equation'>BaCl<sub>2</sub>(aq) + Na<sub>2</sub>SO<sub>4</sub>(aq) → BaSO<sub>4</sub>(s) + 2NaCl(aq)</div>
                        <div className='explanation'>
                            <strong>Type:</strong> Double displacement reaction<br />
                            <strong>Observation:</strong> White precipitate of BaSO<sub>4</sub> forms
                        </div>

                        <div className='sub-question'>(ii) Sodium hydroxide + Hydrochloric acid → Sodium chloride + Water</div>
                        <div className='equation'>NaOH(aq) + HCl(aq) → NaCl(aq) + H<sub>2</sub>O(l)</div>
                        <div className='explanation'>
                            <strong>Type:</strong> Neutralization reaction<br />
                            <strong>Observation:</strong> Solution becomes neutral
                        </div>
                    </div>
                </section>

                {/* Section 2: Whitewashing and Water Electrolysis */}
                <section>
                    <h2>2. Whitewashing and Water Electrolysis</h2>

                    <div className='question'>1. A solution of substance 'X' is used for whitewashing.</div>
                    <div className='answer'>
                        <div className='sub-question'>(i) Substance X and its formula:</div>
                        <div>Calcium oxide (Quick lime) - CaO</div>

                        <div className='sub-question'>(ii) Reaction with water:</div>
                        <div className='equation'>CaO(s) + H<sub>2</sub>O(l) → Ca(OH)<sub>2</sub>(aq) + Heat</div>
                        <div className='explanation'>
                            <strong>Product:</strong> Calcium hydroxide (Slaked lime)<br />
                            <strong>Observation:</strong> Hissing sound and heat release
                        </div>
                    </div>

                    <div className='question'>2. Why is the amount of gas collected in one test tube double the other in water electrolysis?</div>
                    <div className='answer'>
                        <div className='equation'>2H<sub>2</sub>O(l) → 2H<sub>2</sub>(g) + O<sub>2</sub>(g)</div>
                        <div className='explanation'>
                            <strong>Reason:</strong> Water molecule ratio (2H:1O)<br />
                            <strong>Gas Tests:</strong>
                            <ul>
                                <li>Hydrogen: Burns with pop sound</li>
                                <li>Oxygen: Relights glowing splinter</li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Section 3: Reaction Analysis */}
                <section>
                    <h2>3. Reaction Analysis</h2>

                    <div className='question'>1. Why does the colour of copper sulphate solution change when an iron nail is dipped in it?</div>
                    <div className='answer'>
                        <div className='equation'>Fe(s) + CuSO<sub>4</sub>(aq) → FeSO<sub>4</sub>(aq) + Cu(s)</div>
                        <div className='explanation'>
                            <strong>Color Change:</strong> Blue → Pale green<br />
                            <strong>Type:</strong> Displacement reaction<br />
                            <strong>Observation:</strong> Iron nail gets copper coating
                        </div>
                    </div>

                    <div className='question'>2. Give an example of a double displacement reaction.</div>
                    <div className='answer'>
                        <div className='equation'>AgNO<sub>3</sub>(aq) + NaCl(aq) → AgCl(s) + NaNO<sub>3</sub>(aq)</div>
                        <div className='explanation'>
                            <strong>Observation:</strong> White precipitate forms
                        </div>
                    </div>

                    <div className='question'>3. Identify oxidation and reduction in:</div>
                    <div className='answer'>
                        <div className='sub-question'>(i) 4Na(s) + O<sub>2</sub>(g) → 2Na<sub>2</sub>O(s)</div>
                        <div className='explanation'>
                            <strong>Oxidized:</strong> Na (gains oxygen)<br />
                            <strong>Reduced:</strong> O<sub>2</sub> (loses oxygen)
                        </div>

                        <div className='sub-question'>(ii) CuO(s) + H<sub>2</sub>(g) → Cu(s) + H<sub>2</sub>O(l)</div>
                        <div className='explanation'>
                            <strong>Oxidized:</strong> H<sub>2</sub> (gains oxygen)<br />
                            <strong>Reduced:</strong> CuO (loses oxygen)
                        </div>
                    </div>
                </section>

                {/* Section 4: NCERT Textbook Exercises */}
                <section>
                    <h2>4. NCERT Textbook Exercises</h2>

                    <div className='question'>1. Which statements about the reaction 2PbO(s) + C(s) → 2Pb(s) + CO<sub>2</sub>(g) are incorrect?</div>
                    <div className='answer'>
                        <div className='sub-question'>(a) Lead is getting reduced.</div>
                        <div className='sub-answer'>Incorrect: PbO is getting reduced (loses oxygen), not Pb</div>

                        <div className='sub-question'>(b) Carbon dioxide is getting oxidised.</div>
                        <div className='sub-answer'>Incorrect: CO<sub>2</sub> is the product, not getting oxidized</div>

                        <div className='sub-question'>(c) Carbon is getting oxidised.</div>
                        <div className='sub-answer'>Correct: Carbon is oxidized (gains oxygen)</div>

                        <div className='sub-question'>(d) Lead oxide is getting reduced.</div>
                        <div className='sub-answer'>Correct: PbO is reduced</div>

                        <div className='sub-question'>Options:</div>
                        <div className='options'>
                            (i) (a) and (b)<br />
                            (ii) (a) and (c)<br />
                            (iii) (a), (b) and (c)<br />
                            (iv) all
                        </div>

                        <div className='final-answer'>
                            <strong>Correct Answer:</strong> (i) (a) and (b)
                        </div>
                    </div>

                    {/* Question 2 */}
                    <div className='question'>2. Fe<sub>2</sub>O<sub>3</sub> + 2Al → Al<sub>2</sub>O<sub>3</sub> + 2Fe is an example of:</div>
                    <div className='answer'>
                        <div className='options'>
                            (a) combination<br />
                            (b) double displacement<br />
                            (c) decomposition<br />
                            (d) displacement
                        </div>

                        <div className='sub-question'>Analysis:</div>
                        <div className='sub-answer'>
                            This is a <strong>displacement reaction</strong> where aluminum (Al) displaces iron (Fe) from iron oxide (Fe<sub>2</sub>O<sub>3</sub>)
                        </div>

                        <div className='sub-question'>Additional Information:</div>
                        <div className='sub-answer'>
                            This specific reaction is known as the <strong>Thermite reaction</strong>, which is highly exothermic and produces molten iron.
                        </div>

                        <div className='final-answer'>
                            <strong>Correct Answer:</strong> (d) displacement reaction
                        </div>
                    </div>

                    {/* Question 3 */}
                    <div className='question'>3. What happens when dilute HCl is added to iron fillings?</div>
                    <div className='answer'>
                        <div className='options'>
                            (a) H<sub>2</sub> gas and iron chloride<br />
                            (b) Cl<sub>2</sub> gas and iron hydroxide<br />
                            (c) No reaction<br />
                            (d) Iron salt and water
                        </div>

                        <div className='sub-question'>Chemical Reaction:</div>
                        <div className='equation'>Fe(s) + 2HCl(aq) → FeCl<sub>2</sub>(aq) + H<sub>2</sub>(g)</div>

                        <div className='sub-question'>Explanation:</div>
                        <div className='sub-answer'>
                            <ul>
                                <li>Iron reacts with hydrochloric acid to form <strong>iron(II) chloride</strong></li>
                                <li><strong>Hydrogen gas</strong> is evolved during the reaction</li>
                                <li>This is a typical <strong>single displacement reaction</strong> of a metal with an acid</li>
                            </ul>
                        </div>

                        <div className='sub-question'>Observations:</div>
                        <div className='sub-answer'>
                            - Bubbles of gas (H<sub>2</sub>) will be observed<br />
                            - The iron filings will gradually dissolve<br />
                            - The solution may turn pale green (color of Fe<sup>2+</sup> ions)
                        </div>

                        <div className='final-answer'>
                            <strong>Correct Answer:</strong> (a) Hydrogen gas and iron chloride are produced
                        </div>
                    </div>

                    <div className='question'>4. What is a balanced chemical equation? Why should chemical equations be balanced?</div>
                    <div className='answer'>
                        <div className='explanation'>
                            <ul>
                                <li><strong>Balanced equation:</strong> Has equal number of atoms of each element on both sides</li>
                                <li><strong>Reason:</strong> To obey the Law of Conservation of Mass (mass cannot be created or destroyed)</li>
                            </ul>
                        </div>
                    </div>


                    <div className='question'>5. Translate and balance:    </div>
                    <div className='equation'> <br/>(a) H<sub>2</sub> + N<sub>2</sub> → NH<sub>3</sub></div>
                    <div className='equation'>  <br/>(b) H<sub>2</sub>S + O<sub>2</sub> → H<sub>2</sub>O + SO<sub>2</sub></div>
                    <div className='equation'> <br/>(c) BaCl<sub>2</sub> + Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> → AlCl<sub>3</sub> + BaSO<sub>4</sub></div>
                    <div className='equation'> <br/> <br/>(d) K + H<sub>2</sub>O → KOH + H<sub>2</sub></div>
                
                    <div className='answer'>
                        <div className='sub-question'>Balanced Equations:</div>
                        <div className='equation'>(a) 3H<sub>2(g)</sub> + N<sub>2(g)</sub> → 2NH<sub>3(g)</sub></div>
                        <div className='equation'>(b) 2H<sub>2</sub>S<sub>(g)</sub> + 3O<sub>2(g)</sub> → 2H<sub>2</sub>O<sub>(l)</sub> + 2SO<sub>2(g)</sub></div>
                        <div className='equation'>(c) 3BaCl<sub>2(aq)</sub> + Al<sub>2</sub>(SO<sub>4</sub>)<sub>3(aq)</sub> → 2AlCl<sub>3(aq)</sub> + 3BaSO<sub>4(s)</sub></div>
                        <div className='equation'>(d) 2K<sub>(s)</sub> + 2H<sub>2</sub>O<sub>(l)</sub> → 2KOH<sub>(aq)</sub> + H<sub>2(g)</sub></div>
                    </div>







                    
<div className='question'>6. Balance:</div>
<div className='equation'>  <br/>(a) HNO<sub>3</sub> + Ca(OH)<sub>2</sub> → Ca(NO<sub>3</sub>)<sub>2</sub> + H<sub>2</sub>O</div>
<div className='equation'><br/>(b) NaOH + H<sub>2</sub>SO<sub>4</sub> → Na<sub>2</sub>SO<sub>4</sub> + H<sub>2</sub>O</div>
<div className='equation'>   <br/>(c) NaCl + AgNO<sub>3</sub> → AgCl + NaNO<sub>3</sub></div>
<div className='equation'>  <br/>(d) BaCl<sub>2</sub> + H<sub>2</sub>SO<sub>4</sub> → BaSO<sub>4</sub> + HCl</div>

<div className='answer'>
    <div className='sub-question'>Balanced Equations:</div>
    <div className='equation'>(a) 2HNO<sub>3(aq)</sub> + Ca(OH)<sub>2(aq)</sub> → Ca(NO<sub>3</sub>)<sub>2(aq)</sub> + 2H<sub>2</sub>O<sub>(l)</sub></div>
    <div className='equation'>(b) 2NaOH<sub>(aq)</sub> + H<sub>2</sub>SO<sub>4(aq)</sub> → Na<sub>2</sub>SO<sub>4(aq)</sub> + 2H<sub>2</sub>O<sub>(l)</sub></div>
    <div className='equation'>(c) NaCl<sub>(aq)</sub> + AgNO<sub>3(aq)</sub> → AgCl<sub>(s)</sub> + NaNO<sub>3(aq)</sub> (already balanced)</div>
    <div className='equation'>(d) BaCl<sub>2(aq)</sub> + H<sub>2</sub>SO<sub>4(aq)</sub> → BaSO<sub>4(s)</sub> + 2HCl<sub>(aq)</sub></div>
</div>

<div className='question'>7. Write balanced equations for:</div>
<div className='equation'>  <br/>(a) Ca(OH)<sub>2</sub> + CO<sub>2</sub> → CaCO<sub>3</sub> + H<sub>2</sub>O</div>
<div className='equation'> <br/>(b) Zn + AgNO<sub>3</sub> → Zn(NO<sub>3</sub>)<sub>2</sub> + Ag</div>
<div className='equation'>  <br/>(c) Al + CuCl<sub>2</sub> → AlCl<sub>3</sub> + Cu</div>
<div className='equation'>  <br/>(d) BaCl<sub>2</sub> + K<sub>2</sub>SO<sub>4</sub> → BaSO<sub>4</sub> + KCl</div>
 
<div className='answer'>
    <div className='sub-question'>Balanced Equations:</div>
    <div className='equation'>(a) Ca(OH)<sub>2(aq)</sub> + CO<sub>2(g)</sub> → CaCO<sub>3(s)</sub> + H<sub>2</sub>O<sub>(l)</sub></div>
    <div className='equation'>(b) Zn<sub>(s)</sub> + 2AgNO<sub>3(aq)</sub> → Zn(NO<sub>3</sub>)<sub>2(aq)</sub> + 2Ag<sub>(s)</sub></div>
    <div className='equation'>(c) 2Al<sub>(s)</sub> + 3CuCl<sub>2(aq)</sub> → 2AlCl<sub>3(aq)</sub> + 3Cu<sub>(s)</sub></div>
    <div className='equation'>(d) BaCl<sub>2(aq)</sub> + K<sub>2</sub>SO<sub>4(aq)</sub> → BaSO<sub>4(s)</sub> + 2KCl<sub>(aq)</sub></div>
</div>

<div className='question'>8. Write balanced equations and identify reaction types:
    <br/>(a) KBr + BaI<sub>2</sub> → KI + BaBr<sub>2</sub>
    <br/>(b) ZnCO<sub>3</sub> → ZnO + CO<sub>2</sub>
    <br/>(c) H<sub>2</sub> + Cl<sub>2</sub> → HCl
    <br/>(d) Mg + HCl → MgCl<sub>2</sub> + H<sub>2</sub></div>
<div className='answer'>
    <div className='sub-question'>Balanced Equations and Reaction Types:</div>
    <div className='equation'>(a) 2KBr<sub>(aq)</sub> + BaI<sub>2(aq)</sub> → 2KI<sub>(aq)</sub> + BaBr<sub>2(s)</sub> (Double displacement)</div>
    <div className='equation'>(b) ZnCO<sub>3(s)</sub> → ZnO<sub>(s)</sub> + CO<sub>2(g)</sub> (Decomposition)</div>
    <div className='equation'>(c) H<sub>2(g)</sub> + Cl<sub>2(g)</sub> → 2HCl<sub>(g)</sub> (Combination)</div>
    <div className='equation'>(d) Mg<sub>(s)</sub> + 2HCl<sub>(aq)</sub> → MgCl<sub>2(aq)</sub> + H<sub>2(g)</sub> (Displacement)</div>
</div>

<div className='question'>9. What does one mean by exothermic and endothermic reactions? Give examples.</div>
<div className='answer'>
    <div className='sub-question'>Exothermic Reactions:</div>
    <div className='sub-answer'>Reactions that release heat energy</div>
    <div className='equation'>CH<sub>4(g)</sub> + 2O<sub>2(g)</sub> → CO<sub>2(g)</sub> + 2H<sub>2</sub>O<sub>(l)</sub> + Heat (Combustion)</div>
    
    <div className='sub-question'>Endothermic Reactions:</div>
    <div className='sub-answer'>Reactions that absorb heat energy</div>
    <div className='equation'>2NH<sub>4</sub>Cl<sub>(s)</sub> + Ba(OH)<sub>2</sub>·8H<sub>2</sub>O<sub>(s)</sub> → BaCl<sub>2(aq)</sub> + 2NH<sub>3(aq)</sub> + 10H<sub>2</sub>O<sub>(l)</sub> (Absorbs heat)</div>
</div>

<div className='question'>10. Why is respiration considered an exothermic reaction?</div>
<div className='answer'>
    <div className='sub-question'>Chemical Reaction:</div>
    <div className='equation'>C<sub>6</sub>H<sub>12</sub>O<sub>6(aq)</sub> + 6O<sub>2(g)</sub> → 6CO<sub>2(g)</sub> + 6H<sub>2</sub>O<sub>(l)</sub> + Energy (ATP)</div>
    
    <div className='sub-question'>Explanation:</div>
    <div className='sub-answer'>
        Respiration breaks down glucose to release energy used by cells. This energy release makes it exothermic.
    </div>
</div>

<div className='question'>11. Why are decomposition reactions called opposite of combination reactions?</div>
<div className='answer'>
    <div className='sub-question'>Comparison:</div>
    <div className='sub-answer'>
        <ul>
            <li><strong>Combination:</strong> A + B → AB</li>
            <li><strong>Decomposition:</strong> AB → A + B</li>
        </ul>
    </div>
    
    <div className='sub-question'>Example:</div>
    <div className='equation'>2H<sub>2</sub>O<sub>(l)</sub> → 2H<sub>2(g)</sub> + O<sub>2(g)</sub> (Electrolysis of water)</div>
</div>

<div className='question'>12. Decomposition reactions with different energy sources:</div>
<div className='answer'>
    <div className='sub-question'>Types of Decomposition:</div>
    <div className='sub-answer'>
        <ul>
            <li><strong>Heat:</strong> CaCO<sub>3(s)</sub> → CaO<sub>(s)</sub> + CO<sub>2(g)</sub> (Thermal decomposition)</li>
            <li><strong>Light:</strong> 2AgBr<sub>(s)</sub> → 2Ag<sub>(s)</sub> + Br<sub>2(g)</sub> (Photographic film)</li>
            <li><strong>Electricity:</strong> 2H<sub>2</sub>O<sub>(l)</sub> → 2H<sub>2(g)</sub> + O<sub>2(g)</sub> (Electrolysis)</li>
        </ul>
    </div>
</div>

<div className='question'>13. Difference between displacement and double displacement reactions.</div>
<div className='answer'>
    <div className='sub-question'>Displacement Reaction:</div>
    <div className='sub-answer'>More reactive element replaces less reactive one</div>
    <div className='equation'>Zn<sub>(s)</sub> + CuSO<sub>4(aq)</sub> → ZnSO<sub>4(aq)</sub> + Cu<sub>(s)</sub></div>
    
    <div className='sub-question'>Double Displacement Reaction:</div>
    <div className='sub-answer'>Ions exchange between two compounds</div>
    <div className='equation'>Na<sub>2</sub>SO<sub>4(aq)</sub> + BaCl<sub>2(aq)</sub> → BaSO<sub>4(s)</sub> + 2NaCl<sub>(aq)</sub></div>
</div>

<div className='question'>14. Silver recovery reaction:</div>
<div className='answer'>
    <div className='sub-question'>Chemical Reaction:</div>
    <div className='equation'>2AgNO<sub>3(aq)</sub> + Cu<sub>(s)</sub> → Cu(NO<sub>3</sub>)<sub>2(aq)</sub> + 2Ag<sub>(s)</sub></div>
    
    <div className='sub-question'>Explanation:</div>
    <div className='sub-answer'>Copper being more reactive displaces silver from its solution.</div>
</div>

<div className='question'>15. Precipitation reaction with example:</div>
<div className='answer'>
    <div className='sub-question'>Definition:</div>
    <div className='sub-answer'>Reaction forming insoluble solid (precipitate)</div>
    
    <div className='sub-question'>Example:</div>
    <div className='equation'>Pb(NO<sub>3</sub>)<sub>2(aq)</sub> + 2KI<sub>(aq)</sub> → PbI<sub>2(s)</sub> + 2KNO<sub>3(aq)</sub></div>
    
    <div className='sub-question'>Observation:</div>
    <div className='sub-answer'>Yellow precipitate of lead iodide forms.</div>
</div>

<div className='question'>16. Explain with examples:
    <br/>(a) Oxidation (b) Reduction</div>
<div className='answer'>
    <div className='sub-question'>Oxidation:</div>
    <div className='sub-answer'>Gain of oxygen</div>
    <div className='equation'>(1) 2Mg<sub>(s)</sub> + O<sub>2(g)</sub> → 2MgO<sub>(s)</sub> (Mg oxidized)</div>
    <div className='equation'>(2) Cu<sub>(s)</sub> + O<sub>2(g)</sub> → 2CuO<sub>(s)</sub></div>
    
    <div className='sub-question'>Reduction:</div>
    <div className='sub-answer'>Loss of oxygen</div>
    <div className='equation'>(1) CuO<sub>(s)</sub> + H<sub>2(g)</sub> → Cu<sub>(s)</sub> + H<sub>2</sub>O<sub>(l)</sub> (CuO reduced)</div>
    <div className='equation'>(2) Fe<sub>2</sub>O<sub>3(s)</sub> + 3CO<sub>(g)</sub> → 2Fe<sub>(s)</sub> + 3CO<sub>2(g)</sub></div>
</div>

<div className='question'>17. Identify element 'X' that turns black on heating:</div>
<div className='answer'>
    <div className='sub-question'>Element X:</div>
    <div className='sub-answer'>Copper (Cu)</div>
    
    <div className='sub-question'>Black Compound:</div>
    <div className='sub-answer'>Copper oxide (CuO)</div>
    
    <div className='sub-question'>Chemical Reaction:</div>
    <div className='equation'>2Cu<sub>(s)</sub> + O<sub>2(g)</sub> → 2CuO<sub>(s)</sub></div>
</div>

<div className='question'>18. Why paint iron articles?</div>
<div className='answer'>
    <div className='sub-question'>Explanation:</div>
    <div className='sub-answer'>
        Paint forms protective layer preventing contact with:
        <ul>
            <li>Oxygen</li>
            <li>Moisture</li>
        </ul>
    </div>
    
    <div className='sub-question'>Chemical Reaction Prevented:</div>
    <div className='equation'>4Fe + 3O<sub>2</sub> + xH<sub>2</sub>O → 2Fe<sub>2</sub>O<sub>3</sub>.xH<sub>2</sub>O</div>
</div>

<div className='question'>19. Why flush food items with nitrogen?</div>
<div className='answer'>
    <div className='sub-question'>Explanation:</div>
    <div className='sub-answer'>
        Nitrogen is inert and prevents:
        <ul>
            <li>Oxidation of fats/oils (rancidity)</li>
            <li>Growth of microorganisms</li>
        </ul>
    </div>
</div>

<div className='question'>20. Explain with examples:
    <br/>(a) Corrosion (b) Rancidity</div>
<div className='answer'>
    <div className='sub-question'>Corrosion:</div>
    <div className='sub-answer'>Metal deterioration by oxidation (e.g., rusting of iron)</div>
    <div className='equation'>4Fe + 3O<sub>2</sub> + 2xH<sub>2</sub>O → 2Fe<sub>2</sub>O<sub>3</sub>.xH<sub>2</sub>O</div>
    
    <div className='sub-question'>Rancidity:</div>
    <div className='sub-answer'>Oxidation of fats/oils causing bad smell/taste</div>
    <div className='sub-answer'>Example: Potato chips becoming stale when exposed to air</div>
</div>













                </section>

                {/* Section 5: Reaction Types */}
                <section>
                    <h2>Note for Types of Chemical Reactions</h2>

                    <div className='reaction-type'>
                        <h3>1. Combination Reactions</h3>
                        <div className='definition'>Two or more substances combine to form a single product</div>
                        <div className='general-equation'>General Equation: A + B → AB</div>
                        <div className='examples'>
                            <strong>Examples:</strong>
                            <div className='example'>
                                <div>Burning of magnesium:</div>
                                <div className='equation'>2Mg(s) + O<sub>2</sub>(g) → 2MgO(s)</div>
                            </div>
                            <div className='example'>
                                <div>Formation of water:</div>
                                <div className='equation'>2H<sub>2</sub>(g) + O<sub>2</sub>(g) → 2H<sub>2</sub>O(l)</div>
                            </div>
                        </div>
                    </div>

                    <div className='reaction-type'>
                        <h3>2. Decomposition Reactions</h3>
                        <div className='definition'>A single compound breaks down into simpler substances</div>
                        <div className='general-equation'>General Equation: AB → A + B</div>
                        <div className='examples'>
                            <strong>Examples:</strong>
                            <div className='example'>
                                <div>Thermal decomposition:</div>
                                <div className='equation'>CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g)</div>
                            </div>
                            <div className='example'>
                                <div>Electrolysis of water:</div>
                                <div className='equation'>2H<sub>2</sub>O(l) → 2H<sub>2</sub>(g) + O<sub>2</sub>(g)</div>
                            </div>
                        </div>
                    </div>
                    <div className='reaction-type'>
                        <h3>3. Displacement Reactions</h3>
                        <div className='definition'>A more reactive element displaces a less reactive element from its compound</div>
                        <div className='general-equation'>General Equation: A + BC → AC + B</div>
                        <div className='examples'>
                            <strong>Examples:</strong>
                            <div className='example'>
                                <div>Iron displacing copper:</div>
                                <div className='equation'>Fe(s) + CuSO<sub>4</sub>(aq) → FeSO<sub>4</sub>(aq) + Cu(s)</div>
                            </div>
                        </div>
                    </div>

                    <div className='reaction-type'>
                        <h3>4. Double Displacement Reactions</h3>
                        <div className='definition'>Ions exchange between two compounds to form new compounds</div>
                        <div className='general-equation'>General Equation: AB + CD → AD + CB</div>
                        <div className='examples'>
                            <strong>Examples:</strong>
                            <div className='example'>
                                <div>Precipitation reaction:</div>
                                <div className='equation'>AgNO<sub>3</sub>(aq) + NaCl(aq) → AgCl(s) + NaNO<sub>3</sub>(aq)</div>
                            </div>
                        </div>
                    </div>

                    <div className='reaction-type'>
                        <h3>5. Redox Reactions</h3>
                        <div className='definition'>Reactions involving both oxidation and reduction</div>
                        <div className='examples'>
                            <strong>Examples:</strong>
                            <div className='example'>
                                <div>Corrosion of iron:</div>
                                <div className='equation'>4Fe(s) + 3O<sub>2</sub>(g) + xH<sub>2</sub>O(l) → 2Fe<sub>2</sub>O<sub>3</sub>.xH<sub>2</sub>O(s)</div>
                            </div>
                        </div>
                    </div>
                </section>

                <style jsx>{`
          :root {
            --primary: #4361ee;
            --secondary: #3f37c9;
            --accent: #4895ef;
            --danger: #3f37c9;
            --success: #4cc9f0;
            --dark: #1a1a2e;
            --light: #f8f9fa;
            --gray: #6c757d;
          }
        
          .cont {
            font-family: 'Poppins', sans-serif;
            line-height: 1.7;
            color: var(--dark);
            background-color: #f5f7fa;
            padding: 2rem;
            max-width: 1200px;
            margin: 0 auto;
          }

          .cont h1 {
            color: var(--primary);
            text-align: center;
            font-weight: 700;
            font-size: 2.5rem;
            margin-bottom: 2rem;
            position: relative;
            padding-bottom: 1rem;
          }

          .cont h1::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 150px;
            height: 4px;
            background: linear-gradient(90deg, var(--primary), var(--accent));
            border-radius: 2px;
          }

          .cont h2 {
            color: var(--secondary);
            font-weight: 600;
            font-size: 1.8rem;
            margin: 3rem 0 1.5rem;
            padding-left: 1rem;
            border-left: 5px solid var(--accent);
          }

          .cont h3 {
            color: var(--secondary);
            font-weight: 600;
            font-size: 1.5rem;
            margin: 2rem 0 1rem;
          }

          .question {
            font-weight: 600;
            color: var(--danger);
            margin-top: 1.8rem;
            font-size: 1.1rem;
            background-color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.05);
            display: flex;
            align-items: center;
          }

          .question::before {
            content: 'Q';
            display: inline-block;
            background-color: var(--danger);
            color: white;
            width: 24px;
            height: 24px;
            border-radius: 50%;
            text-align: center;
            line-height: 24px;
            margin-right: 12px;
            font-size: 0.8rem;
            flex-shrink: 0;
          }

          .answer {
            background-color: white;
            padding: 1.5rem;
            border-radius: 8px;
            margin: 0.5rem 0 2rem;
            box-shadow: 0 2px 10px rgba(0,0,0,0.05);
            border-left: 4px solid var(--success);
          }

          .sub-question {
            font-weight: 500;
            margin: 1rem 0 0.5rem;
            color: var(--primary);
          }

          .equation {
            font-family: 'Courier New', monospace;
            background-color: #f8f9fa;
            padding: 0.5rem 1rem;
            border-radius: 4px;
            margin: 0.5rem 0;
            display: inline-block;
            border-left: 3px solid var(--accent);
          }

          .explanation {
            margin-top: 1rem;
            padding: 0.8rem;
            background-color: #f0f8ff;
            border-radius: 6px;
            border-left: 3px solid var(--primary);
          }

          .reaction-type {
            background-color: white;
            padding: 1.5rem;
            border-radius: 8px;
            margin: 1.5rem 0;
            box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          }

          .definition {
            font-style: italic;
            margin: 0.5rem 0;
          }

          .sub-answer {
    margin-left: 2rem;
    padding: 0.5rem 0;
    color: var(--dark);
    border-left: 2px solid var(--accent);
    padding-left: 1rem;
    margin-bottom: 0.5rem;
  }
  
  .options {
    margin: 1rem 0;
    padding: 1rem;
    background-color: #f8f9fa;
    border-radius: 6px;
  }
  
  .final-answer {
    font-weight: 600;
    color: var(--success);
    margin-top: 1rem;
    padding: 0.8rem;
    background-color: #e8f5e9;
    border-radius: 6px;
  }

          .general-equation {
            font-family: 'Courier New', monospace;
            font-weight: bold;
            margin: 0.5rem 0 1rem;
          }

          .examples {
            margin-top: 1rem;
          }

          .example {
            margin: 1rem 0;
          }

          @media (max-width: 768px) {
            .cont {
              padding: 1rem;
            }
            
            .cont h1 {
              font-size: 2rem;
            }
            
            .cont h2 {
              font-size: 1.5rem;
            }
            
            .cont h3 {
              font-size: 1.3rem;
            }
            
            .question, .answer {
              padding: 1rem;
            }
          }
        `}</style>
            </div>
        </>
    );
};

export default Chemicalreactions;