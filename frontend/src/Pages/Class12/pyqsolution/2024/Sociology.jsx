import React, { useState } from 'react';

const ExamSolutions2412socio = () => {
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
    const allQuestionIds = ['q1a','q1b','q1c','q1d','q1e','q1f','q1g','q1h','q1i','q1j','q1k','q2a','q2b','q2c','q2d','q2e','q2f','q2g','q2h','q2i','q3a','q3b','q3c','q3d','q3e','q3f','q3g','q3h','q4a','q4b','q4c','q4d','q4e','q4f','q4g','q5a','q5b','q5c','q5d','q5e','q6a','q6b','q6c','q6d','q6e','q6f'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    
            'section-1': [
                
                {
                    id: 'q1a',
                    question: `1(a). When was the first population policy introduced in India?`,
                    answer: `The first official population policy in India was introduced in **1952**.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1b',
                    question: `1(b). What is the full form of ‘NRC’?`,
                    answer: `NRC stands for **National Register of Citizens**.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1c',
                    question: `1(c). Write a name of the leader of the Indian Reform Movement.`,
                    answer: `Raja Ram Mohan Roy is a prominent leader of the Indian Reform Movement.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1d',
                    question: `1(d). What is Capitalism?`,
                    answer: `Capitalism is an economic system characterized by private ownership of the means of production, creation of goods or services for profit, and free competition in a market.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1e',
                    question: `1(e). Where is the birthplace of democracy?`,
                    answer: `Ancient Greece, specifically Athens, is widely considered the birthplace of democracy.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1f',
                    question: `1(f). Who founded the Ramakrishna Mission?`,
                    answer: `The Ramakrishna Mission was founded by Swami Vivekananda.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1g',
                    question: `1(g). Which day is observed as ‘International Women’s Day’?`,
                    answer: `International Women's Day is observed on **March 8**.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1h',
                    question: `1(h). When was the Right to Information Act passed by the Parliament of India?`,
                    answer: `The Right to Information Act was passed by the Parliament of India in **2005**.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1i',
                    question: `1(i). In which year was the first Trade Union established in India?`,
                    answer: `The first trade union in India was established in **1910**.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1j',
                    question: `1(j). Who is known as ‘Forest Man of India’?`,
                    answer: `Jadav Payeng is known as the 'Forest Man of India'.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1k',
                    question: `1(k). What is meant by ‘Infant Mortality Rate’?`,
                    answer: `Infant Mortality Rate (IMR) refers to the number of deaths of infants under one year old per 1,000 live births in a given year.`,
                    marks: '1',
                    options: []
                }
            
            ]
        ,
            'section-2': [
                
                {
                    id: 'q2a',
                    question: `2(a). When was the first and last census conducted in India?`,
                    answer: `The first census in India was conducted in **1872**, and the most recent census was conducted in **2011**.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2b',
                    question: `2(b). Write any two causes of change in the joint family system.`,
                    answer: `Two causes for the change in the joint family system are **urbanization** and **industrialization**, leading to increased individual mobility and economic independence.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2c',
                    question: `2(c). Mention any two measures for the development of Scheduled Tribes.`,
                    answer: `Two measures for the development of Scheduled Tribes include providing **educational scholarships** and **reservation in government jobs**.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2d',
                    question: `2(d). Mention two types of mass media.`,
                    answer: `Two types of mass media are **print media (newspapers, magazines)** and **electronic media (television, radio)**.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2e',
                    question: `2(e). Define Westernization.`,
                    answer: `Westernization is the adoption of Western culture, particularly in the areas of technology, industry, and social organization.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2f',
                    question: `2(f). Write the types of culture with examples.`,
                    answer: `Culture can be categorized into **material culture** (e.g., tools, technology) and **non-material culture** (e.g., beliefs, values, norms).`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2g',
                    question: `2(g). Mention any two merits of ‘Green Revolution’.`,
                    answer: `Two merits of the Green Revolution are increased **food production** and **improved agricultural efficiency**.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2h',
                    question: `2(h). Write two impacts of Industrialization.`,
                    answer: `Two impacts of industrialization are **urbanization** and **economic growth**.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2i',
                    question: `2(i). Define feminism.`,
                    answer: `Feminism is a range of social theories, political movements, and moral philosophies mostly dedicated to defining, establishing, and achieving the political, economic, personal, and social equality of the sexes.`,
                    marks: '2',
                    options: []
                }
            
            ]
        ,
            'section-3': [
                
                {
                    id: 'q3a',
                    question: `3(a). Write a note on population policy in India.`,
                    answer: `India's population policies aim to control population growth through family planning programs and promoting awareness of birth control methods.  Specific policies and their effectiveness vary over time.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q3b',
                    question: `3(b). Mention four causes of change in the caste system.`,
                    answer: `Four causes of change in the caste system are urbanization, industrialization, education, and constitutional provisions against caste discrimination.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q3c',
                    question: `3(c). Write a short note on the ‘Struggle of the Differently-abled’.`,
                    answer: `The struggle of the differently-abled focuses on achieving equal rights, accessibility, and social inclusion.  This involves advocating for policy changes and challenging societal attitudes.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q3d',
                    question: `3(d). Discuss Regionalism in the Indian context.`,
                    answer: `Regionalism in India refers to the assertion of regional identities and interests, sometimes leading to political and social movements advocating for greater autonomy or resources for specific regions.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q3e',
                    question: `3(e). Write the differences between culture and civilization.`,
                    answer: `Culture encompasses the shared beliefs, values, and practices of a group, while civilization refers to a more advanced stage of societal development, often associated with urban life and complex social structures.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q3f',
                    question: `3(f). Write four functions of Panchayat.`,
                    answer: `Four functions of Panchayats include local governance, dispute resolution, development planning, and implementation of government schemes at the village level.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q3g',
                    question: `3(g). Mention four characteristics of Industrialization.`,
                    answer: `Four characteristics of industrialization are the growth of factories, mass production, urbanization, and technological advancements.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q3h',
                    question: `3(h). Write any four characteristics of Social Movements.`,
                    answer: `Four characteristics of social movements are collective action, shared goals, organized efforts, and attempts to influence social change.`,
                    marks: '3',
                    options: []
                }
            
            ]
        ,
            'section-4': [
                
                {
                    id: 'q4a',
                    question: `4(a). Write a note on the Social Movement of Backward Classes in India.`,
                    answer: `The social movement of backward classes in India aims to address caste-based discrimination and inequality through political mobilization and advocacy for social justice and affirmative action.`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q4b',
                    question: `4(b). What are the main problems of Ethnic Identity? Explain.`,
                    answer: `Problems associated with ethnic identity include discrimination, conflict, and the potential for violence based on perceived differences between groups.`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q4c',
                    question: `4(c). Define family as a Social Institution. Discuss the types of family.`,
                    answer: `A family is a social institution that provides for the basic needs of its members and plays a crucial role in socialization.  Types of families include nuclear, extended, joint, and single-parent families.`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q4d',
                    question: `4(d). What are the roles of population in a changing society? Discuss.`,
                    answer: `Population plays a significant role in a changing society by influencing resource availability, economic growth, social structures, and environmental sustainability.`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q4e',
                    question: `4(e). What is meant by Dalit Movement? What are the consequences of the Dalit Movement?`,
                    answer: `The Dalit movement is a social and political movement advocating for the rights and empowerment of Dalits (formerly known as 'untouchables').  Consequences include increased awareness of caste discrimination and efforts towards social justice.`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q4f',
                    question: `4(f). Discuss the birth and development of cinema as a mass media.`,
                    answer: `Cinema's development involved technological advancements and its evolution into a powerful medium for entertainment, information dissemination, and social influence.`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q4g',
                    question: `4(g). Discuss the relationship between the changes in demographic structure and social change.`,
                    answer: `Changes in demographic structure, such as population growth, age distribution, and migration patterns, significantly impact social structures, resource allocation, and economic development.`,
                    marks: '6',
                    options: []
                }
            
            ]
        ,
            'section-5': [
                
                {
                    id: 'q5a',
                    question: `5(a). What do you understand by rural society? What are the types of rural society? Discuss the changing pattern of rural society in India.`,
                    answer: `Rural society is characterized by agricultural practices, close-knit communities, and traditional social structures. Types vary based on factors like economic activity and social organization.  In India, rural society is undergoing changes due to factors like modernization, migration, and access to technology.`,
                    marks: '8',
                    options: []
                }
            ,
                {
                    id: 'q5b',
                    question: `5(b). How does the caste system create social exclusion? Discuss with examples.`,
                    answer: `The caste system creates social exclusion through discriminatory practices based on birth, leading to unequal access to resources, opportunities, and social interaction.  Examples include restrictions on inter-caste marriage and occupational segregation.`,
                    marks: '8',
                    options: []
                }
            ,
                {
                    id: 'q5c',
                    question: `5(c). Write an essay on ‘The Struggle for Women’s Equality and Rights’. Give your own view.`,
                    answer: `The struggle for women's equality and rights is a long-standing movement addressing gender inequality in various aspects of life.  This involves advocating for equal opportunities, challenging patriarchal norms, and promoting gender justice.  (Student's own view should be included here).`,
                    marks: '8',
                    options: []
                }
            ,
                {
                    id: 'q5d',
                    question: `5(d). Discuss the changes brought to the Indian Industry due to the impact of Globalization and Liberalization.`,
                    answer: `Globalization and liberalization have led to significant changes in Indian industry, including increased foreign investment, greater competition, and the integration of the Indian economy into the global market.`,
                    marks: '8',
                    options: []
                }
            ,
                {
                    id: 'q5e',
                    question: `5(e). What is Sanskritization? Discuss elaborately the impact of Sanskritization in Indian Society.`,
                    answer: `Sanskritization is a process by which lower castes adopt the customs, rituals, and practices of the upper castes to gain higher social status.  Its impact on Indian society includes social mobility, cultural change, and the blurring of caste lines.`,
                    marks: '8',
                    options: []
                }
            
            ]
        ,
            'section-6-(old-course)': [
                
                {
                    id: 'q6a',
                    question: `6(a). What is secularism? What are the characteristics of a secular society?`,
                    answer: `Secularism is the principle of separation of religion from the state.  Characteristics of a secular society include freedom of religion, equal treatment of all religions, and the absence of state-sponsored religion.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q6b',
                    question: `6(b). Mention the merits and demerits of democracy.`,
                    answer: `Merits of democracy include citizen participation, accountability of government, and protection of rights. Demerits can include inefficiency, potential for corruption, and the influence of special interests.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q6c',
                    question: `6(c). Name five newspapers which are published in India.`,
                    answer: `This requires listing five Indian newspapers.  Examples include The Hindu, The Times of India, Indian Express, Hindustan Times, and The Tribune.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q6d',
                    question: `6(d). Write a short note on the ‘Adivasi Struggles’.`,
                    answer: `Adivasi struggles focus on the rights and self-determination of indigenous communities in India, addressing issues of land rights, cultural preservation, and social justice.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q6e',
                    question: `6(e). Write some important characteristics of Communalism.`,
                    answer: `Characteristics of communalism include religious intolerance, prejudice, discrimination, and the potential for inter-religious conflict.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q6f',
                    question: `6(f). Write five characteristics of Tribal society.`,
                    answer: `Five characteristics of tribal societies can include close-knit communities, traditional social structures, dependence on natural resources, strong kinship ties, and unique cultural practices.`,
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
          <h1>Sociology PYQ Solutions - 2024</h1>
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
            key='Section 1'
            className={activeSection === 'section-1' ? 'active' : ''}
            onClick={() => setActiveSection('section-1')}
          >
            Section 1
          </button>
          
          <button
            key='Section 2'
            className={activeSection === 'section-2' ? 'active' : ''}
            onClick={() => setActiveSection('section-2')}
          >
            Section 2
          </button>
          
          <button
            key='Section 3'
            className={activeSection === 'section-3' ? 'active' : ''}
            onClick={() => setActiveSection('section-3')}
          >
            Section 3
          </button>
          
          <button
            key='Section 4'
            className={activeSection === 'section-4' ? 'active' : ''}
            onClick={() => setActiveSection('section-4')}
          >
            Section 4
          </button>
          
          <button
            key='Section 5'
            className={activeSection === 'section-5' ? 'active' : ''}
            onClick={() => setActiveSection('section-5')}
          >
            Section 5
          </button>
          
          <button
            key='Section 6 (Old Course)'
            className={activeSection === 'section-6-(old-course)' ? 'active' : ''}
            onClick={() => setActiveSection('section-6-(old-course)')}
          >
            Section 6 (Old Course)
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

export default ExamSolutions2412socio;
