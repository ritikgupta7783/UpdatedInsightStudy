import React, { useState } from 'react';

const ExamSolutions1912Geo = () => {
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
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32'];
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
                    
                    number: '1(a)',
                    text: `Which of the two seas/oceans are connected by the Suez Canal?
(i) Mediterranean Sea and Red Sea
(ii) Atlantic Ocean and Pacific Ocean
(iii) Caspian Sea and Mediterranean Sea
(iv) Caspian Sea and Black Sea`,
                    answer: `(i) Mediterranean Sea and Red Sea`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1(b)',
                    text: `Jamshedpur is an example of which type of town/city?
(i) Commercial city
(ii) Industrial city
(iii) Mineral town
(iv) Administrative town`,
                    answer: `(ii) Industrial city`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '1(c)',
                    text: `Which state is ranked first in tea production in India?`,
                    answer: `Assam.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '1(d)',
                    text: `Which country has the largest road network in the world?`,
                    answer: `The United States.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '2(a)',
                    text: `What is the full form of NHAI?`,
                    answer: `National Highways Authority of India.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '2(b)',
                    text: `Write the name of a disease caused by water pollution.`,
                    answer: `Cholera`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '2(c)',
                    text: `Where is the Rengma Hill situated?`,
                    answer: `Nagaland.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '2(d)',
                    text: `In which district is the literacy rate highest in Assam as per the census 2011?`,
                    answer: `Kamrup district.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '3(a)',
                    text: `What do you mean by Environmental determinism?`,
                    answer: `Environmental determinism is a geographical theory that emphasizes the influence of physical environment on human societies and their development.  It suggests that the physical environment, including climate, landforms, and resources, directly shapes human cultures, lifestyles, and societal structures.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '3(b)',
                    text: `What are the problems of human settlement in developing countries?`,
                    answer: `Rapid population growth leads to overcrowding and the expansion of slums lacking basic infrastructure like sanitation, clean water, and healthcare.  Limited resources and employment opportunities contribute to poverty and inequality, further exacerbating these problems.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '3(c)',
                    text: `Write two socio-economic factors responsible for the distribution of population.`,
                    answer: `Availability of resources like water, fertile land, and minerals influences population distribution, leading to higher densities in resource-rich areas.  Economic opportunities, such as industrial centers and employment prospects, also attract population, resulting in uneven distribution across regions.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '3(d)',
                    text: `Why is India called a land of villages? Justify.`,
                    answer: `India is called a land of villages because a large majority of its population resides in rural areas, inhabiting numerous villages.  This is supported by the fact that even today, a significant portion of India's workforce is engaged in agriculture, a predominantly rural occupation, as highlighted in NCERT textbooks.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '3(e)',
                    text: `What are the two bases of Indian migration?`,
                    answer: `The two main bases of Indian migration are economic opportunities and social factors.  Economic factors include the search for better employment, higher wages, and improved living conditions. Social factors encompass issues like marriage, family reunification, and escaping conflict or persecution.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '3(f)',
                    text: `Write a note on cotton cultivation in India.`,
                    answer: `Cotton cultivation in India is largely rain-fed, concentrated in the black soil regions of the Deccan Plateau.  Major cotton-producing states include Maharashtra, Gujarat, Telangana, Andhra Pradesh, and Madhya Pradesh.  India's cotton production relies heavily on varieties like long staple and medium staple cotton, contributing significantly to the textile industry.  However, challenges include dependence on monsoons, pest infestations, and the need for improved irrigation techniques for higher yields.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '3(g)',
                    text: `What are the contributions of India in World Trade?`,
                    answer: `India's contributions to world trade historically included the export of textiles, spices, and other valuable goods along ancient trade routes like the Silk Road.  More recently, India has become a significant player in the global market, contributing to services like IT and pharmaceuticals, and manufacturing sectors like textiles and automobiles.  Its large and diverse workforce, coupled with a growing economy, continues to shape global trade dynamics.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '3(h)',
                    text: `Discuss the environmental pollution caused by solid wastes.`,
                    answer: `Solid wastes, including domestic, industrial, and agricultural waste, contribute significantly to environmental pollution.  Improper disposal leads to land pollution, contaminating soil and groundwater with harmful chemicals and pathogens.  Decomposition of organic waste produces methane, a potent greenhouse gas, contributing to air pollution.  In landfills, leachate (liquid from decomposing waste) can seep into water bodies, causing water pollution.  Furthermore, improper handling can attract disease vectors, posing health risks.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '3(i)',
                    text: `What is the average length and breadth of the plain of the Brahmaputra Valley?`,
                    answer: `The Brahmaputra plain is approximately 800 km long and 200-300 km wide.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '3(j)',
                    text: `Write about the causes of population increase in Assam.`,
                    answer: `High birth rates and declining death rates due to improved healthcare and sanitation are the primary causes of population increase in Assam.  Lower life expectancy in the past contributed to higher birth rates to ensure family continuity, a pattern that is slowly changing but still impacts population growth.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '4(a)',
                    text: `Write about the significance of age-sex pyramid.`,
                    answer: `Age-sex pyramids graphically represent the distribution of a population by age and sex.  Their significance lies in providing insights into a population's growth trends,  dependency ratio, and potential future challenges.  A broad base indicates a high birth rate and rapid population growth, while a narrow base suggests a declining birth rate and slower growth.  The shape also reveals the proportion of dependents (young and old) to the working-age population, impacting economic planning and resource allocation.  For example, a pyramid with a large young population necessitates investments in education and healthcare, while a pyramid with a large elderly population requires provisions for pensions and elder care.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '4(b)',
                    text: `What are the differences between secondary and tertiary activities?`,
                    answer: `Secondary activities involve the processing of raw materials obtained from primary activities into finished goods.  Tertiary activities, on the other hand, involve the provision of services rather than the production of goods.  Secondary activities are typically manufacturing-based, while tertiary activities encompass a wide range of services like transportation, communication, banking, and education.  A key difference lies in the nature of the output: tangible goods in secondary activities and intangible services in tertiary activities.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '4(c)',
                    text: `Write about the North Atlantic Sea Route.`,
                    answer: `The North Atlantic Sea Route is a crucial maritime route connecting North America and Europe.  It facilitates significant trade and passenger movement.  Major ports along this route include New York, Halifax, Rotterdam, and London.  The route is characterized by strong currents, like the Gulf Stream, influencing navigation and travel times.  Its strategic importance is underscored by its role in global commerce and geopolitical dynamics.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '4(d)',
                    text: `Why is water transport cheaper than other modes of transport?`,
                    answer: `Water transport is cheaper than other modes of transport primarily due to its high carrying capacity at a relatively lower cost per unit.  Large volumes of goods can be transported at one time, leading to economies of scale.  Furthermore, the fuel efficiency of water vessels is significantly higher compared to road or rail, reducing operational costs.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '4(e)',
                    text: `On the basis of function, classify the towns.`,
                    answer: `Towns can be classified based on their functions into administrative towns, manufacturing towns, mining towns, port towns, and commercial towns.  Administrative towns are centers of administration and governance,  manufacturing towns focus on industrial production, mining towns are centered around extraction of minerals, port towns are located at seaports facilitating trade and transportation, and commercial towns are primarily involved in trade and commerce.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '4(f)',
                    text: `Describe various types of road transport in India.`,
                    answer: `India's road transport system comprises various types catering to different needs and distances.  These include national highways connecting major cities and facilitating long-distance travel; state highways connecting district headquarters and important towns within a state; major district roads linking important towns and villages within a district; and village roads connecting villages within a district.  Each type plays a crucial role in the country's connectivity, with national highways forming the backbone of the network, while village roads ensure access to remote areas.  The choice of road type depends on factors like traffic volume, distance, and terrain.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '4(g)',
                    text: `Classify wasteland according to the National Remote Sensing Agency.`,
                    answer: `According to the National Remote Sensing Agency (NRSA), wastelands are classified into various categories based on their characteristics and potential for reclamation.  These include:  barren rocky areas, sandy areas, gullied/ravined areas, and salt affected areas.  Other categories may include waterlogged and marshy lands, and areas with shifting sand dunes.  The classification helps in planning and implementing wasteland development programmes.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '4(h)',
                    text: `Write the importance of the silk industry of Assam.`,
                    answer: `The silk industry in Assam is crucial for the state's economy, providing livelihood to a significant population, particularly in rural areas.  It contributes to the export earnings of India and preserves traditional weaving techniques and cultural heritage associated with Muga, Eri, and Pat silk production.  These unique silks are known for their distinct qualities and command premium prices in the market.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '4(i)',
                    text: `What are the main problems of Rail Transport in Assam?`,
                    answer: `The main problems of rail transport in Assam include the challenging terrain with numerous rivers and hills, leading to high construction and maintenance costs.  The dense vegetation also poses difficulties in track laying and maintenance.  Furthermore, the region's susceptibility to floods and landslides frequently disrupts rail services.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '4(j)',
                    text: `How are countries classified on the basis of the human development index?`,
                    answer: `Countries are classified into four categories based on their Human Development Index (HDI) values:  Very High Human Development, High Human Development, Medium Human Development, and Low Human Development.  This classification reflects the level of human development achieved in a country, considering factors like life expectancy, education levels, and per capita income.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '5(a)',
                    text: `Discuss the geographical factors affecting the distribution of population.`,
                    answer: `The distribution of population is uneven across the globe, significantly influenced by geographical factors.  Fertile plains and river valleys, offering suitable land for agriculture and settlement, tend to have high population densities, as seen in the Indo-Gangetic Plain and Nile Valley.  Conversely, mountainous regions, deserts, and polar areas with harsh climates and limited resources exhibit sparse population.  Coastal plains and areas with navigable rivers also attract higher population densities due to trade and transportation advantages.  Availability of water resources is crucial; areas with reliable water sources support larger populations compared to water-scarce regions.  Furthermore, altitude and topography influence accessibility and habitability, with lower altitudes and gentler slopes generally supporting higher population densities.  Finally, the presence of natural resources like minerals and forests can attract population clusters, though their impact varies depending on technological advancements and economic opportunities.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '5(b)',
                    text: `Discuss the factors of tourist attractions.`,
                    answer: `Tourist attractions are multifaceted and their appeal stems from a combination of factors.  Natural attractions like scenic landscapes, beaches, mountains, and wildlife sanctuaries draw tourists seeking adventure and relaxation.  These are often highlighted in NCERT geography textbooks as examples of geotourism.  Cultural attractions, including historical monuments, museums, religious sites, and festivals, appeal to those interested in history, art, and culture.  These are discussed within the context of cultural tourism and heritage preservation.  Furthermore, man-made attractions such as theme parks, amusement parks, and resorts provide entertainment and recreation.  The accessibility of a destination, including transportation infrastructure and accommodation options, significantly influences its attractiveness.  Finally, the safety and security of a place, along with the quality of services offered, play a crucial role in shaping a tourist's experience and influencing their decision to visit.  The interplay of these natural, cultural, and man-made factors, along with accessibility and safety, determines the overall appeal and success of a tourist destination.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '5(c)',
                    text: `Discuss the main problems of agriculture in India.`,
                    answer: `Indian agriculture faces several interconnected challenges.  Firstly, low productivity due to fragmented landholdings, inadequate irrigation facilities, and dependence on monsoon rainfall significantly limits output.  Secondly, the use of traditional farming methods and a lack of access to modern technology, including high-yielding variety (HYV) seeds, fertilizers, and improved farm implements, hinders increased efficiency.  Thirdly, soil degradation from overuse and inappropriate farming practices, coupled with water scarcity in many regions, further reduces agricultural potential.  Fourthly, post-harvest losses due to inadequate storage facilities and inefficient transportation networks lead to significant wastage of produce. Finally, the vulnerability of farmers to fluctuations in market prices and indebtedness exacerbates their economic hardship, often leading to farmer distress.  These problems necessitate comprehensive policy interventions focusing on land reforms, improved irrigation, technology dissemination, sustainable farming practices, and robust market support systems.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q32',
                    
                    number: '5(d)',
                    text: `Draw an outline map of India and mark the following therein:
(i) Two port cities
(ii) Two oil refineries`,
                    answer: `A map of India showing Mumbai and Chennai as port cities.  Two oil refineries could be located at Mumbai (Refinery) and Jamnagar (Refinery).  The map should clearly indicate the locations of these four places.`,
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
          <h1>Geography PYQ Solutions - 2019</h1>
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

      .cont  h1 {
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

export default ExamSolutions1912Geo;
