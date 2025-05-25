import React, { useState } from 'react';

const ExamSolutions2212geo = () => {
  const [expandedQuestions, setExpandedQuestions] = useState({});
  const [activeSection, setActiveSection] = useState('section-1');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleQuestion = (questionId) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const toggleAllQuestions = (expand) => {
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32','q33'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    
            'section-1': [
                
                {
                    id: 'q1',
                    passage: `Choose the correct answer from the four alternatives given below :`,
                    number: '1(a)',
                    text: `In which of the following continents the growth rate of population is highest ?`,
                    answer: `Africa.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1(b)',
                    text: `Which one of the following figures represents the working age-group of the population ?`,
                    answer: `15-64 years`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '1(c)',
                    text: `Which one of the following scholars introduced the concept of Human Development ?`,
                    answer: `Amartya Sen.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '1(d)',
                    text: `India’s population as per 2011 census is —`,
                    answer: `1,21,08,54,313`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q5',
                    passage: `Answer very briefly :`,
                    number: '2(a)',
                    text: `In how many categories the urban centres have been classified by census of India ?`,
                    answer: `The Census of India classifies urban centres into six categories.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '2(b)',
                    text: `In India, in between which months in English calender the Kharif crops have been cultivated ?`,
                    answer: `June to October.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '2(c)',
                    text: `Which type of energy sources are called sustainable energy sources ?`,
                    answer: `Sustainable energy sources are those that are naturally replenished over a relatively short period and are inexhaustible for practical purposes.  Examples include solar, wind, hydro, geothermal, and biomass energy.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '2(d)',
                    text: `What is agro-based industries ?`,
                    answer: `Agro-based industries are industries that use agricultural products as their raw materials.  These products are processed and transformed into various other products.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    passage: `Answer in brief :`,
                    number: '3(a)',
                    text: `Write two hill districts of Assam.`,
                    answer: `Karbi Anglong and Dima Hasao.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '3(b)',
                    text: `Which two places were connected by the first railway line in India?`,
                    answer: `Bombay and Thane.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '3(c)',
                    text: `Give two examples of non-metalic minerals.`,
                    answer: `Sulphur and diamond.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '3(d)',
                    text: `Name two Iron and Steel plants in India set up during the Second Five-Year Plan period.`,
                    answer: `Rourkela Steel Plant and Bhilai Steel Plant.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '3(e)',
                    text: `Name two major industrial regions of India.`,
                    answer: `The two major industrial regions of India are the Mumbai-Pune region and the Hugli industrial region.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '3(f)',
                    text: `Which two places of India are connected by the National Waterways No. 2 ?`,
                    answer: `National Waterways No. 2 connects Allahabad (Prayagraj) and Haldia.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '3(g)',
                    text: `Name two major sea ports located in western coast of the Bay of Bengal.`,
                    answer: `Chennai and Tuticorin.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '3(h)',
                    text: `Mention two main sources of air pollution.`,
                    answer: `Two main sources of air pollution are vehicular emissions and industrial emissions.  Vehicular emissions release pollutants like carbon monoxide and nitrogen oxides, while industrial emissions release a variety of pollutants depending on the industry, including particulate matter and sulfur dioxide.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '3(i)',
                    text: `Name two primary economic activities.`,
                    answer: `Agriculture and animal rearing.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '3(j)',
                    text: `Name two animal-based industries.`,
                    answer: `Dairy farming and poultry farming.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q19',
                    passage: `Answer the following questions in about 100 words : (any nine)`,
                    number: '4(a)',
                    text: `What do you understand by Planned Settlement ?`,
                    answer: `Planned settlements are settlements established with a pre-determined plan, unlike organic settlements which develop haphazardly.  They involve deliberate design and layout, considering factors like land use, infrastructure, and social needs.  This planning aims to create efficient and functional spaces, often incorporating features like grid patterns, designated residential and commercial zones, and provision for public amenities.  Examples include planned cities like Chandigarh in India, designed to address specific urban challenges.  The success of a planned settlement depends on effective implementation and consideration of the local context.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '4(b)',
                    text: `Explain the importance of Rural-Urban population composition.`,
                    answer: `Rural-urban population composition is crucial for understanding a nation's development.  A high rural population indicates a predominantly agrarian economy, potentially signifying lower levels of industrialization and urbanization, and possibly lower per capita income and access to services.  Conversely, a high urban population suggests a more industrialized and developed economy, but may also indicate issues like overcrowding, unemployment, and unequal distribution of resources.  The balance between rural and urban populations impacts resource allocation, infrastructure development, and overall economic growth.  A skewed composition can lead to regional disparities and social inequalities, highlighting the need for balanced regional development policies.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '4(c)',
                    text: `Write the advantages and disadvantages of Air Transport System.`,
                    answer: `Air transport is the fastest mode of transport, covering long distances quickly.  It is also advantageous for carrying perishable goods and valuable items. However, it is the most expensive mode of transport, making it inaccessible to many.  Air transport also contributes significantly to air pollution and has high operational costs.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '4(d)',
                    text: `Write the importance of Iron and Steel industries.`,
                    answer: `Iron and steel industries are crucial for a nation's economic development.  They provide the basic raw material for a wide range of industries, including construction, automobiles, machinery, and shipbuilding.  Their output is a key indicator of a country's industrial strength and technological advancement.  Furthermore, they generate significant employment opportunities, contributing to national income and overall economic growth.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '4(e)',
                    text: `Discuss the problems of water resources in India.`,
                    answer: `India faces several critical water resource problems.  These include unequal distribution of water resources, leading to water scarcity in many regions, particularly arid and semi-arid zones.  Over-exploitation of groundwater through excessive pumping for irrigation and domestic use has resulted in falling water tables and depletion of aquifers.  Pollution from industrial effluents, agricultural runoff (containing pesticides and fertilizers), and untreated sewage contaminates surface and groundwater sources, rendering them unfit for consumption and impacting aquatic ecosystems.  Inefficient irrigation techniques, like flood irrigation, lead to significant water losses through evaporation and seepage.  Finally, lack of adequate water storage infrastructure and poor water management practices exacerbate these problems.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '4(f)',
                    text: `What do you understand by non-conventional energy sources?`,
                    answer: `Non-conventional energy sources, also known as renewable energy sources, are those that are naturally replenished and will not be exhausted in the foreseeable future.  These sources include solar energy (obtained from sunlight), wind energy (from wind), hydro energy (from flowing water), geothermal energy (from the Earth's internal heat), biomass energy (from organic matter), and tidal energy (from ocean tides).  They are environmentally friendly alternatives to conventional fossil fuels.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '4(g)',
                    text: `What do you understand by Mass Communication System ?`,
                    answer: `A mass communication system is a complex process involving the transmission of messages to a large, heterogeneous, and geographically dispersed audience through various channels.  It uses technological tools to reach a vast number of people simultaneously, unlike interpersonal or group communication.  Key elements include the sender (e.g., media organization), the message (information, entertainment, etc.), the channel (e.g., television, radio, internet), the receiver (the audience), and feedback mechanisms (though often delayed and indirect).  The system aims to inform, persuade, entertain, or educate the public.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '4(h)',
                    text: `Mention the favourable geographical conditions found in Assam for jute cultivation.`,
                    answer: `Assam's favourable geographical conditions for jute cultivation include its hot and humid climate with high temperature and heavy rainfall during the growing season.  The fertile alluvial soil of the Brahmaputra and Barak river valleys provides the rich, moist conditions necessary for optimal jute growth.  The long growing season also contributes significantly to successful jute cultivation.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '4(i)',
                    text: `Write the main characteristics of climatic seasons of Assam.`,
                    answer: `Assam's climate is characterized by a tropical monsoon regime.  It experiences a distinct wet season (monsoon) from April to October, marked by heavy rainfall due to the southwest monsoon.  The remaining months constitute a relatively dry season.  High humidity prevails throughout the year.  Temperature variations are moderate, with relatively warm winters and hot, humid summers.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '4(j)',
                    text: `Write a note on the tea industry of Assam.`,
                    answer: `Assam's tea industry is a significant part of India's economy and its cultural heritage.  The region's climate and soil are ideally suited for tea cultivation, leading to the production of high-quality tea.  Large tea gardens, or estates, employing numerous workers, dominate the landscape.  The industry faces challenges such as fluctuating global prices and the need for sustainable practices to ensure long-term viability.  Assam tea, known for its malty and brisk flavour, is a major export commodity.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '4(k)',
                    text: `Write the characteristics of the alluvial soils of Assam.`,
                    answer: `Alluvial soils of Assam are new alluvial deposits, generally fertile.  They are characterized by high water retention capacity due to their fine texture and high clay content.  These soils are rich in potash but deficient in phosphorus and nitrogen, requiring the addition of fertilizers for optimal agricultural productivity.  The colour varies from grey to dark brown depending on the organic matter content.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q30',
                    passage: `Answer the following questions :`,
                    number: '5(a)',
                    text: `Explain the characteristics of the four pillars of human development.`,
                    answer: `The four pillars of human development, as highlighted in the NCERT, are longevity, knowledge, standard of living, and equity.  Longevity signifies a long and healthy life, measured by life expectancy at birth.  Knowledge encompasses access to education and information, enabling individuals to participate fully in society.  Standard of living refers to access to resources and opportunities that ensure a decent quality of life, including food, shelter, and employment.  Finally, equity ensures that the benefits of development are distributed fairly across all sections of society, minimizing disparities based on gender, caste, religion, or region.  These pillars are interconnected; improvements in one area often positively impact the others. For example, improved healthcare (longevity) can lead to increased productivity and education (knowledge and standard of living), while equitable access to resources (equity) can improve all aspects of human development.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '5(b)',
                    text: `Explain the geographical factors influencing the distribution of population.`,
                    answer: `The distribution of population is uneven across the globe, influenced significantly by geographical factors.  Fertile plains and river valleys, offering suitable land for agriculture and settlement, tend to have high population densities, as seen in the Indo-Gangetic Plain and the Nile Valley.  Conversely, mountainous regions, deserts, and polar areas with harsh climates and limited resources support sparse populations.  Coastal plains and areas with navigable rivers also attract higher population densities due to their accessibility for trade and transportation.  Availability of water resources is crucial; areas with reliable water sources for drinking, irrigation, and industry experience higher population concentrations.  Furthermore, climate plays a vital role; temperate climates with moderate rainfall and temperatures are generally preferred for human habitation, while extreme climates limit population density.  The presence of natural resources like minerals and forests also influences population distribution, attracting people for employment and economic opportunities.  Finally, altitude also plays a role, with lower altitudes generally supporting larger populations than higher altitudes due to factors like accessibility and climate.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q32',
                    
                    number: '5(c)',
                    text: `What do you understand by tourism industry ? Discuss the factors affecting tourism industry.`,
                    answer: `The tourism industry encompasses all the activities, services, and businesses involved in attracting, accommodating, and entertaining tourists.  It includes transportation, accommodation (hotels, resorts), food and beverage services, entertainment, and guiding.  Factors affecting this industry are diverse.  Natural factors like climate, landscape, and biodiversity are crucial; attractive destinations draw more tourists.  Cultural factors, including historical sites, festivals, and local traditions, significantly influence tourist choices.  Infrastructure plays a vital role; good transportation networks, communication facilities, and sanitation are essential.  Government policies, including visa regulations and tourism promotion campaigns, also impact the industry's growth.  Economic factors such as affordability and exchange rates affect tourist spending and the industry's profitability.  Finally, safety and security concerns, including political stability and crime rates, are paramount for attracting tourists.  For example, the success of Kerala's tourism relies on its beaches and backwaters (natural factors), Ayurveda and festivals (cultural factors), and well-developed infrastructure. Conversely, political instability or natural disasters can severely hamper tourism in a region.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q33',
                    
                    number: '5(d)',
                    text: `Draw an outline map of India and mark the location of the following therein :
(i) A sea port in the west coast
(ii) A petroleum refinery
(iii) An iron and steel plant.`,
                    answer: `A map of India showing: (i) Mumbai (west coast seaport), (ii) Mumbai (petroleum refinery – though other locations are possible, Mumbai is a prominent example readily identifiable from NCERT resources), and (iii) Bhilai (iron and steel plant – again, other plants exist, but Bhilai is a common example found in NCERT textbooks).  The map should clearly indicate the locations of these three points.  (Note:  Students should draw the map themselves; this description provides the necessary information.)`,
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
          <h1>Geography PYQ Solutions - 2022</h1>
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
            key='Section 1'
            className={activeSection === 'section-1' ? 'active' : ''}
            onClick={() => setActiveSection('section-1')}
          >
            Section 1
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

export default ExamSolutions2212geo;
