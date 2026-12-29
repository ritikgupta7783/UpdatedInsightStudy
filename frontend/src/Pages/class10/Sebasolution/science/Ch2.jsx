import React from 'react';

const AcidsBasesSalts = () => {
  return (
    <div className="cont">
      <h1>Science Class 10 - Chapter 2: Acids, Bases and Salts</h1>
      <p className="subtitle">Complete NCERT Question-Answers with Chemical Equations</p>

      {/* Section 1: Identification of Solutions */}
      <section>
        <h2>1. Identification of Solutions</h2>
        
        <div className="question">
          You have three test tubes containing distilled water, acidic solution, and basic solution respectively. Using only red litmus paper, how will you identify them?
        </div>
        <div className="answer">
          <p><strong>Step-by-Step Identification:</strong></p>
          <ul>
            <li><strong>Step 1:</strong> Dip red litmus in all three test tubes</li>
            <li><strong>Step 2:</strong> The solution that turns red litmus <strong>blue</strong> is <strong>basic</strong></li>
            <li><strong>Step 3:</strong> Take the blue litmus (from basic solution) and dip in remaining two solutions</li>
            <li><strong>Step 4:</strong> The solution that turns blue litmus <strong>red</strong> is <strong>acidic</strong></li>
            <li><strong>Step 5:</strong> The solution with <strong>no color change</strong> is distilled water (neutral)</li>
          </ul>
        </div>
      </section>

      {/* Section 2: Reactions with Metals */}
      <section>
        <h2>2. Reactions with Metals</h2>
        
        <div className="question">
          Why shouldn't curd and sour substances be kept in brass/copper vessels?
        </div>
        <div className="answer">
          <p>Because they contain <strong>acids</strong> which react with:</p>
          <ul>
            <li>Copper (Cu) → Forms toxic copper salts</li>
            <li>Brass (Cu+Zn alloy) → Leads to food contamination</li>
          </ul>
          <p>This causes <strong>food poisoning</strong> and metallic taste.</p>
        </div>

        <div className="question">
          Which gas is liberated when acid reacts with metal? Give an example and test.
        </div>
        <div className="answer">
          <p><strong>Hydrogen gas (H₂)</strong> is liberated. Example:</p>
          <div className="equation">Zn + 2HCl → ZnCl₂ + H₂↑</div>
          <p><strong>Test:</strong> Bring a burning candle near the gas → Produces a <strong>pop sound</strong> confirming H₂.</p>
        </div>

        <div className="question">
          Metal compound A reacts with HCl to produce effervescence (gas that extinguishes candle). If calcium chloride is formed, write the balanced equation.
        </div>
        <div className="answer">
          <p>The gas is <strong>CO₂</strong> (extinguishes flame). The reaction is:</p>
          <div className="equation">CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑</div>
          <p>Here, <strong>A = Calcium carbonate (CaCO₃)</strong></p>
        </div>
      </section>

      {/* Section 3: Acidic Properties */}
      <section>
        <h2>3. Acidic Properties</h2>
        
        <div className="question">
          Why do HCl and HNO₃ show acidic behavior in water but glucose doesn't?
        </div>
        <div className="answer">
          <ul>
            <li><strong>Acids (HCl/HNO₃):</strong> Dissociate in water to release H⁺ ions → Conduct electricity</li>
            <li><strong>Glucose:</strong> Doesn't ionize → No H⁺ ions released → Non-electrolytic</li>
          </ul>
        </div>

        <div className="question">
          Why does aqueous acid conduct electricity?
        </div>
        <div className="answer">
          <p>Because acids <strong>dissociate</strong> in water to produce <strong>H⁺ ions</strong> that carry current.</p>
          <div className="equation">HCl + H₂O → H₃O⁺ + Cl⁻</div>
        </div>

        <div className="question">
          Why doesn't dry HCl change dry litmus color?
        </div>
        <div className="answer">
          <p>Dry HCl exists as <strong>molecules (HCl)</strong>. Litmus changes color only with <strong>H⁺ ions</strong> which form when HCl dissolves in water.</p>
        </div>

        <div className="question">
          Why add acid to water (not water to acid) while diluting?
        </div>
        <div className="answer">
          <p>Adding water to concentrated acid causes:</p>
          <ul>
            <li><strong>Violent exothermic reaction</strong> (heat release)</li>
            <li>May cause acid splashing → <strong>Chemical burns</strong></li>
          </ul>
        </div>

        <div className="question">
          How does dilution affect H₃O⁺ concentration?
        </div>
        <div className="answer">
          <p><strong>Decreases H₃O⁺ concentration</strong> as same amount of acid is dissolved in more water.</p>
        </div>

        <div className="question">
          How is OH⁻ concentration affected when excess base is added to NaOH?
        </div>
        <div className="answer">
          <p><strong>Increases OH⁻ concentration</strong> as more base dissociates:</p>
          <div className="equation">NaOH → Na⁺ + OH⁻</div>
        </div>
      </section>

      {/* Section 4: pH and Solutions */}
      <section>
        <h2>4. pH and Solutions</h2>
        
        <div className="question">
          Solution A (pH=6) and B (pH=8). Which has more H⁺? Identify acidic/basic.
        </div>
        <div className="answer">
          <ul>
            <li><strong>Solution A (pH=6):</strong> Higher H⁺ concentration → <span className="acidic">Acidic</span></li>
            <li><strong>Solution B (pH=8):</strong> Lower H⁺ concentration → <span className="basic">Basic</span></li>
          </ul>
        </div>

        <div className="question">
          What effect does H⁺ concentration have on solution nature?
        </div>
        <div className="answer">
          <ul>
            <li>High H⁺ → Acidic (pH &lt; 7)</li>
            <li>Low H⁺ → Basic (pH &gt; 7)</li>
            <li>Equal to OH⁻ → Neutral (pH = 7)</li>
          </ul>
        </div>

        <div className="question">
          Do basic solutions have H⁺ ions? Why are they basic then?
        </div>
        <div className="answer">
          <p><strong>Yes</strong>, but in very low concentration. Basic solutions have:</p>
          <ul>
            <li><strong>OH⁻ {'>'} H⁺</strong> (excess hydroxide ions)</li>
            <li>pH > 7 due to OH⁻ dominance</li>
          </ul>
        </div>

        <div className="question">
          When would farmers treat soil with quick lime/slaked lime/chalk?
        </div>
        <div className="answer">
          <p>To <strong>neutralize acidic soil</strong> (pH &lt; 7). These bases:</p>
          <ul>
            <li>Calcium oxide (Quick lime): CaO</li>
            <li>Calcium hydroxide (Slaked lime): Ca(OH)₂</li>
            <li>Calcium carbonate (Chalk): CaCO₃</li>
          </ul>
        </div>
      </section>

      {/* Section 5: Chemical Compounds */}
      <section>
        <h2>5. Chemical Compounds</h2>
        
        <div className="question">
          What is the common name of Ca(ClO)₂?
        </div>
        <div className="answer">
          <p><strong>Bleaching Powder</strong> (Calcium hypochlorite)</p>
        </div>

        <div className="question">
          Which substance reacts with chlorine to produce bleaching powder?
        </div>
        <div className="answer">
          <div className="equation">Ca(OH)₂ + Cl₂ → Ca(ClO)₂ + H₂O</div>
          <p><strong>Slaked lime (Calcium hydroxide)</strong></p>
        </div>

        <div className="question">
          Which sodium compound softens hard water?
        </div>
        <div className="answer">
          <p><strong>Sodium carbonate (Washing soda) - Na₂CO₃.10H₂O</strong></p>
        </div>

        <div className="question">
          What happens when sodium hydrogencarbonate is heated?
        </div>
        <div className="answer">
          <div className="equation">2NaHCO₃ → Na₂CO₃ + H₂O + CO₂↑</div>
          <p>Decomposes to sodium carbonate, water and carbon dioxide.</p>
        </div>

        <div className="question">
          Write the reaction of Plaster of Paris with water.
        </div>
        <div className="answer">
          <div className="equation">CaSO₄.½H₂O + 1½H₂O → CaSO₄.2H₂O</div>
          <p>Forms <strong>gypsum</strong> (hardens after mixing with water).</p>
        </div>
      </section>
      {/* Section 6: NCERT Textbook Exercises */}
<section>
  <h2>6. NCERT Textbook Exercises</h2>

  {/* MCQ Questions */}
  <div className="question">
    1. A solution turns red litmus blue, its pH is likely to be:
    <div className="options">
      (a) 1 (b) 4 (c) 5 (d) 10
    </div>
  </div>
  <div className="answer">
    <div className="final-answer"><strong>Correct Answer:</strong> (d) 10</div>
    <p><strong>Explanation:</strong> Solutions turning red litmus blue are <span className="basic">basic</span>. Among the options, pH 10 is strongly basic.</p>
  </div>

  <div className="question">
    2. A solution reacts with crushed egg-shells to give gas that turns lime-water milky. The solution contains:
    <div className="options">
      (a) NaCl (b) HCl (c) LiCl (d) KCl
    </div>
  </div>
  <div className="answer">
    <div className="final-answer"><strong>Correct Answer:</strong> (b) HCl</div>
    <p><strong>Explanation:</strong> Egg-shells contain CaCO₃ which reacts with HCl to produce CO₂ gas:</p>
    <div className="equation">CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑</div>
    <p>CO₂ turns lime-water (Ca(OH)₂) milky due to formation of CaCO₃.</p>
  </div>

  <div className="question">
    3. 10 mL NaOH solution is neutralized by 8 mL HCl. If 20 mL NaOH is taken, how much HCl is needed?
    <div className="options">
      (a) 4 mL (b) 8 mL (c) 12 mL (d) 16 mL
    </div>
  </div>
  <div className="answer">
    <div className="final-answer"><strong>Correct Answer:</strong> (d) 16 mL</div>
    <p><strong>Explanation:</strong> Neutralization follows 1:1 ratio (NaOH + HCl → NaCl + H₂O). Double the NaOH requires double the HCl volume.</p>
  </div>

  <div className="question">
    4. Medicine used for treating indigestion:
    <div className="options">
      (a) Antibiotic (b) Analgesic (c) Antacid (d) Antiseptic
    </div>
  </div>
  <div className="answer">
    <div className="final-answer"><strong>Correct Answer:</strong> (c) Antacid</div>
    <p><strong>Explanation:</strong> Antacids like Mg(OH)₂ neutralize excess stomach acid (HCl).</p>
  </div>

  {/* Word Equations */}
  <div className="question">
    5. Write word equations and balanced equations for:
    <div className="sub-question">(a) Dilute H₂SO₄ reacts with zinc granules</div>
    <div className="sub-question">(b) Dilute HCl reacts with magnesium ribbon</div>
    <div className="sub-question">(c) Dilute H₂SO₄ reacts with aluminium powder</div>
    <div className="sub-question">(d) Dilute HCl reacts with iron filings</div>
  </div>
  <div className="answer">
    <div className="sub-answer">
      <strong>(a)</strong> Word: Zinc + Sulphuric acid → Zinc sulphate + Hydrogen<br/>
      Equation: <div className="equation">Zn + H₂SO₄ → ZnSO₄ + H₂↑</div>
    </div>
    <div className="sub-answer">
      <strong>(b)</strong> Word: Magnesium + Hydrochloric acid → Magnesium chloride + Hydrogen<br/>
      Equation: <div className="equation">Mg + 2HCl → MgCl₂ + H₂↑</div>
    </div>
    <div className="sub-answer">
      <strong>(c)</strong> Word: Aluminium + Sulphuric acid → Aluminium sulphate + Hydrogen<br/>
      Equation: <div className="equation">2Al + 3H₂SO₄ → Al₂(SO₄)₃ + 3H₂↑</div>
    </div>
    <div className="sub-answer">
      <strong>(d)</strong> Word: Iron + Hydrochloric acid → Ferrous chloride + Hydrogen<br/>
      Equation: <div className="equation">Fe + 2HCl → FeCl₂ + H₂↑</div>
    </div>
  </div>

  {/* Activity Based Questions */}
  <div className="question">
    6. Prove alcohols/glucose aren't acids despite containing hydrogen.
  </div>
  <div className="answer">
    <p><strong>Activity:</strong></p>
    <ul>
      <li>Take solutions of glucose/alcohol in separate beakers</li>
      <li>Add blue and red litmus - <strong>no color change</strong></li>
      <li>Test with pH paper - shows <strong>neutral pH (~7)</strong></li>
      <li>Connect to battery and bulb - <strong>no conductivity</strong></li>
    </ul>
    <p><strong>Conclusion:</strong> They don't release H⁺ ions in water.</p>
  </div>

  <div className="question">
    7. Why does rainwater conduct electricity but distilled water doesn't?
  </div>
  <div className="answer">
    <p>Rainwater contains dissolved:</p>
    <ul>
      <li>CO₂ → Forms carbonic acid (H₂CO₃)</li>
      <li>Other ions (SO₄²⁻, NO₃⁻ etc.)</li>
    </ul>
    <p>These provide ions for conductivity. Distilled water lacks ions.</p>
  </div>

  <div className="question">
    8. Why don't acids show acidic behavior without water?
  </div>
  <div className="answer">
    <p>Acids need water to <strong>dissociate</strong> into H⁺ ions. Dry HCl exists as molecules:</p>
    <div className="equation">HCl (dry) → No H⁺ → No acidity</div>
    <div className="equation">HCl + H₂O → H₃O⁺ + Cl⁻ → Shows acidity</div>
  </div>

  {/* pH Analysis */}
  <div className="question">
    9. Solutions A(pH=4), B(1), C(11), D(7), E(9):
    <div className="sub-question">(a) Neutral? (b) Strongly alkaline? (c) Strongly acidic?</div>
    <div className="sub-question">(d) Weakly acidic? (e) Weakly alkaline?</div>
    Arrange pH in increasing H⁺ concentration.
  </div>
  <div className="answer">
    <div className="sub-answer">
      <strong>(a)</strong> D (pH=7) <br/>
      <strong>(b)</strong> C (pH=11) <br/>
      <strong>(c)</strong> B (pH=1) <br/>
      <strong>(d)</strong> A (pH=4) <br/>
      <strong>(e)</strong> E (pH=9)
    </div>
    <p><strong>H⁺ concentration order:</strong> B > A > D > E > C (inverse of pH)</p>
  </div>

  {/* Comparative Reaction */}
  <div className="question">
    10. In which test tube (A-HCl or B-CH₃COOH) will fizzing occur more vigorously?
  </div>
  <div className="answer">
    <p><strong>Test Tube A (HCl):</strong> More vigorous fizzing because:</p>
    <ul>
      <li>HCl is a <strong>strong acid</strong> (complete dissociation)</li>
      <li>CH₃COOH is <strong>weak acid</strong> (partial dissociation)</li>
    </ul>
    <p>Thus, HCl provides more H⁺ ions for faster reaction with Mg.</p>
  </div>

  {/* Milk to Curd */}
  <div className="question">
    11. How does pH change when milk turns to curd? Why?
  </div>
  <div className="answer">
    <p>pH <strong>decreases</strong> (from 6 to ~4.5-5.5) because:</p>
    <ul>
      <li>Lactobacillus bacteria produce <strong>lactic acid</strong></li>
      <li>Increases H⁺ concentration → More acidic</li>
    </ul>
  </div>

  {/* Baking Soda in Milk */}
  <div className="question">
    12. (a) Why add baking soda to milk? (b) Why delayed curd formation?
  </div>
  <div className="answer">
    <p><strong>(a)</strong> Baking soda (NaHCO₃) makes milk slightly alkaline to:</p>
    <ul>
      <li>Prevent immediate souring</li>
      <li>Neutralize lactic acid temporarily</li>
    </ul>
    <p><strong>(b)</strong> Bacteria need more time to neutralize the added base before producing enough acid for curdling.</p>
  </div>

  {/* Plaster of Paris */}
  <div className="question">
    13. Why store Plaster of Paris in moisture-proof container?
  </div>
  <div className="answer">
    <p>Because it <strong>reacts with moisture</strong> to form hard gypsum:</p>
    <div className="equation">CaSO₄.½H₂O + 1½H₂O → CaSO₄.2H₂O</div>
    <p>This premature hardening makes it unusable.</p>
  </div>

  {/* Neutralization */}
  <div className="question">
    14. What is neutralization? Give two examples.
  </div>
  <div className="answer">
    <p><strong>Definition:</strong> Reaction between acid and base to form salt and water.</p>
    <p><strong>Examples:</strong></p>
    <div className="equation">NaOH + HCl → NaCl + H₂O</div>
    <div className="equation">Mg(OH)₂ + 2HNO₃ → Mg(NO₃)₂ + 2H₂O</div>
  </div>

  {/* Uses */}
  <div className="question">
    15. Give two uses each of washing soda and baking soda.
  </div>
  <div className="answer">
    <p><strong>Washing soda (Na₂CO₃.10H₂O):</strong></p>
    <ul>
      <li>Water softening</li>
      <li>Cleaning agent (soaps/detergents)</li>
    </ul>
    <p><strong>Baking soda (NaHCO₃):</strong></p>
    <ul>
      <li>Antacid (indigestion relief)</li>
      <li>Fire extinguisher (produces CO₂)</li>
    </ul>
  </div>
</section>

      {/* CSS Styles */}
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
          margin-bottom: 1rem;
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

        .subtitle {
          text-align: center;
          color: var(--gray);
          margin-bottom: 3rem;
          font-size: 1.1rem;
        }

       .cont h2 {
          color: var(--secondary);
          font-weight: 600;
          font-size: 1.8rem;
          margin: 3rem 0 1.5rem;
          padding-left: 1rem;
          border-left: 5px solid var(--accent);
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

        .answer ul {
          list-style-type: none;
          padding-left: 0;
        }

        .answer li {
          padding: 0.5rem 0;
          position: relative;
          padding-left: 1.8rem;
        }

        .answer li::before {
          content: '•';
          color: var(--accent);
          position: absolute;
          left: 0;
          font-weight: bold;
        }

        .equation {
          font-family: 'Courier New', monospace;
          background: #f0f4f8;
          padding: 0.5rem;
          border-radius: 4px;
          display: inline-block;
          margin: 0.5rem 0;
        }

        .acidic {
          color: #d90429;
          font-weight: 600;
        }

        .basic {
          color: #2b9348;
          font-weight: 600;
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
        }
      `}</style>
    </div>
  );
};

export default AcidsBasesSalts;