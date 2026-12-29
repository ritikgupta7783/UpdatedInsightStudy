import React from 'react';

const MetalsAndNonMetals = () => {
  return (
    <div className="cont">
      <h1>Science Class 10 - Chapter 3: Metals and Non-Metals</h1>
      <p className="subtitle">Complete NCERT Question-Answers with Explanations</p>

      {/* Section 1: Physical Properties of Metals */}
      <section>
        <h2>1. Physical Properties of Metals</h2>
        
        <div className="question">
          1. Give an example of a metal which:
          <div className="sub-question">(i) is liquid at room temperature</div>
          <div className="sub-question">(ii) can be easily cut with a knife</div>
          <div className="sub-question">(iii) is the best conductor of heat</div>
          <div className="sub-question">(iv) is a poor conductor of heat</div>
        </div>
        <div className="answer">
          <div className="sub-answer">
            <strong>(i)</strong> Mercury (Hg) - only liquid metal at room temperature
          </div>
          <div className="sub-answer">
            <strong>(ii)</strong> Sodium (Na) and Potassium (K) - soft alkali metals
          </div>
          <div className="sub-answer">
            <strong>(iii)</strong> Silver (Ag) - best conductor of heat and electricity
          </div>
          <div className="sub-answer">
            <strong>(iv)</strong> Lead (Pb) and Mercury (Hg) - relatively poor conductors
          </div>
        </div>

        <div className="question">
          2. Explain the meanings of malleable and ductile.
        </div>
        <div className="answer">
          <p><strong>Malleable:</strong> Can be hammered into thin sheets (e.g., Aluminium foils)</p>
          <p><strong>Ductile:</strong> Can be drawn into thin wires (e.g., Copper wires)</p>
          <p>These properties are due to the <strong>metallic bonding</strong> where electrons are free to move.</p>
        </div>
      </section>

      {/* Section 2: Chemical Properties of Metals */}
      <section>
        <h2>2. Chemical Properties of Metals</h2>
        
        <div className="question">
          1. Why is sodium kept immersed in kerosene oil?
        </div>
        <div className="answer">
          <p>Because sodium:</p>
          <ul>
            <li>Highly reactive with <strong>air</strong> (forms Na₂O)</li>
            <li>Violently reacts with <strong>water</strong></li>
          </ul>
          <p>Kerosene prevents contact with air/water. Stored similarly: Potassium (K), Lithium (Li)</p>
        </div>

        <div className="question">
          2. Write equations for reactions of:
          <div className="sub-question">(i) Iron with steam</div>
          <div className="sub-question">(ii) Calcium and potassium with water</div>
        </div>
        <div className="answer">
          <div className="sub-answer">
            <strong>(i)</strong> Iron + Steam → 
            <div className="equation">3Fe(s) + 4H₂O(g) → Fe₃O₄(s) + 4H₂(g)</div>
          </div>
          <div className="sub-answer">
            <strong>(ii)</strong> 
            <div className="equation">Ca(s) + 2H₂O(l) → Ca(OH)₂(aq) + H₂(g)</div>
            <div className="equation">2K(s) + 2H₂O(l) → 2KOH(aq) + H₂(g) + Heat (violent)</div>
          </div>
        </div>

        <div className="question">
          3. Reactivity series analysis (based on table):
          <div className="sub-question">(i) Most reactive metal?</div>
          <div className="sub-question">(ii) Observation if B added to CuSO₄?</div>
          <div className="sub-question">(iii) Arrange A,B,C,D in decreasing reactivity</div>
        </div>
        <div className="answer">
          <div className="sub-answer">
            <strong>(i)</strong> B (displaces all other metals)
          </div>
          <div className="sub-answer">
            <strong>(ii)</strong> Blue solution fades, red-brown copper deposits
            <div className="equation">B + CuSO₄ → BSO₄ + Cu</div>
          </div>
          <div className="sub-answer">
            <strong>(iii)</strong> Reactivity order: B {'>'} A {'>'} C {'>'} D
          </div>
        </div>

        <div className="question">
          4. Which gas is produced when HCl reacts with reactive metal? Write iron + H₂SO₄ reaction.
        </div>
        <div className="answer">
          <p><strong>Gas:</strong> Hydrogen (H₂)</p>
          <div className="equation">Fe(s) + H₂SO₄(aq) → FeSO₄(aq) + H₂(g)</div>
          <p>Observation: Bubbles of gas, pale green solution (Fe²⁺)</p>
        </div>

        <div className="question">
          5. Observation when zinc is added to FeSO₄ solution? Write reaction.
        </div>
        <div className="answer">
          <p><strong>Observation:</strong> Color fades from green to colorless, grey zinc dissolves</p>
          <div className="equation">Zn(s) + FeSO₄(aq) → ZnSO₄(aq) + Fe(s)</div>
          <p>Zinc is more reactive than iron (higher in reactivity series)</p>
        </div>
      </section>

      {/* Section 3: Ionic Compounds */}
      <section>
        <h2>3. Ionic Compounds</h2>
        
        <div className="question">
          1. (i) Electron-dot structures for:
          <div className="sub-question">Sodium, Oxygen, Magnesium</div>
          <div className="sub-question">(ii) Formation of Na₂O and MgO</div>
          <div className="sub-question">(iii) Ions present</div>
        </div>
        <div className="answer">
          <div className="sub-answer">
            <strong>(i)</strong> 
            <p>Na• (1 valence e⁻), :Ö: (6 valence e⁻), •Mg• (2 valence e⁻)</p>
          </div>
          <div className="sub-answer">
            <strong>(ii)</strong> 
            <p>Na → Na⁺ + e⁻ (loses 1e⁻), O + 2e⁻ → O²⁻ (gains 2e⁻)</p>
            <p>2Na⁺ + O²⁻ → Na₂O</p>
            <p>Mg → Mg²⁺ + 2e⁻, O + 2e⁻ → O²⁻ → MgO</p>
          </div>
          <div className="sub-answer">
            <strong>(iii)</strong> 
            <p>Na₂O: Na⁺ and O²⁻ ions</p>
            <p>MgO: Mg²⁺ and O²⁻ ions</p>
          </div>
        </div>

        <div className="question">
          2. Why do ionic compounds have high melting points?
        </div>
        <div className="answer">
          <p>Due to <strong>strong electrostatic forces</strong> between oppositely charged ions. Requires:</p>
          <ul>
            <li>Large energy to break ionic bonds</li>
            <li>3D lattice structure with many bonds</li>
          </ul>
          <p>Example: NaCl melts at 801°C</p>
        </div>
      </section>

      {/* Section 4: Extraction of Metals */}
      <section>
        <h2>4. Extraction of Metals</h2>
        
        <div className="question">
          1. Define:
          <div className="sub-question">(i) Mineral (ii) Ore (iii) Gangue</div>
        </div>
        <div className="answer">
          <div className="sub-answer">
            <strong>(i) Mineral:</strong> Naturally occurring substance containing metal (e.g., Bauxite)
          </div>
          <div className="sub-answer">
            <strong>(ii) Ore:</strong> Mineral from which metal can be extracted profitably (e.g., Hematite for Fe)
          </div>
          <div className="sub-answer">
            <strong>(iii) Gangue:</strong> Unwanted impurities in ore (e.g., Sand in iron ore)
          </div>
        </div>

        <div className="question">
          2. Name two metals found in free state.
        </div>
        <div className="answer">
          <p><strong>Gold (Au)</strong> and <strong>Platinum (Pt)</strong> - Low reactivity (bottom of activity series)</p>
        </div>

        <div className="question">
          3. Chemical process for obtaining metal from its oxide.
        </div>
        <div className="answer">
          <p><strong>Reduction</strong> (using reducing agents):</p>
          <div className="equation">Fe₂O₃ + 3CO → 2Fe + 3CO₂ (Blast furnace)</div>
          <div className="equation">2HgO → 2Hg + O₂ (Thermal decomposition)</div>
        </div>
      </section>

      {/* Section 5: Reactivity of Metal Oxides */}
      <section>
        <h2>5. Reactivity of Metal Oxides</h2>
        
        <div className="question">
          1. Metallic oxides heated with different metals (Zinc, Magnesium, Copper):
          <div className="sub-question">Interpret the reactivity pattern</div>
        </div>
        <div className="answer">
          <p><strong>Observations:</strong></p>
          <ul>
            <li>Mg reduces ZnO and CuO (most reactive)</li>
            <li>Zn reduces CuO only</li>
            <li>Cu reduces none (least reactive)</li>
          </ul>
          <p><strong>Reactivity order:</strong> Mg > Zn > Cu</p>
          <div className="equation">Mg + ZnO → MgO + Zn</div>
          <div className="equation">Zn + CuO → ZnO + Cu</div>
        </div>
      </section>
      {/* Section 6: NCERT Exercises */}
<section>
  <h2>6. NCERT Textbook Exercises</h2>

  {/* MCQ Questions */}
  <div className="question">
    1. Which pair will give displacement reactions?
    <div className="options">
      (a) NaCl + Cu <br />
      (b) MgCl₂ + Al <br />
      (c) FeSO₄ + Ag <br />
      (d) AgNO₃ + Cu
    </div>
  </div>
  <div className="answer">
    <div className="final-answer"><strong>Correct Answer:</strong> (d) AgNO₃ + Cu</div>
    <p><strong>Explanation:</strong> Copper is more reactive than silver and displaces it:</p>
    <div className="equation">Cu(s) + 2AgNO₃(aq) → Cu(NO₃)₂(aq) + 2Ag(s)</div>
  </div>

  <div className="question">
    2. Best method to prevent iron frying pan from rusting:
    <div className="options">
      (a) Grease <br />
      (b) Paint <br />
      (c) Zinc coating <br />
      (d) All
    </div>
  </div>
  <div className="answer">
    <div className="final-answer"><strong>Correct Answer:</strong> (c) Zinc coating (Galvanization)</div>
    <p><strong>Reason:</strong> Zinc sacrifices itself (sacrificial protection) and is food-safe unlike paint/grease.</p>
  </div>

  <div className="question">
    3. Element forming water-soluble oxide with high melting point:
    <div className="options">
      (a) Calcium <br />
      (b) Carbon <br />
      (c) Silicon <br />
      (d) Iron
    </div>
  </div>
  <div className="answer">
    <div className="final-answer"><strong>Correct Answer:</strong> (a) Calcium</div>
    <p><strong>Explanation:</strong> Forms CaO (mp: 2572°C) which reacts with water to form Ca(OH)₂.</p>
  </div>

  <div className="question">
    4. Why food cans use tin coating instead of zinc?
    <div className="options">
      (a) Costlier <br />
      (b) Higher mp <br />
      (c) More reactive <br />
      (d) Less reactive
    </div>
  </div>
  <div className="answer">
    <div className="final-answer"><strong>Correct Answer:</strong> (c) Zinc is more reactive</div>
    <p><strong>Reason:</strong> Reactive zinc would react with acidic foods, while inert tin is safer.</p>
  </div>

  {/* Activity-Based Questions */}
  <div className="question">
    5. (a) How to distinguish metals/non-metals using hammer, battery, bulb, wires? 
    (b) Usefulness of these tests?
  </div>
  <div className="answer">
    <p><strong>(a) Methods:</strong></p>
    <ul>
      <li><strong>Hammer:</strong> Metals are malleable (flatten), non-metals brittle (shatter)</li>
      <li><strong>Battery+Bulb:</strong> Metals conduct electricity (bulb glows), non-metals don't</li>
    </ul>
    <p><strong>(b) Usefulness:</strong> Quick preliminary tests but not definitive (e.g., graphite conducts despite being non-metal).</p>
  </div>

  <div className="question">
    6. What are amphoteric oxides? Give two examples.
  </div>
  <div className="answer">
    <p><strong>Definition:</strong> Oxides that react with both acids and bases.</p>
    <p><strong>Examples:</strong></p>
    <ul>
      <li>Aluminium oxide: <div className="equation">Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O</div>
                          <div className="equation">Al₂O₃ + 2NaOH → 2NaAlO₂ + H₂O</div></li>
      <li>Zinc oxide: <div className="equation">ZnO + H₂SO₄ → ZnSO₄ + H₂O</div>
                     <div className="equation">ZnO + 2NaOH → Na₂ZnO₂ + H₂O</div></li>
    </ul>
  </div>

  <div className="question">
    7. Name two metals displacing H₂ from acids and two that don't.
  </div>
  <div className="answer">
    <p><strong>Displace H₂:</strong> Magnesium (Mg), Zinc (Zn)</p>
    <p><strong>Don't displace:</strong> Copper (Cu), Silver (Ag)</p>
    <p><em>Note:</em> Only metals above H in reactivity series can displace it.</p>
  </div>

  <div className="question">
    8. Setup for electrolytic refining of metal M.
  </div>
  <div className="answer">
    <ul>
      <li><strong>Anode:</strong> Impure M</li>
      <li><strong>Cathode:</strong> Pure M</li>
      <li><strong>Electrolyte:</strong> Salt solution of M (e.g., CuSO₄ for copper refining)</li>
    </ul>
  </div>

  <div className="question">
    9. (a) Action of SO₂ gas on (i) dry litmus (ii) moist litmus? (b) Balanced equation.
  </div>
  <div className="answer">
    <p><strong>(a)</strong></p>
    <ul>
      <li>(i) <strong>Dry litmus:</strong> No effect (needs water for ionization)</li>
      <li>(ii) <strong>Moist litmus:</strong> Turns red (forms sulphurous acid)</li>
    </ul>
    <p><strong>(b)</strong> <div className="equation">S(s) + O₂(g) → SO₂(g)</div></p>
  </div>

  <div className="question">
    10. Two ways to prevent rusting of iron.
  </div>
  <div className="answer">
    <ul>
      <li><strong>Galvanization:</strong> Coating with zinc</li>
      <li><strong>Alloying:</strong> Making stainless steel (Fe+Cr+Ni)</li>
    </ul>
  </div>

  <div className="question">
    11. Type of oxides formed by non-metals with oxygen.
  </div>
  <div className="answer">
    <p><strong>Acidic or Neutral oxides:</strong></p>
    <ul>
      <li>SO₂ (acidic) - forms H₂SO₃ with water</li>
      <li>CO₂ (acidic) - forms H₂CO₃</li>
      <li>CO (neutral) - no reaction with water</li>
    </ul>
  </div>

  {/* Conceptual Questions */}
  <div className="question">
    12. Give reasons:
    <div className="sub-question">(a) Pt, Au, Ag for jewellery</div>
    <div className="sub-question">(b) Na, K, Li stored under oil</div>
    <div className="sub-question">(c) Al for cooking utensils despite being reactive</div>
    <div className="sub-question">(d) Carbonate/sulphide ores converted to oxides</div>
  </div>
  <div className="answer">
    <div className="sub-answer">
      <strong>(a)</strong> Low reactivity + lustrous + malleable
    </div>
    <div className="sub-answer">
      <strong>(b)</strong> Highly reactive with air/water
    </div>
    <div className="sub-answer">
      <strong>(c)</strong> Forms protective Al₂O₃ layer preventing further reaction
    </div>
    <div className="sub-answer">
      <strong>(d)</strong> Oxides are easier to reduce (e.g., Calcination: ZnCO₃ → ZnO + CO₂)
    </div>
  </div>

  <div className="question">
    13. Why lemon/tamarind clean tarnished copper?
  </div>
  <div className="answer">
    <p>They contain <strong>citric/tartaric acid</strong> which reacts with copper oxide (tarnish):</p>
    <div className="equation">CuO + 2H⁺ → Cu²⁺ + H₂O</div>
  </div>

  <div className="question">
    14. Differentiate metals and non-metals chemically.
  </div>
  <div className="answer">
    <table className="comparison">
      <thead>
        <tr>
          <th>Property</th>
          <th>Metals</th>
          <th>Non-Metals</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Reaction with oxygen</td>
          <td>Basic oxides</td>
          <td>Acidic/neutral oxides</td>
        </tr>
        <tr>
          <td>Reaction with acids</td>
          <td>Produce H₂ gas</td>
          <td>No reaction</td>
        </tr>
        <tr>
          <td>Electron exchange</td>
          <td>Lose electrons (cations)</td>
          <td>Gain electrons (anions)</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div className="question">
    15. What solution was used by the fake goldsmith?
  </div>
  <div className="answer">
    <p><strong>Aqua regia</strong> (3:1 HCl:HNO₃) which dissolves gold:</p>
    <div className="equation">Au + 4H⁺ + NO₃⁻ + 4Cl⁻ → [AuCl₄]⁻ + NO + 2H₂O</div>
    <p>The weight reduced because gold dissolved in the solution.</p>
  </div>

  <div className="question">
    16. Why copper for hot water tanks instead of steel?
  </div>
  <div className="answer">
    <ul>
      <li>Copper is <strong>less reactive</strong> → Doesn't corrode easily</li>
      <li>Forms protective basic copper carbonate layer</li>
      <li>Steel would rust (Fe₂O₃.xH₂O) in hot water</li>
    </ul>
  </div>
  </section>


      {/* CSS Styles (same as previous component) */}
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
  );
};

export default MetalsAndNonMetals;