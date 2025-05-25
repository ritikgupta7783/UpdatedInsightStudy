import React, { useState } from 'react';

const ExamSolutions2412eng = () => {
  const [expandedQuestions, setExpandedQuestions] = useState({});
  const [activeSection, setActiveSection] = useState('section-a');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleQuestion = (questionId) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const toggleAllQuestions = (expand) => {
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    
            'section-a': [
                
                {
                    id: 'q1',
                    passage: `A. P. J. Abdul Kalam was a multifaceted personality, a statesman and visionary and above all a good human being. He was a brilliant scientist and modern thinker.`,
                    number: '1(i)',
                    text: `Which of the following traits explain in a single word the many qualities of A. P. J. Abdul Kalam?`,
                    answer: `Exceptional.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q2',
                    passage: `He used to make PowerPoint presentations at conferences and seminars both in India and abroad to discuss that vision. On these, he used to work himself and he was very particular about every word and sentence. He did it during his visits abroad and while meeting dignitaries such as US President George Bush and Pakistan President Pervez Musharraf. When he presented his vision of India’s nuclear energy requirements to Mr. Bush and his vision of a joint fight India and Pakistan could wage against poverty, the respective Presidents commented that they had to become scientists to understand the presentation. You can’t think of any other President of a country who would have done that.`,
                    number: '1(ii)',
                    text: `What was so special about A. P. J. Abdul Kalam that no other president could do?`,
                    answer: `A. P. J. Abdul Kalam's unique characteristic was his deep scientific understanding and ability to communicate complex scientific concepts effectively to world leaders.  Unlike other presidents, he personally crafted detailed PowerPoint presentations on India's nuclear energy needs and Indo-Pak collaborations, showcasing his scientific expertise and making even US President George Bush and Pakistan President Pervez Musharraf comment on their need for scientific knowledge to fully grasp his vision.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    passage: `He was adored by children as he would give them easy-to-digest messages.`,
                    number: '1(iii)',
                    text: `Which of the qualities made him loved by children?`,
                    answer: `His ability to convey messages in a simple and easily understandable manner made him beloved by children.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    passage: `During his presidency he was always comfortable, except on two occasions, when his unease was visible. When he had to give his consent to the Office of Profit Bill, 2006 after it was sent for the second time by the Parliament, and when he had to approve the ordinance on Disqualification of Elected Representatives in 2004 as it was sent to him by the Cabinet for a second time.`,
                    number: '1(iv)',
                    text: `What were the bills not passed by A. P. J. Abdul Kalam initially?`,
                    answer: `The Office of Profit Bill, 2006, and the ordinance on Disqualification of Elected Representatives in 2004.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    passage: `He had a mission to meet 10 lakh students and interact with them. He completed this when he left Rashtrapati Bhavan. He continued with this till his last breath.`,
                    number: '1(v)',
                    text: `What was his mission?`,
                    answer: `His mission was to interact with and inspire 10 lakh students.  This was a personal commitment he continued until his death.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    passage: `He came from a modest background, but educated himself and worked hard to rise to the top.`,
                    number: '1(vi)',
                    text: `What is the antonym of ‘modest’?`,
                    answer: `Ostentatious.`,
                    marks: '1',
                    type: 'short'
                }
            
            ]
        ,
            'section-b': [
                
                {
                    id: 'q7',
                    
                    number: '2',
                    text: `As the Secretary of Debate in Mayong Anchalik College, write a notice for the students interested in participating in the Inter-College Debate Competition to be held shortly. Mention the deadline of registration, the topic and sign yourself as Juktiman/Juktimoni. (Word limit 50 words)`,
                    answer: `NOTICE

Inter-College Debate Competition!  Mayong Anchalik College will be participating in an Inter-College Debate Competition.  Topic:  [Insert Topic Here].  Register your interest by [Date] with [Place/Person].  Juktiman/Juktimoni, Debate Secretary.`,
                    marks: '5',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '2 OR',
                    text: `You are Barun/Birina who had lost a file folder containing important documents in a bus going towards Lumding. Get an advertisement published in the classified page and promise the finder a reward.`,
                    answer: `LOST:  A file folder containing important documents was lost on a bus travelling towards Lumding.  The folder is brown and contains personal and financial papers.  A reward is offered to the finder. Please contact Barun/Birina at [Phone Number] or [Email Address].`,
                    marks: '5',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '3',
                    text: `You are Roshan/Rohini, the General Secretary of Merryland Public School, Tezpur. Your school joined a campaign organized by various agencies of your city to create awareness among people to conserve water. Write a report in 100-125 words highlighting the activities such as rainwater harvesting etc.`,
                    answer: `Merryland Public School, Tezpur, actively participated in the city-wide water conservation campaign.  Our initiatives focused on practical, sustainable solutions aligned with NCERT's emphasis on environmental responsibility. We implemented rainwater harvesting, constructing rooftop collection systems to recharge groundwater, mirroring the textbook's explanation of this crucial technique.  Students actively participated in creating awareness posters highlighting the importance of water conservation, reflecting the NCERT's focus on community engagement.  We organized workshops demonstrating water-efficient gardening techniques, emphasizing the responsible use of resources as taught in our environmental studies curriculum.  Furthermore, we conducted a school-wide pledge campaign promoting mindful water usage, aligning with the NCERT's promotion of responsible citizenship.  These activities significantly contributed to raising awareness and promoting water conservation within our school and the wider community.`,
                    marks: '10',
                    type: 'long'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '3 OR',
                    text: `Your school has organized an exhibition-cum-sale of the items made by students in their work experience classes. You had an excellent and overwhelming response from the parents and the visitors. The proceeds of the sale have been donated by your school in a function to Helpline India, an organization supporting the cause of orphans. Make a report of the same in 100-125 words to be published in your school magazine.`,
                    answer: `Our school recently held a successful exhibition-cum-sale showcasing the diverse handicrafts created by students during work experience classes.  The event received an overwhelming response from parents and visitors, exceeding all expectations.  The vibrant display of student talent, ranging from meticulously crafted pottery to innovative textile designs, highlighted the practical skills acquired through the curriculum.  The proceeds from the sale, a significant sum reflecting the community's generous support, were donated to Helpline India, a reputable organization dedicated to supporting orphans. This charitable contribution underscores our school's commitment to social responsibility and instilling values of empathy and community service in our students, aligning perfectly with the NCERT's emphasis on holistic development. The event served as a powerful demonstration of the practical application of classroom learning and the positive impact students can have on society.  The experience fostered teamwork, entrepreneurial skills, and a sense of civic duty, enriching the learning experience beyond the classroom.`,
                    marks: '10',
                    type: 'long'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '4',
                    text: `Regional Baghdevi College, Sipajhar has published the advertisement for the post of Music Teacher. As Shahnawaz/Shahnaz Siddiqui from Naobaicha, write an application, along with your detailed resume, to the Managing Director of the school.`,
                    answer: `To the Managing Director,
Regional Baghdevi College, Sipajhar.

Sir/Madam,

I am writing to express my keen interest in the Music Teacher position advertised by your esteemed institution.  As Shahnawaz/Shahnaz Siddiqui, residing at Naobaicha, I possess a profound passion for music and extensive experience in teaching various musical forms.  My resume, attached herewith, provides detailed information on my qualifications and accomplishments.  I am confident that my skills and dedication align perfectly with the requirements of this role and I am eager to contribute to the enriching musical environment of Regional Baghdevi College.  I am available for an interview at your earliest convenience.

Thank you for your time and consideration.

Sincerely,

Shahnawaz/Shahnaz Siddiqui


**Resume:**

**Name:** Shahnawaz/Shahnaz Siddiqui
**Address:** Naobaicha
**Contact:** [Insert Phone Number]  [Insert Email Address]

**Objective:** To secure the position of Music Teacher at Regional Baghdevi College, Sipajhar, and contribute to the development of students' musical talents.

**Education:**

* [Insert Degree/Diploma in Music, specifying institution and year of completion] –  [Mention specialization, e.g., Hindustani Classical Vocal, Western Classical Piano etc.]
* [Insert any other relevant qualifications, e.g., B.A. with Music, etc.]

**Experience:**

* [Insert details of any teaching experience, including the name of the institution, duration, and responsibilities.  If no formal teaching experience, mention any relevant experience like performing, conducting workshops etc.]  For example:  "Taught music to children aged 8-12 at [Institution Name] for two years, focusing on foundational music theory and practical application."

**Skills:**

* Proficient in [List musical instruments played and vocal styles]
* Expertise in music theory, including [Mention specific areas like solfege, harmony, rhythm etc.]
* Experienced in curriculum development and lesson planning
* Excellent communication and interpersonal skills
* Ability to create a positive and engaging learning environment


**References:** Available upon request.`,
                    marks: '10',
                    type: 'long'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '4 OR',
                    text: `As a conscious citizen, you have observed a gradual loss of focus and concentration among the selfie-freak youngsters. Write a letter to the Editor of a local daily showing your concern over the issue and recommend some measures to curb the e-addiction.`,
                    answer: `To the Editor,

I am writing to express my deep concern regarding the increasing trend of selfie-obsession among youngsters, leading to a significant loss of focus and concentration. This issue, directly impacting their academic performance and overall well-being, needs immediate attention.  This phenomenon aligns with the NCERT's discussions on the impact of technology and media on adolescent development, highlighting the potential for addiction and its detrimental effects on cognitive functions.  The constant pursuit of the perfect selfie, fueled by social media validation, is diverting their attention from studies and other crucial life skills.  This excessive engagement with technology, as explained in NCERT texts on psychology and sociology, can lead to a decline in real-world interactions, hindering social and emotional development.

The consequences are alarming.  We see a decline in academic performance, increased anxiety and depression, and a growing disconnect from reality.  The NCERT emphasizes the importance of balanced lifestyle and healthy coping mechanisms for adolescents.  The current situation clearly deviates from this ideal.

To curb this e-addiction, a multi-pronged approach is necessary.  Firstly, schools and parents need to promote digital literacy and responsible technology use.  This includes educating youngsters about the potential harms of excessive social media usage and encouraging balanced engagement with technology.  Secondly, creating awareness campaigns highlighting the importance of real-life interactions and activities can help shift the focus away from the virtual world.  The NCERT's emphasis on holistic development necessitates a balanced approach to learning and leisure.  Thirdly, encouraging participation in extracurricular activities and sports can provide healthy alternatives and promote physical and mental well-being.  Finally, seeking professional help for those already struggling with e-addiction is crucial.  This could involve counselling and therapy, as discussed in NCERT's chapters on mental health.  By adopting these measures, we can help our youngsters break free from the shackles of selfie-obsession and lead healthier, more fulfilling lives.`,
                    marks: '10',
                    type: 'long'
                }
            
            ]
        ,
            'section-c': [
                
                {
                    id: 'q13',
                    
                    number: '5',
                    text: `Change the form of the narration of any two of the following sentences:`,
                    answer: `(a)  He said, "I am going to the market."  (Direct Speech)  Changed to Indirect Speech: He said that he was going to the market.

(b) She exclaimed, "What a beautiful flower!" (Direct Speech) Changed to Indirect Speech: She exclaimed that it was a beautiful flower.`,
                    marks: '1x2=2',
                    type: 'short'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '6',
                    text: `Change the voice of any three of the following sentences:`,
                    answer: `(a)  The dog chased the cat.  (Active) → The cat was chased by the dog. (Passive)

(b)  She is writing a letter. (Active) → A letter is being written by her. (Passive)

(c) They had eaten the cake. (Active) → The cake had been eaten by them. (Passive)`,
                    marks: '1x3=3',
                    type: 'short'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '7',
                    text: `Rewrite any five of the following sentences using the verbs given in brackets in their correct forms:`,
                    answer: `Please provide the five sentences and the verbs in brackets.  I need that information to answer the question.`,
                    marks: '1x5=5',
                    type: 'short'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '8',
                    text: `Rewrite any four of the following sentences filling in the blanks with appropriate prepositions:`,
                    answer: `1. The book is ______ the table. (on)

2.  She walked ______ the park. (through)

3. He is sitting ______ his chair. (in)

4. The bird flew ______ the tree. (over)`,
                    marks: '1x4=4',
                    type: 'short'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '9',
                    text: `Rewrite any four of the following sentences as directed:`,
                    answer: `Please provide the four sentences that need to be rewritten.  I need the sentences to be able to answer the question.`,
                    marks: '1x4=4',
                    type: 'short'
                }
            
            ]
        ,
            'section-d': [
                
                {
                    id: 'q18',
                    passage: `And such too is the grandeur of the dooms
We have imagined for the mighty dead;
All lovely tales that we have heard or read;
An endless fountain of immortal drink,
Pouring unto us from the heaven’s brink.`,
                    number: '10(a)',
                    text: `Read one of the following extracts and answer the questions that follow:`,
                    answer: `The extract speaks of the imagined grandeur associated with the death of the mighty.  The "lovely tales" and the imagery of an "endless fountain of immortal drink" pouring from "heaven’s brink" represent the romanticized and idealized notions surrounding death, particularly of significant figures. This reflects a human tendency to create narratives that transcend the reality of mortality, offering solace and a sense of continuity beyond death.  The "dooms" mentioned are not presented as bleak or negative, but rather as part of a larger, awe-inspiring narrative.  The poem suggests that these imagined narratives, passed down through stories and literature, provide a source of inspiration and comfort, a kind of immortal legacy.`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q19',
                    passage: `The little old house was out with a little new shed
In front at the edge of the road where the traffic sped,
A roadside stand that too pathetically pled,
It would not be fair to say for a dole of bread,
But for some of the money, the cash, whose flow supports
The flower of cities from sinking and withering faint.`,
                    number: '10(b)',
                    text: `Read one of the following extracts and answer the questions that follow:`,
                    answer: `The poem depicts a dilapidated roadside stand, juxtaposed against the fast-paced urban life.  The stand's plea isn't explicitly for food ("a dole of bread"), but for money – the "cash, whose flow supports / The flower of cities from sinking and withering faint." This highlights the economic interdependence between rural and urban areas. The stand, representing rural producers, contributes to the urban economy, even though it's struggling itself.  The contrast between the "little old house" and the "traffic sped" emphasizes the disparity and vulnerability of the rural economy in the face of rapid urbanization and industrialization.  The poem subtly critiques the urban disregard for the rural contribution to its sustenance.`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '11',
                    text: `Answer any three of the following questions in 30-40 words:`,
                    answer: `Please provide the three questions for which you want NCERT-centric answers.  I need the questions to be able to answer them.`,
                    marks: '2x3=6',
                    type: 'short'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '12',
                    text: `Answer any five of the following questions:`,
                    answer: `Please provide the five questions to be answered.  I need the questions to generate NCERT-centric answers.`,
                    marks: '1x5=5',
                    type: 'short'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '13',
                    text: `Answer any five in 30-40 words:`,
                    answer: `Please provide the questions for which you want NCERT-centric answers.  I need the questions to be able to answer them.`,
                    marks: '2x5=10',
                    type: 'short'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '14',
                    text: `Answer any one of the following questions in 80-100 words:`,
                    answer: `Please provide the question for which you want an NCERT-centric answer.  I need the question text to be able to generate a response.`,
                    marks: '5x1=5',
                    type: 'long'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '15',
                    text: `Answer any one of the following questions in 125-150 words:`,
                    answer: `Please provide the question.  I need the question to generate an NCERT-centric answer.`,
                    marks: '7x1=7',
                    type: 'long'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '16',
                    text: `Answer any four of the following questions in 30-40 words:`,
                    answer: `Please provide the four questions for which you need NCERT-centric answers.  I need the questions to be able to generate the answers.`,
                    marks: '2x4=8',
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
      <div className="container">
        <header>
          <h1>English PYQ Solutions - 2024</h1>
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
            key='Section-A'
            className={activeSection === 'section-a' ? 'active' : ''}
            onClick={() => setActiveSection('section-a')}
          >
            Section-A
          </button>
          
          <button
            key='Section-B'
            className={activeSection === 'section-b' ? 'active' : ''}
            onClick={() => setActiveSection('section-b')}
          >
            Section-B
          </button>
          
          <button
            key='Section-C'
            className={activeSection === 'section-c' ? 'active' : ''}
            onClick={() => setActiveSection('section-c')}
          >
            Section-C
          </button>
          
          <button
            key='Section-D'
            className={activeSection === 'section-d' ? 'active' : ''}
            onClick={() => setActiveSection('section-d')}
          >
            Section-D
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

export default ExamSolutions2412eng;
