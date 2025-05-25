import React, { useState } from 'react';

const ExamSolutions = () => {
  const [expandedQuestions, setExpandedQuestions] = useState({});
  const [activeSection, setActiveSection] = useState('part-a-(contemporary-world-politics)');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleQuestion = (questionId) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const toggleAllQuestions = (expand) => {
    const allQuestionIds = ['q1a','q1b','q1c','q1d','q1e','q1f','q1g','q1h','q1i','q1j','q2a','q2a_alt','q2b','q2c','q2d','q2e','q2f','q2f_alt','q3a','q3a_alt','q3a_alt2','q3b','q3c','q3d','q4a','q4a_alt','q4b','q4c','q5a','q5b','q5c','q5d','q5e','q5f','q5g','q5h','q5i','q5j','q6a','q6b','q6c','q6d','q6e','q6e_alt','q6f','q6f_alt','q7a','q7a_alt','q7a_alt2','q7b','q7c','q7c_alt','q7d','q7d_alt','q8a','q8b','q8c','q8c_alt','q9a','q9a_alt','q9b','q9c','q9c_alt','q10a','q10b','q10b_alt','q10c'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    
            'part-a-(contemporary-world-politics)': [
                
                {
                    id: 'q1a',
                    question: `1(a). When did India begin economic reforms?`,
                    answer: `India began its economic reforms in 1991.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1b',
                    question: `1(b). What is the name of the common currency of the European Union?`,
                    answer: `The common currency of the European Union is the Euro.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1c',
                    question: `1(c). Write any one threat to human security.`,
                    answer: `One threat to human security is terrorism.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1d',
                    question: `1(d). What is the full form of SAARC?`,
                    answer: `The full form of SAARC is South Asian Association for Regional Cooperation.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1e',
                    question: `1(e). Which day is celebrated as World Environment Day?`,
                    answer: `World Environment Day is celebrated on June 5th.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1f',
                    question: `1(f). Which Earth Summit made the environment an important issue in World Politics?`,
                    answer: `The 1992 Earth Summit in Rio de Janeiro made the environment an important issue in world politics.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1g',
                    question: `1(g). When was the ASEAN Regional Forum established?`,
                    answer: `The ASEAN Regional Forum was established in 1994.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1h',
                    question: `1(h). How many countries signed the UN Charter when it was formed?`,
                    answer: `51 countries signed the UN Charter when it was formed.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1i',
                    question: `1(i). When was the United Nations Organisation (U.N.O.) established?`,
                    answer: `The United Nations Organisation (UNO) was established on October 24, 1945.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1j',
                    question: `1(j). China adopted an ‘Open Door Policy’. Write yes or no.`,
                    answer: `Yes`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q2a',
                    question: `2(a). Who was the first Secretary-General of U.N.O.? Where is the Head-quarters of U.N.O.?`,
                    answer: `Trygve Lie was the first Secretary-General of the UNO. The headquarters of the UNO is in New York City.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2a_alt',
                    question: `2(a). Name two NGOs which are concerned with the Protection of Human Rights all over the world.`,
                    answer: `Two NGOs concerned with the protection of human rights are Amnesty International and Human Rights Watch.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2b',
                    question: `2(b). Write two differences between migrants and refugees.`,
                    answer: `Migrants choose to move for economic opportunities or other reasons, while refugees are forced to flee their homes due to war, persecution, or natural disasters. Migrants often have more resources and support networks than refugees.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2c',
                    question: `2(c). Which two countries signed the Farakka Treaty?`,
                    answer: `India and Bangladesh signed the Farakka Treaty.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2d',
                    question: `2(d). What do you mean by environmental awareness?`,
                    answer: `Environmental awareness refers to understanding the fragility of the environment and the importance of protecting it.  It involves recognizing the impact of human activities on the environment and taking action to mitigate negative consequences.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2e',
                    question: `2(e). Name any two member-states of ASEAN.`,
                    answer: `Two member-states of ASEAN are Indonesia and Thailand.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2f',
                    question: `2(f). Write the name of two countries which emerged after Soviet disintegration.`,
                    answer: `Two countries that emerged after the Soviet disintegration are Ukraine and Kazakhstan.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2f_alt',
                    question: `2(f). What is meant by the Second World?`,
                    answer: `The Second World refers to the former Soviet Union and its satellite states during the Cold War.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q3a',
                    question: `3(a). Discuss the effects of globalisation in underdeveloped nations.`,
                    answer: `Globalization has had mixed effects on underdeveloped nations.  While it has led to increased foreign investment and economic growth in some sectors, it has also led to increased competition, exploitation of labor, and environmental degradation in others.  It can exacerbate existing inequalities.`,
                    marks: '4',
                    options: []
                }
            ,
                {
                    id: 'q3a_alt',
                    question: `3(a). What is meant by ‘Global Commons’? Suggest two steps for the protection of Global Commons.`,
                    answer: `Global commons are resources shared by all countries, such as the atmosphere, oceans, and Antarctica. Two steps for their protection are international cooperation on environmental regulations and sustainable resource management.`,
                    marks: '4',
                    options: []
                }
            ,
                {
                    id: 'q3a_alt2',
                    question: `3(a). Discuss the causes of environmental pollution.`,
                    answer: `Causes of environmental pollution include industrial emissions, deforestation, burning of fossil fuels, and improper waste disposal.`,
                    marks: '4',
                    options: []
                }
            ,
                {
                    id: 'q3b',
                    question: `3(b). What are the functions of the Security Council?`,
                    answer: `The Security Council's main functions are maintaining international peace and security, investigating disputes, imposing sanctions, and authorizing peacekeeping operations.`,
                    marks: '4',
                    options: []
                }
            ,
                {
                    id: 'q3c',
                    question: `3(c). Explain the causes for the disintegration of the Soviet Union.`,
                    answer: `The disintegration of the Soviet Union was caused by a combination of factors, including economic stagnation, political repression, and the rise of nationalist movements within the constituent republics.`,
                    marks: '4',
                    options: []
                }
            ,
                {
                    id: 'q3d',
                    question: `3(d). Write briefly about the components of India’s security strategy.`,
                    answer: `India's security strategy includes military strength, diplomatic engagement, economic development, and internal security measures.`,
                    marks: '4',
                    options: []
                }
            ,
                {
                    id: 'q4a',
                    question: `4(a). Discuss the importance and relevance of SAARC.`,
                    answer: `SAARC's importance lies in promoting regional cooperation on economic, social, and cultural issues among South Asian nations.  Its relevance is challenged by political tensions and disagreements between member states.`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q4a_alt',
                    question: `4(a). Write a note on India-Pakistan relations.`,
                    answer: `India-Pakistan relations have been characterized by periods of cooperation and conflict, largely centered on the Kashmir dispute.  There have been attempts at dialogue and peace initiatives, but significant challenges remain.`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q4b',
                    question: `4(b). What are the main pillars of ASEAN? Discuss elaborately.`,
                    answer: `The main pillars of ASEAN are political and security cooperation, economic cooperation, and socio-cultural cooperation.  These pillars aim to promote regional stability, economic growth, and social development among Southeast Asian nations.`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q4c',
                    question: `4(c). Discuss China’s role in World Politics.`,
                    answer: `China plays a significant role in world politics as a major economic power and a permanent member of the UN Security Council.  Its influence is growing in various international forums and regional organizations.`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q5a',
                    question: `5(a). Name a major project that was included in the First Five Year Plan.`,
                    answer: `A major project in the First Five Year Plan was the Bhakra Nangal Dam project.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q5b',
                    question: `5(b). In which year did the era of coalition government begin at the centre?`,
                    answer: `The era of coalition governments at the center began in 1989.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q5c',
                    question: `5(c). At present, which institution has replaced the Planning Commission of India?`,
                    answer: `NITI Aayog has replaced the Planning Commission of India.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q5d',
                    question: `5(d). Which party led the National Democratic Alliance?`,
                    answer: `The Bharatiya Janata Party (BJP) led the National Democratic Alliance.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q5e',
                    question: `5(e). Under which government was the Mandal Commission appointed?`,
                    answer: `The Mandal Commission was appointed under the Janata Party government.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q5f',
                    question: `5(f). In which year was the state of Nagaland created?`,
                    answer: `The state of Nagaland was created in 1963.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q5g',
                    question: `5(g). The Simla Agreement was signed between India and _______ (Fill in the blank).`,
                    answer: `Pakistan`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q5h',
                    question: `5(h). In which year was internal emergency declared for the first time in India?`,
                    answer: `Internal emergency was declared for the first time in India in 1975.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q5i',
                    question: `5(i). In which year was the State Reorganisation Commission formed?`,
                    answer: `The State Reorganisation Commission was formed in 1953.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q5j',
                    question: `5(j). Name the Agreement signed between Lal Bahadur Shastri and General Ayub Khan in 1966.`,
                    answer: `The Tashkent Agreement was signed between Lal Bahadur Shastri and General Ayub Khan in 1966.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q6a',
                    question: `6(a). Write a short note on ‘Privy Purses’.`,
                    answer: `Privy purses were annual payments made to former princely rulers after the integration of princely states into India. They were abolished in 1971.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q6b',
                    question: `6(b). Mention two causes for the rise of communalism.`,
                    answer: `Two causes for the rise of communalism are political mobilization along religious lines and economic competition between religious groups.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q6c',
                    question: `6(c). What is ‘Grand Alliance’ in the context of Indian politics?`,
                    answer: `A Grand Alliance in Indian politics refers to a broad coalition of opposition parties formed to challenge the ruling party.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q6d',
                    question: `6(d). Write two features of the New Economic Policy.`,
                    answer: `Two features of the New Economic Policy are liberalization and privatization.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q6e',
                    question: `6(e). When was the Election Commission of India formed? Who was the first Chief Election Commissioner?`,
                    answer: `The Election Commission of India was formed in 1950. Sukumar Sen was the first Chief Election Commissioner.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q6e_alt',
                    question: `6(e). Mention any two ideologies of the Bharatiya Jana Sangha.`,
                    answer: `Two ideologies of the Bharatiya Jana Sangha were Hindutva and integral humanism.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q6f',
                    question: `6(f). Mention two solutions to the problem of regionalism.`,
                    answer: `Two solutions to the problem of regionalism are balanced regional development and strengthening of federal institutions.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q6f_alt',
                    question: `6(f). Write two causes of the emergence of regionalism.`,
                    answer: `Two causes for the emergence of regionalism are regional disparities in development and the assertion of regional identities.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q7a',
                    question: `7(a). Discuss the role of the opposition party in India.`,
                    answer: `The opposition party in India plays a crucial role in holding the government accountable, providing alternative policies, and representing diverse viewpoints.`,
                    marks: '4',
                    options: []
                }
            ,
                {
                    id: 'q7a_alt',
                    question: `7(a). Why did the leaders of the Freedom Movement emphasize the principle of secularism?`,
                    answer: `Leaders of the freedom movement emphasized secularism to ensure religious tolerance and harmony in a diverse nation.`,
                    marks: '4',
                    options: []
                }
            ,
                {
                    id: 'q7a_alt2',
                    question: `7(a). Explain the consequences of the partition of India.`,
                    answer: `The partition of India resulted in widespread violence, displacement, and the creation of two separate nations, India and Pakistan.`,
                    marks: '4',
                    options: []
                }
            ,
                {
                    id: 'q7b',
                    question: `7(b). Discuss the causes of the Congress defeat in 1977.`,
                    answer: `The Congress defeat in 1977 was due to factors such as the unpopularity of the Emergency, economic hardship, and the rise of opposition parties.`,
                    marks: '4',
                    options: []
                }
            ,
                {
                    id: 'q7c',
                    question: `7(c). Explain briefly the dominance of the Congress Party in the first three general elections.`,
                    answer: `The Congress Party's dominance in the first three general elections was due to its role in the freedom struggle, its national appeal, and its effective organization.`,
                    marks: '4',
                    options: []
                }
            ,
                {
                    id: 'q7c_alt',
                    question: `7(c). Explain the challenges that India faced after independence.`,
                    answer: `Challenges faced by India after independence included poverty, illiteracy, communalism, and the integration of princely states.`,
                    marks: '4',
                    options: []
                }
            ,
                {
                    id: 'q7d',
                    question: `7(d). What were the British Indian states? How did they differ from Princely states?`,
                    answer: `British Indian states were directly administered by the British government, while princely states were ruled by Indian rulers under British suzerainty.  British Indian states had a more direct British administrative presence.`,
                    marks: '4',
                    options: []
                }
            ,
                {
                    id: 'q7d_alt',
                    question: `7(d). What are the main principles of India’s foreign policy?`,
                    answer: `The main principles of India's foreign policy are non-alignment, peaceful coexistence, and promoting international cooperation.`,
                    marks: '4',
                    options: []
                }
            ,
                {
                    id: 'q8a',
                    question: `8(a). Discuss the main controversies around planned development in the early years of India’s independence.`,
                    answer: `Controversies around planned development in India's early years included debates about the role of the state, the focus on heavy industry, and the distribution of resources.`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q8b',
                    question: `8(b). Discuss India’s relations with neighbouring countries.`,
                    answer: `India's relations with its neighbors are complex and vary depending on the country.  Some relationships are marked by cooperation, while others are characterized by tension and conflict.`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q8c',
                    question: `8(c). Discuss the principles and challenges associated with the partition of the country.`,
                    answer: `The partition of India was based on the principle of religious division, leading to immense human suffering and displacement.  Challenges included managing the refugee crisis, resolving border disputes, and overcoming communal tensions.`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q8c_alt',
                    question: `8(c). What is planning? What is its role in development?`,
                    answer: `Planning is a process of setting goals and devising strategies to achieve them. In development, planning helps allocate resources efficiently and coordinate efforts to achieve national goals.`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q9a',
                    question: `9(a). Briefly describe the goals of the New International Economic Order.`,
                    answer: `The goals of the New International Economic Order (NIEO) were to restructure global economic relations to benefit developing countries, including fairer trade practices and greater control over their resources.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q9a_alt',
                    question: `9(a). Write briefly about the Non-Aligned Movement.`,
                    answer: `The Non-Aligned Movement (NAM) was a group of countries that did not align themselves with either the US or the Soviet Union during the Cold War.  It advocated for peaceful coexistence and independence from superpower influence.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q9b',
                    question: `9(b). What are the different types of hegemony? Give an example of each.`,
                    answer: `Types of hegemony include hard power hegemony (military dominance, e.g., the US after WWII) and soft power hegemony (cultural influence, e.g., the spread of American popular culture).`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q9c',
                    question: `9(c). Discuss briefly the consequences of globalisation.`,
                    answer: `Globalization has led to increased interconnectedness, economic growth, and cultural exchange, but also increased inequality, environmental problems, and economic instability.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q9c_alt',
                    question: `9(c). Do you think that the United Nations Organisation (UNO) is a perfect international organisation? Give reasons.`,
                    answer: `The UNO is not a perfect international organization.  Its effectiveness is limited by the power dynamics between member states, its bureaucratic structure, and its inability to always prevent conflicts.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q10a',
                    question: `10(a). Why did the Narmada Bachao Andolan oppose the dam project in the Narmada valley?`,
                    answer: `The Narmada Bachao Andolan opposed the dam project due to concerns about displacement of communities, environmental damage, and lack of proper rehabilitation measures.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q10b',
                    question: `10(b). What is a Hung Parliament? Discuss the current political situation in India and frequent cases of Hung Parliament.`,
                    answer: `A hung parliament is a situation where no single party wins a majority of seats in an election.  The current political situation in India is characterized by a multi-party system, which has led to several hung parliaments in the past, necessitating coalition governments.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q10b_alt',
                    question: `10(b). Discuss the importance of regional parties in coalition governments.`,
                    answer: `Regional parties play a crucial role in coalition governments in India, often holding the balance of power and influencing policy decisions.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q10c',
                    question: `10(c). Explain briefly the politics and programme of the Bharatiya Janata Party.`,
                    answer: `The Bharatiya Janata Party (BJP) is a right-wing party that promotes Hindutva ideology and focuses on economic development and national security.  Its programs often emphasize Hindu nationalism and cultural conservatism.`,
                    marks: '5',
                    options: []
                }
            
            ]
        ,
            'part-b-(politics-in-india-since-independence)': [
                
            ]
        ,
            'part-c-(for-old-course-students-in-lieu-of-project-works)': [
                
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
          <h1>Political Science PYQ Solutions - 2024</h1>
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
            key='PART-A (Contemporary World Politics)'
            className={activeSection === 'part-a-(contemporary-world-politics)' ? 'active' : ''}
            onClick={() => setActiveSection('part-a-(contemporary-world-politics)')}
          >
            PART-A (Contemporary World Politics)
          </button>
          
          <button
            key='PART-B (Politics in India Since Independence)'
            className={activeSection === 'part-b-(politics-in-india-since-independence)' ? 'active' : ''}
            onClick={() => setActiveSection('part-b-(politics-in-india-since-independence)')}
          >
            PART-B (Politics in India Since Independence)
          </button>
          
          <button
            key='PART-C (For Old Course Students in lieu of Project Works)'
            className={activeSection === 'part-c-(for-old-course-students-in-lieu-of-project-works)' ? 'active' : ''}
            onClick={() => setActiveSection('part-c-(for-old-course-students-in-lieu-of-project-works)')}
          >
            PART-C (For Old Course Students in lieu of Project Works)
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

       .app header {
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

export default ExamSolutions;
