import React, { useState } from 'react';

const ExamSolutions2412business = () => {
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
    const allQuestionIds = ['q1a','q1b','q1c','q1d','q1e','q1f','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q23alt','q24','q24alt','q25','q25alt','q19old','q20old','q21old','q22old','q23old','q24old'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    
            'section-a': [
                
                {
                    id: 'q1a',
                    question: `1(a). At what level of management does a managing director work?`,
                    answer: `A Managing Director works at the **top level of management**.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1b',
                    question: `1(b). What is meant by fatigue?`,
                    answer: `Fatigue refers to the state of physical and mental tiredness resulting from prolonged exertion or stress.  It reduces efficiency and productivity.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1c',
                    question: `1(c). What is policy? Give an example of policy.`,
                    answer: `A policy is a predetermined course of action that guides decision-making within an organization.  It provides a framework for consistent action.  
Example: A company might have a policy of promoting from within whenever possible.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q1d',
                    question: `1(d). What is meant by money supply in the economy?`,
                    answer: `Money supply refers to the total amount of money circulating in an economy at a given time. This includes currency in circulation and demand deposits held by commercial banks.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1e',
                    question: `1(e). Responsibilities flow upward/downward. (Choose the correct word)`,
                    answer: `Downward`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1f',
                    question: `1(f). Selection is a ______ process.`,
                    answer: `Selection is a **systematic** process.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q2',
                    question: `2. What is the significance of dividend decision?`,
                    answer: `The dividend decision is significant because it affects the company's profitability, investor relations, and future investment opportunities.  A high dividend payout might attract investors but reduce funds for reinvestment. Conversely, a low payout might signal future growth potential but disappoint investors seeking immediate returns.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q3',
                    question: `3. What is trademark?`,
                    answer: `A trademark is a symbol, design, or phrase legally registered to represent a company or product, preventing others from using it without permission.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q4',
                    question: `4. Write two significances of packaging.`,
                    answer: `Two significances of packaging are:
1. **Product Protection:** Packaging protects the product from damage during transportation and storage.
2. **Marketing and Promotion:** Attractive packaging can enhance product appeal and brand recognition.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q5',
                    question: `5. Write two responsibilities of a consumer to safeguard his interest.`,
                    answer: `Two responsibilities of a consumer are:
1. **Being aware of consumer rights:** Consumers should be aware of their rights and how to exercise them.
2. **Filing complaints:** Consumers should file complaints against unfair trade practices or defective products.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q6',
                    question: `6. What is deviation in controlling?`,
                    answer: `In controlling, deviation refers to the difference between the actual performance and the planned or standard performance.  It indicates whether the organization is on track to achieve its goals.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q7',
                    question: `7. Write three features of formal communication.`,
                    answer: `Three features of formal communication are:
1. **Predefined channels:** Communication follows established routes within the organizational hierarchy.
2. **Written form:** Often documented for record-keeping.
3. **Impersonal:** Focuses on the message rather than personal relationships.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q8',
                    question: `8. Write the features of organizing.`,
                    answer: `Features of organizing include:
1. **Division of work:**  Tasks are divided among individuals and departments.
2. **Delegation of authority:** Authority is delegated to individuals to perform tasks.
3. **Establishing relationships:** Clear reporting relationships are established to ensure coordination.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q9',
                    question: `9. Write the elements of planning premises.`,
                    answer: `Elements of planning premises include:
1. **Assumptions:**  Predictions about future conditions that will affect the plan.
2. **Forecasts:**  Projections of future events based on available data.
3. **Constraints:**  Limitations or restrictions that may affect the plan.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q10',
                    question: `10. Write three important socio-cultural factors that affect business.`,
                    answer: `Three socio-cultural factors affecting business are:
1. **Cultural values and beliefs:**  Consumer preferences and buying habits are influenced by cultural norms.
2. **Lifestyle changes:** Shifts in lifestyle can impact demand for certain products or services.
3. **Demographic trends:** Changes in population size, age, and distribution affect market size and composition.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q11',
                    question: `11. Write three differences between ‘time study’ and ‘motion study’.`,
                    answer: `Three differences between time study and motion study are:
1. **Focus:** Time study focuses on the time taken to complete a task, while motion study focuses on the movements involved.
2. **Objective:** Time study aims to determine the standard time for a task, while motion study aims to eliminate unnecessary movements.
3. **Technique:** Time study uses stopwatches and observation, while motion study uses film cameras and charts.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q12',
                    question: `12. Write three important functions of top-level management.`,
                    answer: `Three important functions of top-level management are:
1. **Setting organizational goals and objectives:** Defining the overall direction of the organization.
2. **Developing strategies:** Creating plans to achieve organizational goals.
3. **Making major decisions:**  Deciding on resource allocation and organizational structure.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q13',
                    question: `13. Write three factors of the primary market.`,
                    answer: `Three factors of the primary market are:
1. **New issue market:**  Where new securities are issued for the first time.
2. **Investment bankers:**  They underwrite and distribute new securities.
3. **Regulatory bodies:**  Organizations like SEBI regulate the primary market.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q14',
                    question: `14. Write the techniques of scientific management.`,
                    answer: `Techniques of scientific management include:
1. **Functional Foremanship:** Dividing managerial work into specialized functions.
2. **Time and Motion Study:** Analyzing tasks to improve efficiency.
3. **Standardization:** Establishing standards for materials, tools, and processes.
4. **Scientific Task Setting:** Determining the optimal work methods and time standards.
5. **Differential Piece Wage System:**  Incentivizing workers based on performance.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q15',
                    question: `15. Distinguish between selling and marketing.`,
                    answer: `Selling focuses on persuading customers to buy existing products, while marketing focuses on understanding customer needs and creating products that satisfy those needs.  Selling is a transactional process, while marketing is a holistic process encompassing product development, pricing, promotion, and distribution.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q16',
                    question: `16. Write five functions of the money market.`,
                    answer: `Five functions of the money market are:
1. **Financing short-term needs:** Providing short-term funds to businesses and individuals.
2. **Liquidity management:**  Facilitating the efficient flow of short-term funds.
3. **Price discovery:** Determining the prevailing interest rates for short-term funds.
4. **Reducing risk:**  Providing a mechanism for hedging against interest rate risk.
5. **Facilitating monetary policy:**  Helping central banks implement monetary policy.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q17',
                    question: `17. Write five features of a good plan.`,
                    answer: `Five features of a good plan are:
1. **Specific:** Clearly defined goals and objectives.
2. **Measurable:**  Progress can be tracked and evaluated.
3. **Achievable:**  Realistic and attainable goals.
4. **Relevant:**  Aligned with organizational goals.
5. **Time-bound:**  Specific deadlines for completion.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q18',
                    question: `18. Write five objectives of financial management.`,
                    answer: `Five objectives of financial management are:
1. **Profit maximization:**  Achieving the highest possible profits.
2. **Wealth maximization:**  Increasing the value of the firm for shareholders.
3. **Liquidity management:**  Ensuring sufficient cash flow to meet obligations.
4. **Capital structure optimization:**  Maintaining an appropriate mix of debt and equity financing.
5. **Efficient resource allocation:**  Using funds effectively to maximize returns.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q19',
                    question: `19. Discuss the relationship between planning and controlling.`,
                    answer: `Planning and controlling are interdependent processes. Planning sets the direction and goals, while controlling monitors progress and ensures that the plan is being implemented effectively. Controlling provides feedback to improve the planning process, making it a continuous cycle.  Without controlling, planning becomes ineffective, and without planning, controlling lacks direction.`,
                    marks: '8',
                    options: []
                }
            ,
                {
                    id: 'q20',
                    question: `20. Discuss the importance of communication in a modern business organization.`,
                    answer: `Communication is vital for coordinating activities, sharing information, and motivating employees in a modern business organization. Effective communication ensures that everyone is on the same page, leading to improved efficiency, productivity, and decision-making.  It fosters collaboration, enhances teamwork, and strengthens relationships between employees, managers, and customers.`,
                    marks: '8',
                    options: []
                }
            ,
                {
                    id: 'q21',
                    question: `21. Write various steps involved in the staffing process.`,
                    answer: `Steps in the staffing process include:
1. **Manpower planning:** Determining the number and type of employees needed.
2. **Recruitment:** Attracting potential candidates.
3. **Selection:** Choosing the most suitable candidates.
4. **Placement:** Assigning employees to appropriate jobs.
5. **Training and development:**  Improving employee skills and knowledge.
6. **Performance appraisal:** Evaluating employee performance.
7. **Compensation and benefits:**  Providing appropriate rewards and incentives.
8. **Promotion and transfer:**  Providing opportunities for career advancement.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q22',
                    question: `22. Write five fundamental features of management.`,
                    answer: `Five fundamental features of management are:
1. **Goal-oriented:** Management directs efforts towards achieving organizational goals.
2. **Multidisciplinary:** Management utilizes knowledge from various fields.
3. **Dynamic:** Management adapts to changing circumstances.
4. **Intangible:** Management itself is not a tangible thing, but its effects are.
5. **Continuous process:** Management is an ongoing process.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q23',
                    question: `23. Write the economic reforms that have been initiated by the Govt. of India since 1991.`,
                    answer: `Economic reforms initiated by the Government of India since 1991 include liberalization, privatization, and globalization.  These involved deregulation, reducing government control over industries, encouraging private sector participation, and integrating the Indian economy with the global economy.  Specific measures included trade liberalization, foreign investment promotion, and financial sector reforms.`,
                    marks: '8',
                    options: []
                }
            ,
                {
                    id: 'q23alt',
                    question: `23 (OR). Explain the features of an efficient planning process.`,
                    answer: `Features of an efficient planning process include:
1. **Flexibility:** Adaptable to changing circumstances.
2. **Simplicity:** Easy to understand and implement.
3. **Clarity:**  Clearly defined goals and objectives.
4. **Completeness:**  All aspects of the plan are considered.
5. **Economy:**  Cost-effective and efficient use of resources.
6. **Balance:**  Considering all relevant factors and stakeholders.
7. **Sound premises:**  Based on accurate information and forecasts.
8. **Participation:**  Involving relevant individuals and departments in the planning process.`,
                    marks: '8',
                    options: []
                }
            ,
                {
                    id: 'q24',
                    question: `24. Write various steps involved in the process of organizing.`,
                    answer: `Steps in the process of organizing include:
1. **Determining activities:** Identifying the tasks to be performed.
2. **Grouping activities:**  Combining related tasks into departments or units.
3. **Assigning duties:**  Allocating tasks to individuals.
4. **Delegating authority:**  Granting the power to make decisions and take action.
5. **Establishing relationships:**  Defining reporting lines and communication channels.
6. **Coordination:**  Ensuring that different parts of the organization work together effectively.`,
                    marks: '8',
                    options: []
                }
            ,
                {
                    id: 'q24alt',
                    question: `24 (OR). Discuss the need and importance of staffing functions of management.`,
                    answer: `Staffing is crucial for organizational success because it ensures that the right people are in the right positions.  It involves attracting, selecting, training, and developing employees to meet organizational needs.  Effective staffing leads to improved productivity, employee morale, and organizational performance.  It helps in building a skilled and motivated workforce capable of achieving organizational goals.`,
                    marks: '8',
                    options: []
                }
            ,
                {
                    id: 'q25',
                    question: `25. Explain the rights and responsibilities of a consumer under the Consumer Protection Act.`,
                    answer: `The Consumer Protection Act grants consumers several rights, including the right to safety, to be informed, to choose, to be heard, and to seek redressal.  Consumers also have responsibilities, such as being aware of their rights, using products responsibly, and filing complaints through appropriate channels.  The act provides mechanisms for consumers to seek redressal for unfair trade practices or defective products.`,
                    marks: '8',
                    options: []
                }
            ,
                {
                    id: 'q25alt',
                    question: `25 (OR). Discuss any eight factors that should be taken into consideration while determining working capital requirement.`,
                    answer: `Eight factors affecting working capital requirements are:
1. **Nature of business:**  Businesses with longer production cycles need more working capital.
2. **Production cycle:** The time taken to convert raw materials into finished goods.
3. **Credit policy:**  The terms offered to customers affect receivables.
4. **Inventory management:**  Efficient inventory control reduces working capital needs.
5. **Payment terms:**  The terms offered by suppliers affect payables.
6. **Growth rate:**  Rapidly growing businesses require more working capital.
7. **Seasonal variations:**  Demand fluctuations affect inventory and receivables.
8. **Economic conditions:**  General economic conditions influence sales and cash flows.`,
                    marks: '8',
                    options: []
                }
            ,
                {
                    id: 'q19old',
                    question: `19. Write five external sources of recruitment.`,
                    answer: `Five external sources of recruitment are:
1. **Employment exchanges:** Government-run agencies that connect job seekers with employers.
2. **Advertisements:**  Placing job ads in newspapers, magazines, or online job portals.
3. **Campus recruitment:**  Recruiting directly from educational institutions.
4. **Consultants:**  Using recruitment agencies to find suitable candidates.
5. **Walk-ins:**  Inviting applicants to apply directly at the company.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q20old',
                    question: `20. Explain the terms ‘Authority’, ‘Responsibility’ and ‘Accountability’.`,
                    answer: `**Authority** is the right to give orders and expect them to be obeyed.  **Responsibility** is the obligation to perform a task or duty.  **Accountability** is the obligation to answer for one's actions or decisions.  These three concepts are interconnected; authority enables responsibility, and both lead to accountability.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q21old',
                    question: `21. Write five limitations of planning.`,
                    answer: `Five limitations of planning are:
1. **Time-consuming:**  Developing plans can be a lengthy process.
2. **Costly:**  Planning requires resources and expertise.
3. **Rigidity:**  Plans can be inflexible and difficult to adapt to change.
4. **Uncertainty:**  Future conditions are uncertain, making accurate planning difficult.
5. **Resistance to change:**  Employees may resist changes brought about by planning.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q22old',
                    question: `22. What are different sources of working capital? Briefly discuss.`,
                    answer: `Sources of working capital include:
1. **Short-term loans:**  Loans from banks or other financial institutions.
2. **Trade credit:**  Credit extended by suppliers.
3. **Factoring:**  Selling accounts receivable to a factoring company.
4. **Commercial paper:**  Short-term unsecured promissory notes issued by corporations.
5. **Bank overdraft:**  Borrowing beyond the available balance in a bank account.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q23old',
                    question: `23. Write the features of the new issue market.`,
                    answer: `Features of the new issue market (primary market) include:
1. **Issuance of new securities:**  Companies raise capital by issuing new shares or bonds.
2. **Investment bankers:**  They play a crucial role in underwriting and distributing new securities.
3. **Regulatory oversight:**  Regulatory bodies like SEBI oversee the market to protect investors.
4. **Price discovery:**  The market helps determine the price of new securities.
5. **Capital formation:**  It facilitates the flow of capital from investors to companies.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q24old',
                    question: `24. Write five objectives of an entrepreneurship development programme.`,
                    answer: `Five objectives of an entrepreneurship development programme are:
1. **Promoting entrepreneurship:**  Encouraging individuals to start their own businesses.
2. **Skill development:**  Providing training and education in business management.
3. **Financial assistance:**  Offering loans and other financial support.
4. **Mentorship and guidance:**  Providing support and advice from experienced entrepreneurs.
5. **Networking opportunities:**  Connecting entrepreneurs with potential investors and partners.`,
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
          <h1>Business Studies PYQ Solutions - 2024</h1>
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
            key='Section A'
            className={activeSection === 'section-a' ? 'active' : ''}
            onClick={() => setActiveSection('section-a')}
          >
            Section A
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

export default ExamSolutions2412business;
