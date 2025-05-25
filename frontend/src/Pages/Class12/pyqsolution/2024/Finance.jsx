import React, { useState } from 'react';

const ExamSolutions2412finance = () => {
  const [expandedQuestions, setExpandedQuestions] = useState({});
  const [activeSection, setActiveSection] = useState('new-course');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleQuestion = (questionId) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const toggleAllQuestions = (expand) => {
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    
            'new-course': [
                
                {
                    id: 'q1',
                    
                    number: '1(a)',
                    text: `When was the RBI established?`,
                    answer: `The Reserve Bank of India (RBI) was established on 1 April 1935.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1(b)',
                    text: `Which is the first development bank of India?`,
                    answer: `Industrial Finance Corporation of India (IFCI).`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '2',
                    text: `A money market is the market for short-term funds. (State whether true or false)`,
                    answer: `True.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '3',
                    text: `What is meant by the rate of exchange in the foreign exchange market?`,
                    answer: `The rate of exchange in the foreign exchange market refers to the price of one currency in terms of another.  It indicates how many units of one currency are needed to buy one unit of another currency.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '4',
                    text: `What is meant by a merchant bank?`,
                    answer: `A merchant bank is a financial institution that provides a wide range of services to businesses, primarily focusing on underwriting securities and advising on mergers and acquisitions.  They do not typically accept deposits from the general public like commercial banks.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '5',
                    text: `Name two subsidiaries of SBI.`,
                    answer: `State Bank of India (SBI) has many subsidiaries.  Two examples are State Bank of Bikaner and Jaipur (SBBJ) and State Bank of Mysore (SBM).`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '6',
                    text: `Write two types of determining the value of money.`,
                    answer: `The value of money can be determined through its purchasing power and its exchange rate.  Purchasing power refers to the quantity of goods and services that can be bought with a unit of money.  Exchange rate refers to the rate at which one currency can be exchanged for another.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '7',
                    text: `What is meant by the proportional reserve system method of issuing notes?`,
                    answer: `In the proportional reserve system, the central bank is required to hold a certain proportion of its assets in the form of government securities or other specified assets.  The amount of notes it can issue is then directly proportional to the value of these reserves.  This system helps to control the money supply by limiting the amount of notes in circulation based on the bank's holdings of government securities.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '8',
                    text: `Write two features of the foreign exchange market.`,
                    answer: `Two features of the foreign exchange market are its decentralized nature, operating without a central location or governing body, and its high volume of transactions, involving the continuous exchange of currencies globally.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '9',
                    text: `Give the meaning of factoring.`,
                    answer: `Factoring is the process of finding two or more expressions whose product is the given expression.  It is essentially the reverse of expanding an expression using the distributive property.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '10',
                    text: `Write three objectives of IFCI.`,
                    answer: `IFCI's objectives include providing term loans and underwriting of debentures to industrial concerns, promoting the development of new industries, and assisting in the modernization and expansion of existing industries.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '11',
                    text: `Write three differences between lease and hire purchase.`,
                    answer: `Lease involves the temporary use of an asset for a specified period, with the ownership remaining with the lessor.  Hire purchase, on the other hand, is a form of credit purchase where the buyer makes periodic payments to the seller, eventually gaining ownership.  Finally, in a lease, the lessee doesn't acquire ownership at the end of the lease term, while in hire purchase, ownership transfers to the buyer upon completion of all payments.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '12',
                    text: `State the minimum reserve system of note issue.`,
                    answer: `The minimum reserve system of note issue requires the central bank to maintain a minimum percentage of its total note issue as reserves in the form of gold coins, gold bullion, and approved foreign securities.  This minimum percentage is specified by law.  The remaining amount can be issued as currency notes based on the demand.  This system allows for greater flexibility in note issue compared to a fully backed system.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '13',
                    text: `Write three functions of NABARD.`,
                    answer: `NABARD provides financial assistance to rural banks and other financial institutions involved in rural development.  It also undertakes refinancing of loans given to farmers and rural artisans.  Finally, NABARD plays a crucial role in developing and implementing rural development programmes.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '13(OR)',
                    text: `Briefly discuss the structure of the Indian money market.`,
                    answer: `The Indian money market is primarily composed of two segments: the organised and unorganised sectors.  The organised sector, regulated by the Reserve Bank of India (RBI), includes participants like commercial banks, co-operative banks, and specialised financial institutions.  These institutions deal in short-term debt instruments like treasury bills, commercial paper, and certificates of deposit.  The unorganised sector, on the other hand, comprises indigenous bankers, money lenders, and other informal sources of credit, operating outside the regulatory framework.  This sector caters largely to the needs of rural and informal economies, often with higher interest rates and less transparency.  The RBI plays a crucial role in regulating the organised sector, influencing liquidity and interest rates through various monetary policy tools to maintain stability in the money market.  The interaction between these organised and unorganised sectors significantly impacts the overall flow of funds within the Indian economy.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '14',
                    text: `Write five advantages of credit rating.`,
                    answer: `Credit rating agencies assess the creditworthiness of borrowers, providing crucial information for lenders.  Five advantages are: (1) Reduced information asymmetry:  Credit ratings reduce the information gap between lenders and borrowers, enabling lenders to make informed decisions. (2) Lower borrowing costs:  A high credit rating signals low risk, allowing borrowers to access loans at lower interest rates. (3) Increased access to credit:  A good credit rating improves a borrower's chances of securing loans, even larger amounts. (4) Better investment decisions: Investors use credit ratings to assess the risk associated with bonds and other debt instruments, aiding investment choices. (5) Enhanced market efficiency: Credit ratings contribute to a more efficient credit market by facilitating better allocation of capital.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '15',
                    text: `State the meaning of investing in mutual funds.`,
                    answer: `Investing in mutual funds means pooling your money with other investors to create a large sum that is then invested in a diversified portfolio of securities like stocks, bonds, and other assets.  A professional fund manager makes investment decisions on behalf of all investors, aiming to achieve specific investment objectives, such as capital appreciation or regular income.  This diversification reduces risk compared to investing in individual securities.  Essentially, it's a way to participate in the stock market or other markets without directly managing individual investments.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '16',
                    text: `What are the promotional functions of RBI?`,
                    answer: `The Reserve Bank of India (RBI) performs several promotional functions aimed at fostering healthy economic growth.  These include:  (i)  **Credit creation:** RBI influences the money supply through various instruments like CRR, SLR, and repo rate, thereby impacting credit availability in the economy.  A lower repo rate encourages banks to lend more, promoting credit creation and economic activity. (ii)  **Development of financial markets:** RBI actively promotes the development of a sound and efficient financial market infrastructure. This includes regulating and supervising various financial institutions, promoting the use of technology in financial transactions, and encouraging the development of new financial instruments. (iii)  **Providing financial assistance:** RBI extends financial assistance to banks and other financial institutions during times of crisis, ensuring the stability of the financial system. This prevents a domino effect and safeguards the interests of depositors. (iv)  **Promoting financial inclusion:** RBI actively works towards bringing more people into the formal financial system. This involves encouraging the opening of bank accounts, promoting digital payments, and extending financial services to rural and underserved areas.  (v)  **Maintaining exchange rate stability:** RBI intervenes in the foreign exchange market to manage the value of the Indian Rupee, promoting stability and confidence in the economy.  These promotional functions are crucial for maintaining macroeconomic stability and fostering sustainable economic growth, as highlighted in the NCERT textbook.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '17',
                    text: `Write a short note on the wholesale market of the foreign exchange market.`,
                    answer: `The wholesale market in the foreign exchange market refers to the interbank market where large financial institutions like banks, multinational corporations, and central banks trade currencies in large volumes.  These transactions are typically done over-the-counter (OTC), meaning there's no centralized exchange.  The market is characterized by high liquidity and low transaction costs due to the large size of trades.  Major players engage in arbitrage, speculation, and hedging activities, influencing exchange rates.  The wholesale market significantly impacts the exchange rates seen in the retail market, where individuals and smaller businesses exchange currencies.  It's crucial for international trade and capital flows, facilitating smooth functioning of the global economy.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '17(OR)',
                    text: `What are the advantages of private placement of new issue market?`,
                    answer: `Private placement offers several advantages.  It is a faster and less expensive method of raising capital compared to a public issue, as it bypasses the regulatory requirements and costs associated with a public offering.  It provides greater flexibility in terms of pricing and the terms of the issue.  Furthermore, it offers confidentiality, as the details of the issue are not made public.  This is particularly beneficial for companies that wish to avoid scrutiny or maintain a low profile.  Finally, it allows for a more targeted approach to raising capital, as the company can select specific investors who are likely to be interested in the investment.  These investors often have long-term investment horizons and are less likely to sell their shares quickly, providing greater stability for the company.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '18',
                    text: `State the functions of merchant banking.`,
                    answer: `Merchant banking encompasses a wide range of financial services offered to businesses and governments.  These services primarily focus on assisting clients in raising capital and managing their financial affairs.  Key functions include underwriting and issuing securities (like shares and bonds) in the primary market, helping companies with mergers and acquisitions, providing financial advisory services on various corporate strategies, and managing loan syndications.  They also offer portfolio management services and assist in raising capital through private placements.  Essentially, merchant banks act as intermediaries, connecting businesses seeking funds with investors providing capital.  Their expertise in financial markets enables them to structure complex financial transactions and manage risks effectively.`,
                    marks: '8',
                    type: 'long'
                }
            
            ]
        ,
            'old-course-(in-lieu-of-project-works)': [
                
                {
                    id: 'q22',
                    
                    number: '19',
                    text: `What are the objectives of the World Bank? Discuss.`,
                    answer: `The World Bank's primary objective is to reduce poverty and improve living standards in developing countries.  This is achieved through providing financial and technical assistance for development projects.  Specifically, it focuses on supporting infrastructure development (like roads, power, and irrigation), promoting sustainable economic growth, and investing in human capital (education and healthcare).  The Bank also plays a crucial role in promoting good governance and institutional reforms in borrowing countries, aiming to create a stable environment for sustainable development.  Its lending operations are guided by principles of sustainable development, environmental protection, and social inclusion, ensuring projects benefit the poorest and most vulnerable sections of society.  For example, funding for rural electrification projects aims to improve livelihoods and access to essential services, while support for education initiatives contributes to human capital development and poverty reduction.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '20',
                    text: `Write five essential elements of a valid endorsement.`,
                    answer: `Five essential elements of a valid endorsement are:  (1) It must be made on the instrument itself; (2) It must be signed by the endorser; (3) It must be unconditional; (4) It must be written on the back of the negotiable instrument or on a paper attached to it (allonge); and (5) It must be made in accordance with the Negotiable Instruments Act.  An incomplete or ambiguous endorsement renders it invalid.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '21',
                    text: `Write the functions of IMF.`,
                    answer: `The International Monetary Fund (IMF) primarily works to foster global monetary cooperation, secure financial stability, facilitate international trade, promote high employment and sustainable economic growth, and reduce poverty around the world.  It achieves this through surveillance of member countries' economies, providing loans to countries facing balance of payments problems, and offering technical assistance to help countries strengthen their economic institutions and policies.  Specifically, the IMF provides financial assistance to countries experiencing economic crises, often with conditions attached to ensure responsible fiscal and monetary policies.  It also monitors global economic trends and provides policy advice to member countries.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '22',
                    text: `Explain the duties of a collecting banker.`,
                    answer: `A collecting banker acts as an agent for the customer, collecting payments on their behalf.  Their duties include receiving cheques and other negotiable instruments for collection, presenting these instruments to the drawee bank for payment, and crediting the customer's account upon successful collection.  They must exercise due diligence and reasonable care in handling the instruments, ensuring proper endorsement and timely presentation.  Failure to do so can render the bank liable for any losses incurred by the customer.  For example, if the banker fails to present a cheque within a reasonable time and the drawee bank becomes insolvent, the collecting banker may be held responsible for the loss.  They also have a duty to inform the customer of any discrepancies or problems encountered during the collection process.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '23',
                    text: `Write the functions of a stock exchange.`,
                    answer: `Stock exchanges perform several crucial functions.  Firstly, they provide a platform for buying and selling of existing securities, promoting liquidity in the market. This allows investors to easily convert their investments into cash. Secondly, they facilitate price discovery; the interaction of buyers and sellers determines the price of securities, reflecting their market value.  Thirdly, stock exchanges contribute to capital formation by enabling companies to raise capital through the issuance of new shares (Initial Public Offerings or IPOs).  Finally, they offer a regulated and transparent environment for trading, protecting investors from fraudulent activities and ensuring fair practices.  These functions are vital for the efficient allocation of capital and the growth of the economy.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '24',
                    text: `What are the objectives of LIC?`,
                    answer: `The Life Insurance Corporation of India (LIC) aims to provide financial security to individuals and their families.  Its objectives include mobilizing savings, providing life insurance coverage at affordable rates, and promoting financial inclusion.  Specifically, LIC seeks to cater to diverse needs through various insurance plans, ensuring risk protection and long-term financial stability for policyholders.  This involves managing and investing funds responsibly to ensure the solvency and growth of the corporation, ultimately contributing to national economic development.`,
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
          <h1>Finance PYQ Solutions - 2024</h1>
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
            key='New Course'
            className={activeSection === 'new-course' ? 'active' : ''}
            onClick={() => setActiveSection('new-course')}
          >
            New Course
          </button>
          
          <button
            key='Old Course (in lieu of Project Works)'
            className={activeSection === 'old-course-(in-lieu-of-project-works)' ? 'active' : ''}
            onClick={() => setActiveSection('old-course-(in-lieu-of-project-works)')}
          >
            Old Course (in lieu of Project Works)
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

export default ExamSolutions2412finance;
