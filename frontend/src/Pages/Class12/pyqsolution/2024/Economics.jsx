import React, { useState } from 'react';

const ExamSolutions2412ecomcomm = () => {
  const [expandedQuestions, setExpandedQuestions] = useState({});
  const [activeSection, setActiveSection] = useState('part-a');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleQuestion = (questionId) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const toggleAllQuestions = (expand) => {
    const allQuestionIds = ['q1ai','q1aii','q1aiii','q1aiv','q1av','q1avi','q2i','q2ii','q2iii','q2iv','q2v','q2vi','q2vii','q3i','q3ii','q3iii','q4i','q4ii','q4iii','q4iv','q5i','q5ii','q5iii','q6i','q6ii','q6iii','q6iv','q6v','q6vi','q7i','q7ii','q7iii','q7iv','q7v','q7vi','q7vii','q8i','q8ii','q8iii','q8iv','q9i','q9ii','q9iii','q9iv','q10i','q10ii','q11i','q11ii','q11iii','q11iv','q11v','q11vi'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    
            'part-a': [
                
                {
                    id: 'q1ai',
                    question: `1(i). What is an intermediate good?`,
                    answer: `An intermediate good is a good that is used in the production of other goods and services.  It is not a final good that is directly consumed by consumers. For example, flour used by a baker to make bread is an intermediate good, while the bread itself is a final good.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1aii',
                    question: `1(ii). If MPS = 1, what is the value of MPC?`,
                    answer: `The sum of Marginal Propensity to Consume (MPC) and Marginal Propensity to Save (MPS) always equals 1.  Therefore, if MPS = 1, then MPC = 1 - MPS = 1 - 1 = 0.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1aiii',
                    question: `1(iii). Primary Deficit = Fiscal Deficit - _______ (Fill in the blank)`,
                    answer: `Primary Deficit = Fiscal Deficit - Interest Payments`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1aiv',
                    question: `1(iv). Which one of the following is not a quantitative credit control measure of the central bank?
(a) Bank rate
(b) Open market operation
(c) Variable reserve ratio
(d) Direct control`,
                    answer: `The correct answer is (d) Direct control. Bank rate, open market operations, and variable reserve ratio are all quantitative measures used by the central bank to control credit. Direct control involves qualitative measures.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1av',
                    question: `1(v). Write one merit of a flexible exchange rate.`,
                    answer: `One merit of a flexible exchange rate is that it automatically adjusts to balance payments imbalances.  A country experiencing a trade deficit will see its currency depreciate, making its exports cheaper and imports more expensive, thus helping to correct the deficit.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q1avi',
                    question: `1(vi). What is GDP deflator?`,
                    answer: `The GDP deflator is a measure of the price level of all domestically produced goods and services in an economy. It is calculated as the ratio of nominal GDP to real GDP, multiplied by 100.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q2i',
                    question: `2(i). Differentiate between capital expenditure and revenue expenditure.`,
                    answer: `Capital expenditure is spending on assets that benefit the economy for more than one year (e.g., infrastructure projects). Revenue expenditure is spending on day-to-day operations that don't create assets (e.g., salaries, subsidies).`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2ii',
                    question: `2(ii). What are the components of high-powered money?`,
                    answer: `High-powered money (monetary base) consists of currency in circulation with the public and commercial banks' reserves with the central bank.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2iii',
                    question: `2(iii). What are the transactions that are included in the capital account of the balance of payments?`,
                    answer: `The capital account includes transactions related to capital flows, such as foreign direct investment, portfolio investment, loans, and debt repayments.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2iv',
                    question: `2(iv). Define personal income and personal disposable income.`,
                    answer: `Personal income is the total income received by individuals in a country. Personal disposable income is personal income less direct taxes and social security contributions.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2v',
                    question: `2(v). As a result of an increase in investment by Rs. 125 crores, national income increases by 500 crores. Calculate the value of the multiplier.`,
                    answer: `The multiplier (k) is calculated as the change in national income divided by the change in investment: k = ΔY / ΔI = 500 crores / 125 crores = 4.  The value of the multiplier is 4.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2vi',
                    question: `2(vi). Distinguish between stock and flow.`,
                    answer: `A stock is a quantity measured at a point in time (e.g., capital stock). A flow is a quantity measured over a period of time (e.g., investment).`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q2vii',
                    question: `2(vii). Write any two implications of revenue deficit.`,
                    answer: `Two implications of a revenue deficit are increased borrowing and inflationary pressures.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q3i',
                    question: `3(i). Write any three limitations of the barter system.`,
                    answer: `Three limitations of the barter system are the double coincidence of wants problem, the lack of a common unit of account, and the difficulty in storing value.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q3ii',
                    question: `3(ii). What is a balance of payments deficit? Write two causes of a balance of payments deficit.`,
                    answer: `A balance of payments deficit occurs when a country's total payments to other countries exceed its total receipts from other countries. Two causes are a trade deficit and excessive capital outflow.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q3iii',
                    question: `3(iii). Write a short note on: Autonomous and Induced Investment.`,
                    answer: `Autonomous investment is investment that is independent of the level of income, while induced investment is investment that is dependent on the level of income.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q4i',
                    question: `4(i). Discuss the motives of demand for money? What is liquidity preference?`,
                    answer: `Motives for demand for money include transactions, precautionary, and speculative motives. Liquidity preference refers to the desire to hold money in liquid form rather than investing it.`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q4ii',
                    question: `4(ii). Briefly discuss the income method of calculating national income. From the following data calculate Gross National Product at market price (GNPmp). 4+2=6
(in Rupees crore)
(i) Mixed income of self-employed 400
(ii) Compensation of employees 500
(iii) Net factor income from abroad (-20)
(iv) Net Indirect Taxes 100
(v) Consumption of fixed capital 120
(vi) Profits 350
(vii) Rent 100
(viii) Interest 150`,
                    answer: `The income method sums up all factor incomes (wages, rent, interest, profit) to arrive at national income.  GNPmp = Compensation of employees + Mixed income of self-employed + Operating surplus + Net factor income from abroad + Net indirect taxes + Consumption of fixed capital = 500 + 400 + (350 + 100 + 150) + (-20) + 100 + 120 = 1700 crore`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q4iii',
                    question: `4(iii). Discuss the functions of a commercial bank.`,
                    answer: `Commercial banks perform functions such as accepting deposits, providing loans, facilitating payments, and offering other financial services.`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q4iv',
                    question: `4(iv). Define aggregate demand and aggregate supply. Complete the following table and determine the equilibrium level of income: 2+4=6
Aggregate Consumption Savings Investment Aggregate
Supply Demand
(AS) (C) (S) (I) (AD)`,
                    answer: `Aggregate demand (AD) is the total demand for goods and services in an economy at a given price level. Aggregate supply (AS) is the total supply of goods and services in an economy at a given price level. Equilibrium income occurs where AD = AS.  The table needs to be completed by calculating S = AS - C and AD = C + I. Equilibrium is where AD = AS.  (Note:  The provided table is incomplete and requires numerical values to solve for equilibrium income.)`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q5i',
                    question: `5(i). What is fiscal policy? Discuss the impact of changes in government expenditure and changes in taxes on equilibrium income. 2+3+3=8`,
                    answer: `Fiscal policy involves the government's use of spending and taxation to influence the economy. An increase in government expenditure increases aggregate demand, raising equilibrium income. An increase in taxes reduces disposable income, lowering aggregate demand and equilibrium income.`,
                    marks: '8',
                    options: []
                }
            ,
                {
                    id: 'q5ii',
                    question: `5(ii). Explain the determination of the exchange rate under a flexible exchange rate system.`,
                    answer: `Under a flexible exchange rate system, the exchange rate is determined by the forces of supply and demand in the foreign exchange market.  Increased demand for a currency leads to appreciation, while decreased demand leads to depreciation.`,
                    marks: '8',
                    options: []
                }
            ,
                {
                    id: 'q5iii',
                    question: `5(iii). Write short notes on: 4+4=8
(a) Demonetisation
(b) Fiscal Responsibility and Budget Management Act, 2003`,
                    answer: `Demonetisation is the act of removing currency from circulation.  The Fiscal Responsibility and Budget Management Act, 2003, aims to improve fiscal discipline in India by setting targets for fiscal deficits and public debt.`,
                    marks: '8',
                    options: []
                }
            
            ]
        ,
            'part-b': [
                
                {
                    id: 'q6i',
                    question: `6(i). What is an underdeveloped economy?`,
                    answer: `An underdeveloped economy is characterized by low per capita income, low levels of industrialization, high poverty rates, and limited infrastructure.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q6ii',
                    question: `6(ii). In which year was the World Trade Organisation (WTO) formed?`,
                    answer: `The World Trade Organization (WTO) was formed in 1995.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q6iii',
                    question: `6(iii). Write the full form of SHG.`,
                    answer: `SHG stands for Self-Help Group.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q6iv',
                    question: `6(iv). Write one objective of NITI Aayog.`,
                    answer: `One objective of NITI Aayog is to foster cooperative federalism.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q6v',
                    question: `6(v). The Golden revolution was related to —
(a) fish production
(b) horticulture production
(c) milk production
(d) agriculture production (Choose the correct option)`,
                    answer: `The correct option is (b) horticulture production.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q6vi',
                    question: `6(vi). Define privatisation.`,
                    answer: `Privatisation is the transfer of ownership or control of a business, industry, or service from the public sector to the private sector.`,
                    marks: '1',
                    options: []
                }
            ,
                {
                    id: 'q7i',
                    question: `7(i). Mention two non-institutional sources of rural credit.`,
                    answer: `Two non-institutional sources of rural credit are moneylenders and traders.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q7ii',
                    question: `7(ii). Write two long-term goals of Five Year Plans of India.`,
                    answer: `Two long-term goals of India's Five Year Plans have been self-reliance and poverty reduction.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q7iii',
                    question: `7(iii). Mention two types of unemployment prevalent in the agriculture sector of India.`,
                    answer: `Two types of unemployment prevalent in India's agricultural sector are disguised unemployment and seasonal unemployment.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q7iv',
                    question: `7(iv). What is the importance of the green revolution in Indian agriculture?`,
                    answer: `The Green Revolution significantly increased food grain production in India, contributing to food security.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q7v',
                    question: `7(v). Write two positive effects of LPG policies in the Indian economy.`,
                    answer: `Two positive effects of LPG (Liberalization, Privatization, Globalization) policies are increased competition and economic growth.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q7vi',
                    question: `7(vi). Write two merits of globalisation.`,
                    answer: `Two merits of globalization are increased trade and access to technology.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q7vii',
                    question: `7(vii). Mention two objectives of disinvestment.`,
                    answer: `Two objectives of disinvestment are to reduce the fiscal deficit and improve efficiency.`,
                    marks: '2',
                    options: []
                }
            ,
                {
                    id: 'q8i',
                    question: `8(i). Write a note on Industrial Policy Resolution, 1956.`,
                    answer: `The Industrial Policy Resolution of 1956 aimed to establish a mixed economy with both public and private sectors playing significant roles in industrial development.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q8ii',
                    question: `8(ii). Briefly discuss any one serious environmental problem India is facing at present.`,
                    answer: `One serious environmental problem India faces is air pollution, particularly in urban areas.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q8iii',
                    question: `8(iii). Discuss the composition of India’s foreign trade on the eve of independence.`,
                    answer: `On the eve of independence, India's foreign trade was largely focused on primary commodities, with a significant dependence on exports of agricultural products and imports of manufactured goods.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q8iv',
                    question: `8(iv). Explain the role and importance of education in human capital formation.`,
                    answer: `Education plays a crucial role in human capital formation by improving skills, knowledge, and productivity.`,
                    marks: '3',
                    options: []
                }
            ,
                {
                    id: 'q9i',
                    question: `9(i). Write a comparative note for India, China and Pakistan on the basis of:
(a) Demographic indicators
(b) Human development indicators`,
                    answer: `A comparative analysis of India, China, and Pakistan would show differences in population size, growth rates, life expectancy, literacy rates, and other relevant indicators.  (Note:  Specific data would be needed for a complete answer.)`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q9ii',
                    question: `9(ii). Briefly discuss the challenges India is facing in the context of employment.`,
                    answer: `Challenges in India's employment sector include high unemployment rates, particularly among youth, and a mismatch between skills and job requirements.`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q9iii',
                    question: `9(iii). What is economic reform? Explain the need for economic reforms in India. 1+5=6`,
                    answer: `Economic reforms are policy changes aimed at improving economic efficiency and growth.  India needed reforms to address issues such as low growth, high inflation, and inefficient public sector enterprises.`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q9iv',
                    question: `9(iv). Outline the common developmental successes and failures of India and Pakistan. 3+3=6`,
                    answer: `Both India and Pakistan have experienced periods of economic growth but also face challenges such as poverty, inequality, and infrastructure deficits.  (Note:  A detailed comparison requires specific data and analysis.)`,
                    marks: '6',
                    options: []
                }
            ,
                {
                    id: 'q10i',
                    question: `10(i). What do you understand by an agricultural marketing system? Discuss government measures to improve the agricultural marketing system in India. 2+6=8`,
                    answer: `An agricultural marketing system encompasses all activities involved in moving agricultural products from producers to consumers.  Government measures to improve the system include establishing regulated markets, providing storage facilities, and promoting farmer producer organizations.`,
                    marks: '8',
                    options: []
                }
            ,
                {
                    id: 'q10ii',
                    question: `10(ii). Analyse the concept of sustainable development. Also discuss the strategies for sustainable development. 4+4=8`,
                    answer: `Sustainable development aims to meet present needs without compromising the ability of future generations to meet their own needs. Strategies include promoting renewable energy, conserving resources, and protecting the environment.`,
                    marks: '8',
                    options: []
                }
            
            ]
        ,
            'part-c': [
                
                {
                    id: 'q11i',
                    question: `11(i). Write a critical note on public debt.`,
                    answer: `Public debt can stimulate economic activity but also carries risks such as increased interest payments and potential debt crises.  A critical note would analyze the benefits and drawbacks of public debt and discuss its management.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q11ii',
                    question: `11(ii). Discuss the sources of demand for foreign currency.`,
                    answer: `Sources of demand for foreign currency include imports, foreign investments, and tourism.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q11iii',
                    question: `11(iii). Can GDP be used as an index of a country’s welfare? Justify your answer.`,
                    answer: `GDP is a useful indicator of economic output but doesn't fully capture welfare, which also includes factors like income distribution, health, and environmental quality.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q11iv',
                    question: `11(iv). What is human capital? Discuss the sources of human capital.`,
                    answer: `Human capital refers to the skills, knowledge, and experience possessed by individuals. Sources include education, training, and healthcare.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q11v',
                    question: `11(v). Briefly write about India as a knowledge economy.`,
                    answer: `India is emerging as a knowledge economy, driven by its IT sector and growing expertise in various fields.  However, challenges remain in terms of education, infrastructure, and innovation.`,
                    marks: '5',
                    options: []
                }
            ,
                {
                    id: 'q11vi',
                    question: `11(vi). Discuss the circular flow of national income in a simple economy.`,
                    answer: `The circular flow model shows the flow of goods and services and money between households and firms in an economy.`,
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
          <h1>Economics PYQ Solutions - 2024</h1>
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
            key='PART-A'
            className={activeSection === 'part-a' ? 'active' : ''}
            onClick={() => setActiveSection('part-a')}
          >
            PART-A
          </button>
          
          <button
            key='PART-B'
            className={activeSection === 'part-b' ? 'active' : ''}
            onClick={() => setActiveSection('part-b')}
          >
            PART-B
          </button>
          
          <button
            key='PART-C'
            className={activeSection === 'part-c' ? 'active' : ''}
            onClick={() => setActiveSection('part-c')}
          >
            PART-C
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

export default ExamSolutions2412ecomcomm;
