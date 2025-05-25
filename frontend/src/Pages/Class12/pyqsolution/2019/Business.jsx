import React, { useState } from 'react';

const ExamSolutions1912Busi = () => {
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
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32','q33','q34','q35','q36','q37','q38','q39','q40'];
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
                    
                    number: '1(a)',
                    text: `Who is known as the father of scientific management?`,
                    answer: `Frederick Winslow Taylor.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1(b)',
                    text: `In which year Indian economy was opened up?`,
                    answer: `1991`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '1(c)',
                    text: `Budget is a quantitative expression. (Write True or False)`,
                    answer: `True`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '1(d)',
                    text: `Name the organisation which regulates the working of banks in India.`,
                    answer: `Reserve Bank of India (RBI).`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '1(e)',
                    text: `Name one method of on the job training.`,
                    answer: `Apprenticeship.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '1(f)',
                    text: `Give the full form of SEBI.`,
                    answer: `Securities and Exchange Board of India.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '1(g)',
                    text: `Name one feature of a good control system.`,
                    answer: `Accuracy.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '1(h)',
                    text: `Name one external source of recruitment.`,
                    answer: `Employment exchanges.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '2',
                    text: `What is ratio analysis?`,
                    answer: `Ratio analysis is a technique of financial analysis in which the relationship between two or more items of financial statements is expressed in the form of a ratio.  It helps in evaluating the financial performance and position of a business by comparing different line items within the financial statements (like the balance sheet and income statement).  These ratios provide insights into profitability, liquidity, solvency, and efficiency.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '3',
                    text: `State two objectives of NSE.`,
                    answer: `Two objectives of the National Stock Exchange (NSE) are: (i) to provide a fair, efficient, and transparent trading platform for securities; and (ii) to promote the development of the Indian capital market.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '4',
                    text: `Write two differences between advertising and personal selling.`,
                    answer: `Advertising uses mass media to reach a large audience, while personal selling involves direct interaction between a salesperson and a potential customer.  Advertising is a one-way communication process, whereas personal selling allows for two-way communication and immediate feedback.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '5',
                    text: `Give two differences between capital market and money market.`,
                    answer: `Capital markets deal with long-term securities like shares and debentures, having a maturity period exceeding one year, while money markets deal with short-term debt instruments maturing within one year, such as treasury bills and commercial paper.  Capital markets facilitate long-term investments and financing, whereas money markets focus on short-term borrowing and lending needs.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '6',
                    text: `Explain two rights given to consumers under the Consumer Protection Act, 1986.`,
                    answer: `The Consumer Protection Act, 1986, grants consumers several rights. Two important ones are:  the right to be informed, which means consumers have the right to be protected against unfair trade practices and to receive accurate information about the goods and services they purchase; and the right to choose, which ensures consumers have access to a variety of goods and services at competitive prices and are not forced to buy specific products.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '7',
                    text: `Explain the concept of Taylor’s Differential Piece Rate system.`,
                    answer: `Taylor's Differential Piece Rate System is a wage incentive plan designed to motivate workers to increase their productivity.  It offers two different piece rates: a higher rate for output exceeding the standard and a lower rate for output below the standard.  This system aims to reward efficiency and penalize underperformance, thereby encouraging workers to achieve and surpass the predetermined standard output.  The higher piece rate acts as a strong incentive to exceed the standard, leading to increased overall output.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '8(a)',
                    text: `Define Organisation as a group activity.`,
                    answer: `Organisation, as a group activity, involves the coordinated efforts of individuals working together to achieve a common goal.  It requires a structured system with defined roles, responsibilities, and relationships to ensure efficient and effective task completion.  This collaborative process relies on communication, cooperation, and the division of labour among members to achieve synergy and overcome individual limitations.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '8(b)',
                    text: `Discuss the types of Organisation structure.`,
                    answer: `Organisations can be structured in various ways, primarily categorized as functional, divisional, and matrix structures.  A functional structure groups activities by function (e.g., marketing, finance, production), offering specialization but potentially hindering interdepartmental coordination. Divisional structures group activities by product, geography, or customer, improving coordination within divisions but potentially leading to duplication of resources. Matrix structures combine functional and divisional structures, creating a dual reporting system that enhances flexibility but can lead to confusion due to multiple reporting lines.  These structures are chosen based on an organisation's size, strategy, and environment.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '9(a)',
                    text: `Discuss the objectives of financial planning.`,
                    answer: `Financial planning aims to achieve several objectives.  Firstly, it helps in achieving predetermined financial goals, whether short-term like buying a car or long-term like retirement planning. Secondly, it ensures optimal allocation of financial resources, maximizing returns and minimizing risks.  Finally, it facilitates informed decision-making by providing a clear picture of the individual's or firm's financial position and future prospects, allowing for proactive adjustments to changing circumstances.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '9(b)',
                    text: `Define current assets. Give two examples of current assets.`,
                    answer: `Current assets are assets that can be converted into cash or used up within one year or the operating cycle, whichever is longer.  Examples include cash in hand and cash at bank, and accounts receivable (money owed to the business by customers).`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '10(a)',
                    text: `Who can file a complaint before a consumer court?`,
                    answer: `Any consumer who has suffered a loss or injury due to a defective product or deficient service can file a complaint before a consumer court.  This includes a buyer of goods, a recipient of services, or even a user of a product if they have suffered harm.  A complaint can also be filed by a group of consumers who have suffered similar grievances.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '10(b)',
                    text: `Briefly discuss three important features of entrepreneurship.`,
                    answer: `Entrepreneurship involves innovation, where entrepreneurs identify opportunities and develop new products or services.  It also requires risk-taking, as entrepreneurs invest their time, money, and effort with uncertain outcomes. Finally,  entrepreneurs demonstrate a strong drive and determination to succeed, overcoming challenges and persistently pursuing their goals.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '11(a)',
                    text: `Explain any three factors affecting pricing of a product.`,
                    answer: `Cost of production is a major factor influencing price.  Higher costs lead to higher prices to ensure profitability.  Demand for the product also plays a crucial role; high demand can justify higher prices, while low demand necessitates lower prices.  Finally, competition in the market significantly affects pricing.  In a highly competitive market, businesses may need to lower prices to attract customers, whereas a monopoly allows for higher prices.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '11(b)',
                    text: `Write any three merits of Internal recruitment.`,
                    answer: `Internal recruitment offers several advantages. Firstly, it boosts employee morale and motivation as it provides promotional opportunities within the organization, fostering a sense of loyalty and commitment. Secondly, it reduces recruitment costs and time significantly as the process involves fewer external applicants and less extensive screening.  Finally, it allows for a better assessment of candidates' capabilities and suitability, as their past performance and potential are already known to the organization.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '12',
                    text: `Define management and discuss its objectives.`,
                    answer: `Management is the process of planning, organising, staffing, directing and controlling the efforts of organisational members and of using all other organisational resources to achieve specific goals and objectives.  Its objectives are multifaceted and include maximising efficiency and productivity, achieving organisational goals, adapting to change, fostering innovation, promoting employee growth and development, and ensuring social responsibility.  For example, efficient resource allocation (planning) ensures cost-effectiveness, while effective leadership (directing) motivates employees to achieve targets.  Ultimately, management aims to create a synergistic environment where the collective efforts of individuals contribute to the overall success of the organisation.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '13',
                    text: `Explain the impact of Economic Reforms on Business and Industry.`,
                    answer: `The 1991 economic reforms significantly impacted Indian businesses and industries.  Deregulation led to increased competition, forcing businesses to improve efficiency and productivity.  Privatization brought in private investment and expertise, modernizing production techniques and management practices.  Globalization integrated Indian businesses into the global market, expanding export opportunities but also increasing competition.  The reforms also led to the growth of the service sector, particularly IT, contributing significantly to the economy.  However, the reforms also resulted in job losses in some sectors due to increased competition and technological advancements, highlighting the need for reskilling and upskilling the workforce.  For example, the telecom sector saw massive growth after liberalization, while some public sector units faced challenges adapting to the competitive environment.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '14(a)',
                    text: `Discuss the Elements of Delegation.`,
                    answer: `Delegation involves assigning responsibility for a task to another person while retaining accountability for its outcome.  Key elements include:  clearly defining the task and expected outcomes, granting the necessary authority to the delegatee to complete the task, providing the delegatee with the resources needed (information, time, materials), establishing clear reporting mechanisms and timelines, and providing support and guidance to the delegatee.  Effective delegation empowers subordinates, improves efficiency, and allows managers to focus on higher-level tasks. For example, a manager might delegate the task of preparing a presentation to a team member, clearly outlining the content, deadline, and available resources, while remaining accountable for the presentation's overall success.  Successful delegation requires trust and open communication between the delegator and delegatee.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '14(b)',
                    text: `Distinguish between delegation and decentralisation of authority.`,
                    answer: `Delegation is the assignment of specific tasks and responsibilities to subordinates, along with the necessary authority to complete them.  It involves a superior transferring authority to a subordinate for a specific task, retaining ultimate accountability. Decentralisation, on the other hand, is the systematic dispersal of authority throughout the organisation. It involves delegating authority at various levels and across different departments, empowering lower levels to make decisions.  While delegation focuses on individual tasks, decentralisation focuses on a broader distribution of power and decision-making across the entire organisation.  Decentralisation involves multiple delegations at different levels.  For example, a manager delegating a project to a team leader is delegation, while a company empowering regional managers to make decisions about marketing strategies is decentralisation.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '15',
                    text: `Discuss the features of liberalisation.`,
                    answer: `Liberalisation refers to the process of removing or reducing government control and regulation over economic activities.  Key features include deregulation, which involves reducing the number of restrictions on businesses; privatisation, transferring ownership of state-owned enterprises to the private sector; and globalisation, increasing integration of the Indian economy with the world economy through trade and investment.  These policies aimed to promote competition, efficiency, and economic growth.  For example, the removal of licensing requirements for many industries encouraged new businesses to enter the market, while privatisation of public sector units led to improved efficiency and productivity in some sectors.  Increased foreign investment also boosted economic activity and technology transfer.  However, liberalisation also led to challenges such as increased income inequality and job losses in some sectors.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '16',
                    text: `Analyse the steps involved in the staffing process of an organisation.`,
                    answer: `The staffing process involves several key steps.  It begins with **manpower planning**, which involves forecasting the organisation's future human resource needs based on factors like growth plans and employee turnover. This is followed by **recruitment**, the process of attracting potential candidates.  Methods include internal sources (promotions, transfers) and external sources (advertisements, employment exchanges).  Next is **selection**, where the most suitable candidates are chosen through various techniques like interviews, tests, and background checks.  Once selected, the chosen candidates undergo **placement**, which involves assigning them to appropriate jobs based on their skills and the organisation's needs.  Finally, **training and development** are crucial to enhance employee skills and performance, ensuring they contribute effectively to the organisation's goals.  The entire process is cyclical, with performance appraisal feeding back into manpower planning for future adjustments.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '17(a)',
                    text: `What do you mean by responsibility centres? Discuss any three types of responsibility centres.`,
                    answer: `Responsibility centres are segments of an organisation where a manager is accountable for specific activities and their associated results.  These centres help in decentralising decision-making and improving control. Three types of responsibility centres are:

1. **Cost centres:**  These are units where managers are responsible for controlling costs.  They don't directly generate revenue, focusing instead on efficient resource utilisation.  For example, a production department in a manufacturing company is a cost centre; its manager is responsible for minimizing production costs without compromising quality.

2. **Profit centres:**  Managers of profit centres are accountable for both revenues and costs, thus their performance is measured by profit generated.  A branch of a retail chain or an independent business unit within a larger organisation are examples.  The manager is responsible for maximizing profits through effective sales and cost control.

3. **Investment centres:** These are the most autonomous responsibility centres.  Managers are responsible for investment decisions, profits, and return on investment (ROI).  A separate division of a large multinational corporation, operating independently with its own capital budget, is an example.  The manager's performance is evaluated based on the ROI generated from the investments made.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '17(b)',
                    text: `Discuss the traditional techniques of management control.`,
                    answer: `Traditional management control techniques primarily focus on financial measures and hierarchical structures.  They emphasize budgeting, standard costing, and performance reporting to monitor and evaluate organizational performance.  Budgeting involves setting targets for various aspects of the business, while standard costing compares actual costs with predetermined standards to identify variances.  Regular performance reports, often presented in a hierarchical manner, track progress against these budgets and standards.  These techniques rely heavily on top-down control, with managers at higher levels setting targets and monitoring the performance of subordinates.  For example, a manufacturing company might use a budget to set production targets and then compare actual production output and costs against the budgeted figures to assess efficiency.  Limitations include a focus on short-term financial goals, potentially neglecting other crucial aspects like employee morale and innovation, and a rigid structure that may stifle flexibility and adaptability.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '18(a)',
                    text: `Explain the main elements of marketing mix.`,
                    answer: `The marketing mix, also known as the 4 Ps, comprises Product, Price, Place, and Promotion.  Product refers to the goods or services offered, considering its features, quality, branding, and packaging. Price involves deciding the selling price, considering factors like cost, competition, and demand. Place deals with the distribution channels used to make the product available to the target market, including retail outlets, online platforms, and wholesalers. Promotion encompasses all activities to communicate the product's value to consumers, such as advertising, sales promotion, public relations, and personal selling.  These elements are interconnected and must be carefully coordinated to achieve marketing objectives.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q32',
                    
                    number: '18(b)',
                    text: `Discuss the factors influencing pricing.`,
                    answer: `Several factors influence pricing decisions.  Cost of production, including raw materials, labour, and overhead, forms a crucial base.  Market demand and competition significantly impact pricing; high demand allows for higher prices, while intense competition necessitates competitive pricing strategies.  Government regulations, such as taxes and price controls, also play a role.  Pricing objectives, whether profit maximization, market share expansion, or survival, influence the chosen price.  Finally, the product's life cycle stage – introduction, growth, maturity, or decline – affects pricing strategies. For example, a new product might use premium pricing during introduction, while a mature product might employ competitive pricing.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q33',
                    
                    number: '19(a)',
                    text: `Discuss the contributions of Taylor and Fayol in the context of management.`,
                    answer: `Frederick Winslow Taylor is known for his Scientific Management approach, focusing on improving efficiency through scientific methods.  He emphasized work study, standardization of work, and the division of labour to optimize productivity.  Taylor's principles aimed to improve worker performance by matching tasks to individual capabilities and providing training and incentives.  For example, his time and motion studies helped determine the most efficient way to perform a task.  Henri Fayol, on the other hand, contributed to the development of administrative management theory.  He proposed 14 principles of management, including division of work, authority and responsibility, unity of command, and scalar chain, which provide a framework for organizing and managing an enterprise.  Fayol's principles emphasize the importance of planning, organizing, commanding, coordinating, and controlling managerial functions to achieve organizational goals.  While Taylor focused on improving individual worker efficiency, Fayol focused on the overall organization and management structure.  Both contributed significantly to the evolution of modern management thought, though their approaches differ in scope and focus.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q34',
                    
                    number: '19(b)',
                    text: `Discuss the significance of the principles of management.`,
                    answer: `The principles of management, as discussed in NCERT, are significant because they provide guidelines for managerial decision-making and action.  They help in achieving organisational goals efficiently and effectively.  These principles, like planning, organising, staffing, directing, and controlling, offer a framework for managers to coordinate resources and activities.  For instance, the principle of division of work enhances efficiency by assigning specialised tasks, while the principle of unity of command avoids confusion by ensuring each subordinate reports to only one superior.  Furthermore, principles like scalar chain and span of control ensure clear communication and accountability within the organisation.  They also help in improving managerial effectiveness, adapting to changing environments, and fostering a positive work environment.  The application of these principles leads to increased productivity, improved employee morale, and better organisational performance, ultimately contributing to the achievement of organisational objectives.  They are not rigid rules but flexible guidelines adaptable to different situations and contexts.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q35',
                    
                    number: '20(a)',
                    text: `Define co-ordination. Discuss the importance of co-ordination.`,
                    answer: `Coordination is the process of synchronizing the activities of different departments or individuals within an organisation to achieve common goals.  It ensures that all efforts are directed towards the same objective, preventing conflicts and duplication of work.  Its importance lies in achieving efficiency, effectiveness, and synergy.  Effective coordination leads to better resource utilization, improved communication, and enhanced productivity.  Without coordination, organizational activities become fragmented, leading to delays, errors, and ultimately, failure to achieve objectives. For example, in a manufacturing firm, coordination between the production, marketing, and finance departments is crucial for timely product launch and successful sales.  Lack of coordination might result in production of goods without sufficient market demand or insufficient funds for production.  Similarly, in a school, coordination between teachers, students, and administrative staff ensures smooth functioning and effective learning.  In essence, coordination is the lifeblood of any organization, ensuring that all parts work together harmoniously to achieve a common purpose.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q36',
                    
                    number: '20(b)',
                    text: `"Management is considered to be both an Art and Science" — Explain.`,
                    answer: `Management is considered both an art and a science because it involves systematic knowledge and application of principles (science) as well as creativity, intuition, and personal skills (art).  The scientific aspect lies in the use of established principles, techniques, and methodologies like planning, organizing, staffing, directing, and controlling.  These are based on research and experience, leading to predictable outcomes.  For example, using statistical tools for forecasting sales or employing a specific organizational structure for efficiency demonstrates the scientific approach.  However, management also requires creativity and adaptability.  Managers need to make decisions in uncertain situations, motivate employees effectively, and handle interpersonal relationships, all of which demand artistic skills.  A manager's ability to inspire a team, negotiate effectively, or resolve conflicts creatively showcases the art of management.  Therefore, successful management is a blend of both scientific principles and artistic skills, making it a unique blend of both.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q37',
                    
                    number: '21(a)',
                    text: `Why planning is considered to be a primary function of management? Explain the concepts of policy and rule.`,
                    answer: `Planning is considered a primary function of management because it precedes all other managerial functions.  It sets the direction and provides a framework for organizing, staffing, directing, and controlling. Without a plan, other functions lack purpose and direction.

Policy refers to general guidelines that guide managerial decision-making.  They provide a framework within which decisions can be made, allowing for flexibility while maintaining consistency. For example, a company might have a policy of promoting from within.  This policy doesn't dictate specific promotions but guides the decision-making process.

A rule, on the other hand, is a specific statement that leaves no room for discretion. It is a clearly defined course of action that must be followed. For example, a rule might state that all employees must clock in and out using the biometric system.  Rules are inflexible and must be adhered to strictly.  Policies offer flexibility; rules offer precision and uniformity.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q38',
                    
                    number: '21(b)',
                    text: `What is meant by planning? Discuss the steps involved in the planning process.`,
                    answer: `Planning is the process of setting objectives and determining how to accomplish them.  It involves deciding in advance what is to be done, when it is to be done, how it is to be done, and by whom it is to be done.  The steps involved are: (1) Setting objectives: clearly defining what needs to be achieved.  (2) Developing premises: considering internal and external factors that might influence the plan. (3) Identifying alternative courses of action: exploring different ways to achieve the objectives. (4) Evaluating alternative courses of action: assessing the pros and cons of each alternative, considering factors like feasibility, cost, and time. (5) Selecting the best alternative: choosing the option that best aligns with the objectives and available resources. (6) Implementing the plan: putting the chosen plan into action. (7) Following up: monitoring progress, making adjustments as needed, and evaluating the results.  Effective planning ensures efficient resource utilization and increases the likelihood of achieving organizational goals.  For example, a business might plan its production by forecasting demand, acquiring resources, and scheduling production runs to meet customer needs.  A student might plan their studies by setting study goals, creating a timetable, and allocating time for different subjects.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q39',
                    
                    number: '22(a)',
                    text: `Define financial management. What are the objectives of financial management?`,
                    answer: `Financial management is concerned with the efficient and effective management of an organisation's finances.  Its primary goal is to maximise the value of the firm for its owners.  This involves making sound decisions regarding investment, financing, and dividend policy.  The objectives of financial management include maximising shareholder wealth, which translates to maximising the market price of the company's shares.  Other objectives include ensuring profitability, maintaining liquidity, achieving efficient resource allocation, and managing risk effectively.  Profitability is crucial for survival and growth, while liquidity ensures the firm can meet its short-term obligations. Efficient resource allocation involves using funds in the most productive ventures, and risk management aims to minimise potential losses from various sources.  These objectives are interconnected and often require trade-offs. For example, pursuing high growth (and potentially higher profits) might necessitate taking on more debt, increasing financial risk.  A balanced approach is crucial to achieve long-term sustainable growth and value creation.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q40',
                    
                    number: '22(b)',
                    text: `What is capital structure? Mention few factors that influence capital structure.`,
                    answer: `Capital structure refers to the mix of debt and equity financing used by a company to fund its operations and growth.  It represents the proportion of a firm's capital that comes from various sources like equity shares, preference shares, debentures, bonds, and retained earnings.  Factors influencing capital structure include the cost of debt and equity, the firm's risk profile (financial risk and business risk), the tax rate (interest on debt is tax-deductible), the firm's growth opportunities, and the availability of collateral.  A company's financial leverage, which is the proportion of debt in its capital structure, also plays a crucial role.  The optimal capital structure aims to minimize the weighted average cost of capital (WACC) while maintaining a manageable level of financial risk.  The choice of capital structure is a strategic decision that significantly impacts a firm's profitability and value.`,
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
          <h1>Business Studies PYQ Solutions - 2019</h1>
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

export default ExamSolutions1912Busi;
