import React from 'react';

const SourcesOfEnergy = () => {
  return (
    <div className="cont">
      <h1>Science Class 10 - Chapter 14: Sources of Energy</h1>
      <p className="subtitle">Complete NCERT Question-Answers with Explanations</p>

      <section>
        <h2>Section 1: Conventional Energy Sources</h2>

        <div className="question">
          1. What are fossil fuels? List their advantages and disadvantages.
        </div>
        <div className="answer">
          <p><strong>Fossil fuels:</strong> Energy sources formed from decayed organic matter over millions of years (coal, petroleum, natural gas).</p>
          
          <table className="comparison">
            <thead>
              <tr>
                <th>Advantages</th>
                <th>Disadvantages</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>High energy output per unit mass</td>
                <td>Non-renewable (limited reserves)</td>
              </tr>
              <tr>
                <td>Well-established infrastructure</td>
                <td>Major source of air pollution</td>
              </tr>
              <tr>
                <td>Relatively inexpensive to extract</td>
                <td>Releases greenhouse gases (CO₂)</td>
              </tr>
              <tr>
                <td>Can be transported easily</td>
                <td>Acid rain from sulfur emissions</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="question">
          2. How is coal formed? Why is it called a fossil fuel?
        </div>
        <div className="answer">
          <p><strong>Formation process:</strong></p>
          <ol>
            <li>Ancient plants died and accumulated in swamps</li>
            <li>Buried under layers of sediment over millions of years</li>
            <li>Heat and pressure converted organic matter into coal</li>
          </ol>
          <p><strong>Fossil fuel classification:</strong> Because it's formed from fossilized plant matter through geological processes over millions of years.</p>
        </div>
      </section>

      <section>
        <h2>Section 2: Non-Conventional Energy Sources</h2>

        <div className="question">
          1. Compare solar energy and wind energy.
        </div>
        <div className="answer">
          <table className="comparison">
            <thead>
              <tr>
                <th>Parameter</th>
                <th>Solar Energy</th>
                <th>Wind Energy</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Source</td>
                <td>Sun's radiation</td>
                <td>Movement of air masses</td>
              </tr>
              <tr>
                <td>Conversion Device</td>
                <td>Photovoltaic cells</td>
                <td>Wind turbines</td>
              </tr>
              <tr>
                <td>Availability</td>
                <td>Daytime, sunny regions</td>
                <td>Windy areas, coastal regions</td>
              </tr>
              <tr>
                <td>Efficiency</td>
                <td>15-22% (solar panels)</td>
                <td>30-45% (turbines)</td>
              </tr>
              <tr>
                <td>Environmental Impact</td>
                <td>Minimal (land use)</td>
                <td>Noise pollution, bird hazards</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="question">
          2. What is biogas? Describe its production process.
        </div>
        <div className="answer">
          <p><strong>Biogas:</strong> Methane-rich gas produced by anaerobic decomposition of organic waste.</p>
          <p><strong>Production process (Anaerobic Digestion):</strong></p>
          <ol>
            <li>Organic waste (animal dung, plant matter) fed into digester</li>
            <li>Anaerobic bacteria break down material in absence of oxygen</li>
            <li>Process occurs in four stages: hydrolysis, acidogenesis, acetogenesis, methanogenesis</li>
            <li>Final products: biogas (60-70% methane) and nutrient-rich slurry</li>
          </ol>
        </div>
      </section>

      <section>
        <h2>Section 3: Environmental Impacts</h2>

        <div className="question">
          1. Why is there a need to harness non-conventional energy sources?
        </div>
        <div className="answer">
          <p><strong>Reasons:</strong></p>
          <ul>
            <li><strong>Depletion:</strong> Fossil fuels are finite and depleting rapidly</li>
            <li><strong>Pollution:</strong> Conventional sources cause air/water pollution</li>
            <li><strong>Climate change:</strong> Greenhouse gas emissions from fossil fuels</li>
            <li><strong>Sustainability:</strong> Renewable sources can meet future demands</li>
            <li><strong>Energy security:</strong> Reduce dependence on imported fuels</li>
            <li><strong>Rural development:</strong> Decentralized energy solutions</li>
          </ul>
        </div>

        <div className="question">
          2. What are the limitations of solar energy?
        </div>
        <div className="answer">
          <p><strong>Limitations:</strong></p>
          <ul>
            <li><strong>Intermittent:</strong> Not available at night or cloudy days</li>
            <li><strong>Land intensive:</strong> Requires large areas for utility-scale projects</li>
            <li><strong>Storage challenges:</strong> Battery technology still developing</li>
            <li><strong>Initial cost:</strong> High upfront installation costs</li>
            <li><strong>Efficiency:</strong> Current PV panels convert only 15-22% of sunlight</li>
            <li><strong>Geographical variation:</strong> More effective near equator</li>
          </ul>
        </div>
      </section>

      <section>
        <h2>Section 4: NCERT Exercise Questions</h2>

        <div className="question">
          1. Which of the following is not a renewable source of energy?
        </div>
        <div className="answer">
          <p><strong>Correct Option:</strong> (c) Coal</p>
          <p><strong>Explanation:</strong> Coal is a fossil fuel formed over millions of years and cannot be replenished in human timescales, making it non-renewable. Other options (wind, water, solar) are naturally replenished.</p>
        </div>

        <div className="question">
          2. The major component of biogas is:
        </div>
        <div className="answer">
          <p><strong>Correct Option:</strong> (a) Methane</p>
          <p><strong>Explanation:</strong> Biogas typically contains 50-75% methane (CH₄), 25-50% carbon dioxide (CO₂), and traces of other gases like hydrogen sulfide (H₂S).</p>
        </div>

        <div className="question">
          3. What are the qualities of an ideal fuel?
        </div>
        <div className="answer">
          <p><strong>Qualities of ideal fuel:</strong></p>
          <ul>
            <li>High calorific value (energy per unit mass)</li>
            <li>Moderate ignition temperature</li>
            <li>Burns completely without residue</li>
            <li>Easy to transport and store</li>
            <li>Burns at controlled rate</li>
            <li>Affordable and readily available</li>
            <li>Minimal environmental impact</li>
          </ul>
        </div>

        <div className="question">
          4. Explain the principle of working of a thermal power plant.
        </div>
        <div className="answer">
          <p><strong>Working principle:</strong> Conversion of heat energy to electrical energy</p>
          <ol>
            <li>Fossil fuel (coal) burned to produce heat</li>
            <li>Heat converts water to high-pressure steam</li>
            <li>Steam drives turbine blades</li>
            <li>Turbine rotates electromagnet in generator</li>
            <li>Electromagnetic induction produces electricity</li>
            <li>Steam condensed back to water in cooling tower</li>
          </ol>
          <p><strong>Efficiency:</strong> Typically 30-40% (major energy loss as waste heat)</p>
        </div>

        <div className="question">
          5. What is geothermal energy? Where is it harnessed in India?
        </div>
        <div className="answer">
          <p><strong>Geothermal energy:</strong> Heat energy from Earth's interior, harnessed from hot springs, geysers, or magma-heated rocks.</p>
          <p><strong>Indian sites:</strong></p>
          <ul>
            <li>Puga Valley (Ladakh) - most promising site</li>
            <li>Manikaran (Himachal Pradesh)</li>
            <li>Tattapani (Chhattisgarh)</li>
            <li>Cambay Graben (Gujarat)</li>
            <li>Unai (Maharashtra)</li>
          </ul>
        </div>

        <div className="question">
          6. What are the environmental consequences of using fossil fuels?
        </div>
        <div className="answer">
          <p><strong>Environmental impacts:</strong></p>
          <ul>
            <li><strong>Air pollution:</strong> Releases SO₂ (acid rain), NOx, particulate matter</li>
            <li><strong>Climate change:</strong> CO₂ is major greenhouse gas</li>
            <li><strong>Water pollution:</strong> Oil spills, thermal pollution from power plants</li>
            <li><strong>Land degradation:</strong> Mining activities destroy ecosystems</li>
            <li><strong>Health impacts:</strong> Respiratory diseases from polluted air</li>
            <li><strong>Ocean acidification:</strong> CO₂ absorption lowers pH of seawater</li>
          </ul>
        </div>
      </section>

      {/* CSS Styles (same as Heredity component) */}
      <style jsx>{`
        :root {
          --primary: #4361ee;
          --secondary: #3f37c9;
          --accent: #4895ef;
          --danger: #f72585;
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

        .sub-question {
          font-weight: 500;
          margin: 0.5rem 0 0 1rem;
          color: var(--primary);
        }

        .sub-answer {
          margin: 0.5rem 0 1rem 1.5rem;
          padding-left: 0.5rem;
          border-left: 2px solid var(--accent);
        }

        .equation {
          font-family: 'Courier New', monospace;
          background: #f0f4f8;
          padding: 0.5rem;
          border-radius: 4px;
          margin: 0.5rem 0;
          display: inline-block;
          border-left: 3px solid var(--accent);
        }

        .comparison {
          width: 100%;
          border-collapse: collapse;
          margin: 1rem 0;
        }
        .comparison th {
          background-color: var(--primary);
          color: white;
          padding: 0.8rem;
          text-align: left;
        }
        .comparison td {
          padding: 0.6rem;
          border-bottom: 1px solid #ddd;
        }
        .comparison tr:nth-child(even) {
          background-color: #f2f2f2;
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
          .comparison {
            font-size: 0.9rem;
          }
        }
      `}</style>
    </div>
  );
};

export default SourcesOfEnergy;