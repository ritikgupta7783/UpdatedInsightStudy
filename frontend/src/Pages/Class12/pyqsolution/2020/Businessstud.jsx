import React, { useState } from 'react';

const ExamSolutions2012business = () => {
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
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30'];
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
                    
                    number: '1a',
                    text: `Write one important objective of management.`,
                    answer: `To achieve organizational goals efficiently and effectively.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1b',
                    text: `What is a trademark?`,
                    answer: `A trademark is a symbol, design, or phrase legally registered to represent a company or product, preventing others from using it.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '1c',
                    text: `In which year did the Government of India announce the New Industrial Policy?`,
                    answer: `1991`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '1d i',
                    text: `L.P. Training is a systematic learning process.`,
                    answer: `Yes, L.P. Training is a systematic learning process involving planned and sequential steps to achieve specific learning objectives.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '1d ii',
                    text: `Setting the standard of performance is the first step in the control process.`,
                    answer: `No, setting standards of performance is not the first step in the control process.  The first step is establishing standards.  Setting performance standards follows after establishing what needs to be controlled.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '1d iii',
                    text: `Services can be stored.`,
                    answer: `False. Services are intangible and perishable; they cannot be stored.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '1d iv',
                    text: `Convenience products have a regular and continuous demand.`,
                    answer: `Yes. Convenience products are characterized by their frequent purchase, minimal effort in buying, and widespread availability.  This leads to a regular and continuous demand.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '1d v',
                    text: `ISI mark signifies quality assurance on electrical goods.`,
                    answer: `Yes.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '2',
                    text: `What is meant by recruitment?`,
                    answer: `Recruitment is the process of searching for and attracting qualified applicants for the employment vacancies in an organization.  It involves identifying the need for personnel, specifying job requirements, and attracting a pool of potential candidates.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '3',
                    text: `What is meant by ratio analysis?`,
                    answer: `Ratio analysis is a technique of financial statement analysis in which the relationship between two or more items of financial statements is expressed in the form of a ratio.  It helps in assessing the financial health and performance of a business by comparing different line items within the financial statements (like the balance sheet and income statement).  These ratios provide insights into profitability, liquidity, solvency, and efficiency.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '4',
                    text: `Write two features of the capital market.`,
                    answer: `Capital markets deal in long-term securities,  having a maturity period of more than one year.  They facilitate the flow of funds from savers to investors for long-term investment purposes, such as expansion of businesses or infrastructure development.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '5',
                    text: `Write two differences between authority and responsibility.`,
                    answer: `Authority refers to the legitimate right to exercise power, while responsibility involves the obligation to complete a task or fulfill a duty.  Authority is often positional, granted by a higher power or structure, whereas responsibility is often tied to a specific role or action, and can be self-imposed or assigned.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '6',
                    text: `State two importances of supervision.`,
                    answer: `Supervision ensures efficient and effective implementation of teaching-learning processes.  It also helps improve the quality of teaching and learning by providing constructive feedback and guidance to teachers.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '7',
                    text: `What do you mean by management by exception?`,
                    answer: `Management by exception focuses on deviations from pre-set standards or plans.  Managers only intervene when actual performance significantly differs from planned performance (either positive or negative).  This allows managers to concentrate their efforts on critical issues requiring immediate attention, rather than micromanaging routine operations.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '8',
                    text: `Outline three leading features of a good control system.`,
                    answer: `A good control system should exhibit accuracy, sensitivity, and stability.  Accuracy refers to the system's ability to maintain the controlled variable at the desired set point.  Sensitivity implies a quick response to deviations from the set point.  Stability ensures that the system doesn't oscillate uncontrollably around the set point but returns to it smoothly after a disturbance.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '9',
                    text: `Discuss three objectives of financial planning.`,
                    answer: `Financial planning aims to achieve several objectives.  Firstly, it helps in fulfilling the family's financial goals, whether short-term like buying a new appliance or long-term like funding children's education or retirement.  Secondly, it ensures financial security by creating a safety net against unforeseen events like job loss or medical emergencies through savings and insurance.  Thirdly, it enables optimal utilisation of financial resources by promoting systematic savings and investment, leading to wealth creation and improved financial well-being.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '9 Or',
                    text: `State the three decisions involved in financial management.`,
                    answer: `The three major decisions involved in financial management are: investment decision, financing decision, and dividend decision.  The investment decision relates to the allocation of funds to different assets.  The financing decision concerns how to raise the required funds, whether through equity or debt.  The dividend decision involves determining the portion of profits to be distributed as dividends to shareholders and the portion to be retained for reinvestment.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '10',
                    text: `What are the legal protections offered to consumers under The Consumer Protection Act 1986?`,
                    answer: `The Consumer Protection Act, 1986, offers several legal protections to consumers.  It establishes Consumer Protection Councils at the central, state, and district levels to promote and protect consumer rights.  Consumers can file complaints regarding defective goods or deficient services with these councils or consumer courts.  The Act provides for redressal of grievances through a three-tiered quasi-judicial machinery: District Forums, State Commissions, and the National Commission.  These bodies can provide remedies like replacement, repair, refund, or compensation for the loss suffered by the consumer.  The Act also empowers consumers to seek injunctions against unfair trade practices and restrictive trade practices.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '10 Or',
                    text: `Who is an entrepreneur? Mention the functions of an entrepreneur.`,
                    answer: `An entrepreneur is an individual who identifies an opportunity and organizes and manages a business undertaking to exploit it, taking on financial risks in the hope of making a profit.  Their functions include identifying opportunities, mobilising resources (financial, human, physical), organising production, bearing risks, and innovating.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '11',
                    text: `Explain any three rights ensured to consumers in India.`,
                    answer: `The Consumer Protection Act, 2019, ensures several rights to consumers in India.  Three important ones are:  the right to be informed,  the right to choose, and the right to seek redressal.  The right to be informed means consumers have the right to get complete information about the products and services they are buying, including their quality, quantity, potency, purity, standard and price.  The right to choose ensures consumers are not forced to buy a particular product or service and have access to a variety of goods and services at competitive prices.  Finally, the right to seek redressal empowers consumers to seek compensation for any loss or injury suffered due to defective goods or deficient services.  This can be done through consumer courts established under the Act.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '11 Or',
                    text: `What do you understand by entrepreneurial attitude?`,
                    answer: `Entrepreneurial attitude refers to a set of personality traits and characteristics that enable individuals to identify opportunities, take calculated risks, and manage resources effectively to establish and grow a business.  It involves being proactive, innovative, persistent, and risk-tolerant.  This includes a willingness to learn from failures, adapt to changing market conditions, and demonstrate self-confidence and leadership.`,
                    marks: '3',
                    type: 'short'
                }
            
            ]
        ,
            'section-b': [
                
                {
                    id: 'q22',
                    
                    number: '12',
                    text: `Discuss five principles of management developed by Henri Fayol.`,
                    answer: `Henri Fayol, a French management theorist, developed 14 principles of management.  Five key principles are:  Division of Work:  Specialization increases efficiency by assigning specific tasks to individuals, leading to expertise and improved output. For example, in a factory, one worker might specialize in assembling a specific part, increasing their speed and accuracy. Authority and Responsibility: Managers must have the authority to give orders and the responsibility to ensure tasks are completed.  This necessitates a clear chain of command and accountability. For instance, a project manager has the authority to assign tasks and the responsibility for the project's success. Unity of Command: Each employee should receive orders from only one superior to avoid confusion and conflict.  Imagine a worker receiving conflicting instructions from two bosses – this would hinder productivity. Unity of Direction:  All activities with the same objective should be under one manager using one plan.  This ensures coordinated efforts towards a common goal. For example, all marketing activities should be overseen by one marketing manager.  Equity:  Managers should be fair and kind to their subordinates, fostering a positive work environment. This includes treating employees equally and impartially, promoting loyalty and commitment.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '13',
                    text: `Why is coordination considered the essence of management?`,
                    answer: `Coordination is the essence of management because it integrates the efforts of different departments and individuals towards achieving common organisational goals.  Without coordination, various functions may work at cross-purposes, leading to inefficiency and conflict. It ensures that all activities are performed in a synchronized manner, leading to better utilization of resources and improved productivity.  For example, in a manufacturing company, coordination between the production, marketing, and finance departments is crucial for timely production, effective sales, and efficient resource allocation.  The absence of coordination would lead to delays, inventory problems, and financial losses.  Therefore, coordination acts as a binding force that unites all managerial functions and ensures the smooth functioning of the organisation.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '14',
                    text: `Explain the techniques of scientific management.`,
                    answer: `Scientific management, as propounded by F.W. Taylor, aimed to improve efficiency and productivity.  Its techniques focused on optimizing work processes through scientific methods rather than relying on traditional rule-of-thumb methods.  Key techniques included:  (1) **Scientific Task Planning:** This involved analyzing each task, breaking it down into smaller components, and determining the most efficient way to perform each component.  This included time and motion studies to identify the optimal sequence of movements. (2) **Standardization of Work:**  This involved establishing standard methods, tools, and working conditions for each task to ensure consistency and efficiency.  (3) **Scientific Selection and Training of Workers:**  Taylor emphasized selecting workers based on their aptitude and providing them with specialized training to perform their tasks efficiently. (4) **Division of Work and Specialization:**  This involved separating planning from execution, with managers responsible for planning and workers responsible for execution. (5) **Incentive System:**  Taylor advocated for a system of financial incentives to motivate workers to achieve higher levels of productivity.  For example, a piece-rate system, where workers were paid based on their output, was a common incentive.  (6) **Mental Revolution:**  This involved a shift in mindset for both managers and workers, fostering cooperation and mutual trust to achieve common goals.  This meant managers needed to adopt a scientific approach and workers needed to accept the scientifically determined best way of working.  The overall aim was to achieve maximum output with minimum effort, benefiting both the employer and the employee.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '15',
                    text: `What do you mean by delegation of authority? What are its elements? Why is delegation of authority considered essential in management?`,
                    answer: `Delegation of authority refers to the assignment of responsibility and authority to subordinates to perform specific tasks.  Its elements include assigning responsibility, granting authority, creating accountability, and establishing communication channels.  Delegation is essential in management because it frees up managers' time for higher-level tasks, promotes employee development by providing opportunities for growth and learning, improves decision-making by distributing responsibility, and enhances efficiency and productivity through specialized tasks.  Effective delegation leads to better coordination and control within the organization.  For example, a manager might delegate the task of preparing a sales report to a subordinate, granting them the necessary authority to access data and resources. The subordinate is then accountable for the accuracy and timeliness of the report, while the manager maintains overall responsibility.  This process allows the manager to focus on strategic planning while the subordinate gains valuable experience.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '15 Or',
                    text: `What are the steps in the process of organizing? State four points explaining the importance of organizing.`,
                    answer: `Organizing involves identifying and grouping the work to be done, assigning each group to a manager with the necessary authority, and providing the resources needed.  The steps include: identifying and dividing work, departmentalization (grouping jobs), assigning responsibilities and authority, and establishing reporting relationships.

Organizing is crucial for several reasons. Firstly, it facilitates efficient resource allocation, ensuring that resources are used effectively and not wasted. Secondly, it clarifies roles and responsibilities, reducing confusion and conflict among employees.  Thirdly, it improves coordination and control, enabling managers to monitor progress and take corrective action. Finally, it leads to better performance by creating a structured and efficient work environment, ultimately contributing to the achievement of organizational goals.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '16',
                    text: `What is training? Explain any six off-the-job training methods followed by organizations.`,
                    answer: `Training is a systematic process of learning that involves acquiring knowledge, skills, and attitudes necessary for performing a specific job or task effectively.  It focuses on improving current job performance.

Six off-the-job training methods are:

1. **Lectures:**  A formal method where instructors deliver information to a group.  This is cost-effective for large groups but can be passive and lack interaction.

2. **Conferences:**  Involve bringing together experts and employees to discuss specific topics or industry trends.  Facilitates knowledge sharing and networking.

3. **Case studies:**  Present real-life situations for trainees to analyze and solve, developing problem-solving and decision-making skills.  Provides practical application of theoretical knowledge.

4. **Role-playing:**  Trainees act out specific scenarios to practice handling different situations.  Develops interpersonal skills and confidence in handling real-life situations.

5. **Vestibule training:**  Uses simulated work environments to train employees on equipment or processes before they handle actual work.  Minimizes risks associated with on-the-job learning and ensures safety.

6. **Computer-based training (CBT):**  Utilizes computer software and multimedia to deliver training modules.  Offers flexibility, self-paced learning, and consistent training delivery.  CBT can be particularly effective for teaching technical skills or providing access to training in remote locations.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '16 Or',
                    text: `Explain the importance of staffing. Distinguish between recruitment and selection.`,
                    answer: `Staffing is crucial for organizational success because it ensures the availability of competent and motivated employees.  A well-staffed organization can achieve its objectives efficiently and effectively.  It involves identifying workforce requirements, recruiting suitable candidates, selecting the best fit, placing them in appropriate positions, providing training and development, and ensuring compensation and performance appraisal.  Without effective staffing, an organization may face problems like low productivity, high employee turnover, and difficulty in achieving its goals.

Recruitment is the process of searching for and attracting potential candidates for job openings. It involves advertising job vacancies, screening applications, and inviting suitable candidates for further selection processes.  Selection, on the other hand, is the process of choosing the most suitable candidate from the pool of applicants generated through recruitment. It involves various stages like employment tests, interviews, and background checks to assess the candidates' skills, knowledge, and suitability for the job.  Recruitment focuses on attracting a large pool of applicants, while selection focuses on choosing the best candidate from that pool.  Recruitment is a broader process encompassing various methods to attract candidates, whereas selection is a more focused process aimed at choosing the right person for the job.  For example, an organization might use recruitment methods like advertising on job portals and campus placements to attract a large number of applicants.  Following recruitment, the selection process might involve aptitude tests, group discussions, and personal interviews to narrow down the candidates and select the most suitable one.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '17',
                    text: `Discuss four internal and external factors affecting the capital structure decision of a company.`,
                    answer: `Capital structure decisions, concerning the optimal mix of debt and equity financing, are significantly influenced by both internal and external factors.  Internally, a company's profitability, as reflected in its earnings before interest and taxes (EBIT), plays a crucial role. Higher EBIT allows for greater debt servicing capacity, making higher debt levels feasible.  Secondly, the firm's growth opportunities influence capital structure.  High-growth firms often prefer equity financing to avoid the fixed obligations of debt, while slower-growing firms might leverage debt more comfortably. Thirdly, the asset structure of the company matters; companies with more tangible assets can easily pledge them as collateral, making debt financing more accessible. Finally, the company's control considerations influence the choice.  If management wants to retain control, they might opt for equity financing to avoid the potential dilution of ownership associated with debt financing.

Externally, the overall state of the economy significantly impacts capital structure choices. During economic booms, credit is readily available at lower interest rates, encouraging higher debt levels. Conversely, during recessions, access to credit becomes constrained, pushing firms towards equity financing. Secondly, the prevailing interest rates in the market directly affect the cost of debt. Lower interest rates make debt financing more attractive, while higher rates make equity financing relatively more appealing. Thirdly, the tax rates influence the decision.  Since interest payments are tax-deductible, higher tax rates make debt financing more advantageous due to the tax shield benefit. Finally, the availability of funds in the capital market affects the ease with which a company can raise capital through debt or equity. A buoyant market with ample liquidity makes both options more accessible, while a tight market might restrict choices.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '17 Or',
                    text: `What are the aspects of dividend decision? Explain six factors affecting the dividend decision of a company.`,
                    answer: `Dividend decision involves choosing the portion of profits to be distributed as dividends to shareholders and the portion to be retained in the business for reinvestment.  Aspects include the dividend payout ratio (proportion of earnings distributed), the form of dividend (cash, stock, or property), and the timing of dividend payments.

Six factors affecting dividend decisions are:

1. **Earning Stability:** Companies with stable and predictable earnings can afford a higher dividend payout ratio compared to those with fluctuating earnings.  A company with volatile earnings might retain more profits to cushion against future uncertainties.

2. **Growth Opportunities:** Companies with significant growth opportunities tend to retain a larger portion of their earnings to finance expansion and investment projects.  This prioritizes future growth over immediate dividend payouts.

3. **Liquidity Position:**  A company's financial health, particularly its cash flow and liquid assets, influences its ability to pay dividends.  Sufficient liquidity is essential to meet dividend obligations without jeopardizing the company's operations.

4. **Debt Level:** High levels of debt can constrain a company's ability to distribute dividends.  Prioritizing debt repayment might necessitate lower dividend payouts to maintain financial stability.

5. **Government Regulations:** Legal and regulatory requirements, such as tax laws on dividends, can influence dividend policies.  Tax implications for both the company and shareholders need to be considered.

6. **Shareholder Preferences:**  The preferences of shareholders regarding dividend payouts play a crucial role.  Some shareholders might prefer higher dividends for immediate income, while others might favor reinvestment for capital appreciation.  Companies often consider the overall shareholder base and their expectations when making dividend decisions.`,
                    marks: '8',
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
          <h1>Business Studies PYQ Solutions - 2020</h1>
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
            key='Section A'
            className={activeSection === 'section-a' ? 'active' : ''}
            onClick={() => setActiveSection('section-a')}
          >
            Section A
          </button>
          
          <button
            key='Section B'
            className={activeSection === 'section-b' ? 'active' : ''}
            onClick={() => setActiveSection('section-b')}
          >
            Section B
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

       .cont h1 {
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

export default ExamSolutions2012business;
