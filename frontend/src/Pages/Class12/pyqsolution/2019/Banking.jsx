import React, { useState } from 'react';

const ExamSolutions1912Bank = () => {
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
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32','q33','q34','q35','q36'];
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
                    text: `In which year was Punjab National Bank established?`,
                    answer: `1894`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1(b)',
                    text: `What do you mean by ‘Group Banking’?`,
                    answer: `Group banking refers to a system where a group of individuals, usually from the same village or community, come together to form a self-help group (SHG) and collectively borrow loans from banks or other financial institutions.  This approach aims to improve access to credit for the poor and marginalized.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '1(c)',
                    text: `Write the full form of SIDBI.`,
                    answer: `Small Industries Development Bank of India`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '1(d)',
                    text: `Since which year has the RBI been issuing notes based on the Minimum Reserve System?`,
                    answer: `Since 1956.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '1(e)',
                    text: `NSE was set up in the year 1992/ 1993/ 1994/ 1995.`,
                    answer: `NSE was set up in 1992.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '1(f)',
                    text: `Commercial Banks are the main lenders in the money market. (State whether True or False)`,
                    answer: `False.  Commercial banks are important players, but not the *main* lenders in the money market.  Other institutions like the RBI and specialized financial institutions also play a significant role.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '1(g)',
                    text: `A “Not-Negotiable” crossing cheque can/cannot be transferred.`,
                    answer: `A “Not Negotiable” crossing cheque can be transferred, but the transferee gets no better title than the transferor possessed.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '1(h)',
                    text: `Give an example of Material Alteration.`,
                    answer: `Adding a false endorsement on a cheque.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '2',
                    text: `What is a Public Sector Bank?`,
                    answer: `A Public Sector Bank (PSB) is a bank where the majority of its ownership and control rests with the government.  These banks play a crucial role in the Indian economy, providing financial services to a wide range of individuals and businesses, including those in rural areas.  They are instrumental in implementing government policies related to financial inclusion and development.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '3',
                    text: `Mention two prohibitory functions of RBI.`,
                    answer: `The Reserve Bank of India (RBI) prohibits banks from lending beyond a certain limit to a single borrower, thus maintaining financial stability and preventing excessive risk concentration.  Secondly, RBI regulates the minimum cash reserve ratio (CRR) that commercial banks must maintain, controlling the money supply and inflation.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '4',
                    text: `State any two functions of a Stock Exchange.`,
                    answer: `Stock exchanges provide a platform for buying and selling of existing securities, thereby facilitating price discovery.  They also help in mobilising savings and channelling them into productive investment.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '5',
                    text: `Who can cross a cheque?`,
                    answer: `Only the drawer of a cheque can cross it.  Crossing a cheque means drawing two parallel transverse lines across its face, optionally with the words "and company" or "not negotiable" written between the lines.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '6',
                    text: `State the meaning of ‘Bank Draft’.`,
                    answer: `A bank draft is a payment instrument issued by a bank on behalf of a customer.  It guarantees payment to the payee, ensuring the recipient receives the funds.  It's essentially a cheque drawn by the bank itself, making it a safer and more reliable mode of payment than a personal cheque.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '7',
                    text: `What is ‘payment in due course’?`,
                    answer: `Payment in due course refers to a payment made to the holder of a negotiable instrument (like a cheque or bill of exchange) in good faith, without notice of any defect in the title of the person making the payment, and at or after maturity.  It implies that the payer had no reason to suspect any irregularity or wrongdoing concerning the instrument.  This is crucial because a payment made in due course protects the payer from subsequent claims by the true owner if the instrument was acquired dishonestly by the payee.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '8',
                    text: `State any three differences between a Promissory Note and a Cheque.`,
                    answer: `A promissory note is an unconditional promise in writing made by one person to another, signed by the maker, engaging to pay on demand or at a fixed or determinable future time, a sum certain in money to, or to the order of, a specified person or to bearer.  A cheque, on the other hand, is a bill of exchange drawn on a specified banker and payable on demand.  Firstly, a promissory note is a two-party instrument (maker and payee), while a cheque involves three parties (drawer, drawee, and payee). Secondly, a promissory note is a promise to pay, whereas a cheque is an order to pay.  Finally, a promissory note is not payable on demand; it has a fixed maturity date, unlike a cheque which is always payable on demand.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '9',
                    text: `Write a note on ‘Scheduled Bank’.`,
                    answer: `Scheduled banks are commercial banks included in the Second Schedule of the Reserve Bank of India (RBI) Act, 1934.  This inclusion signifies that they meet certain criteria set by the RBI, ensuring a level of financial soundness and stability.  They are subject to greater regulatory oversight and supervision by the RBI, contributing to the stability of the Indian financial system.  Being a scheduled bank allows them access to various RBI facilities and services.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '10',
                    text: `What are the various sub-markets of the money market?`,
                    answer: `The money market comprises several sub-markets dealing in short-term debt instruments.  These include the call money market (for very short-term loans between banks), the treasury bill market (dealing in government short-term debt), the commercial paper market (short-term borrowing by large corporations), and the certificate of deposit market (short-term deposits with banks).  These markets facilitate short-term borrowing and lending, crucial for maintaining liquidity in the financial system.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '11',
                    text: `What are the main functions of the World Bank?`,
                    answer: `The World Bank's main functions are to provide financial and technical assistance to developing countries for their economic reconstruction and development.  This includes lending money for infrastructure projects, promoting sustainable development, and offering technical expertise in various sectors like agriculture, education, and health.  It also plays a crucial role in poverty reduction through various programs and initiatives.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '11 (Or)',
                    text: `Describe briefly the Statutory Liquidity Ratio.`,
                    answer: `Statutory Liquidity Ratio (SLR) is a minimum percentage of deposits that commercial banks are required by the Reserve Bank of India (RBI) to maintain in the form of liquid assets.  These assets include cash, gold, and government securities.  The SLR ensures that banks have enough liquid funds to meet their day-to-day obligations and maintain financial stability.  A higher SLR implies reduced lending capacity of banks.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '12',
                    text: `What are the main achievements of the nationalisation of banks in India?`,
                    answer: `Nationalisation of banks in India, primarily in 1969 and 1980, led to several significant achievements.  It expanded banking services to rural and underserved areas, promoting financial inclusion.  Credit flow to priority sectors like agriculture and small-scale industries increased significantly, boosting economic development.  It also strengthened the banking system's stability and control, reducing regional disparities in credit availability.  Furthermore, it facilitated government's ability to implement monetary policies effectively and channel credit towards national priorities.  The nationalised banks played a crucial role in mobilising savings and directing them towards productive investments, contributing to overall economic growth.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '12 (Or)',
                    text: `Write a brief note on the State Bank of India.`,
                    answer: `The State Bank of India (SBI) is India's largest commercial bank,  nationalized in 1955.  It plays a crucial role in the Indian financial system, providing a wide range of banking services to individuals and businesses.  Its origins trace back to the Bank of Bengal, established in 1806, which later merged with other Presidency banks to form the Imperial Bank of India.  Post-independence, the Imperial Bank was nationalized, becoming the SBI, expanding its reach across the country and contributing significantly to financial inclusion and economic development.  SBI's operations encompass various aspects of banking, including deposit mobilization, lending, foreign exchange transactions, and investment banking.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '13',
                    text: `What are the different functions performed by RBI as a Banker of Government?`,
                    answer: `The Reserve Bank of India (RBI) acts as the banker to the government, performing several crucial functions.  It manages the government's accounts, receiving and making payments on its behalf.  This includes handling tax revenues, managing government borrowings through the issue of treasury bills and government securities, and making payments for government expenditure.  RBI also advises the government on financial matters and assists in implementing monetary policy to achieve macroeconomic stability.  Furthermore, RBI manages the government's foreign exchange reserves, playing a vital role in maintaining the country's external value and stability.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '14',
                    text: `Show the differences between the capital market and the money market.`,
                    answer: `Capital markets deal with long-term securities like shares and debentures having maturity period exceeding one year.  Money markets, on the other hand, deal with short-term debt instruments with maturity periods of less than one year, such as treasury bills and commercial paper.  Capital market instruments are used for long-term investments and financing, while money market instruments are used for short-term borrowing and lending needs.  The trading of securities in the capital market is done through stock exchanges, while money market transactions often occur over-the-counter.  Finally, capital market instruments are generally less liquid than money market instruments.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '14 (Or)',
                    text: `Mention five advantages of Mutual Funds.`,
                    answer: `Mutual funds offer several advantages.  Firstly, they provide professional management, meaning your investments are handled by experts. Secondly, they offer diversification, spreading your risk across various securities, reducing the impact of poor performance in a single investment.  Thirdly, mutual funds are relatively easy to buy and sell, providing liquidity. Fourthly, they offer convenience, simplifying the investment process and reducing administrative burden. Finally, they are accessible to small investors, allowing participation with even small amounts of capital.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '15',
                    text: `Discuss the advantages of Internet Banking.`,
                    answer: `Internet banking offers several advantages.  It provides 24/7 access to accounts, allowing customers to check balances, transfer funds, and pay bills at their convenience, unlike traditional banking with limited operational hours.  Transactions are faster and more efficient, eliminating the need for physical visits to branches, saving time and travel costs.  Internet banking also enhances security through features like strong passwords and encryption, protecting sensitive financial information.  Furthermore, it offers a wider range of services beyond basic transactions, including investment options and loan applications, all accessible from a single platform.  Finally, it promotes financial inclusion by extending banking services to remote areas with limited access to physical branches.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '16',
                    text: `Explain the position of a collecting banker as a holder for value.`,
                    answer: `A collecting banker, while not a true holder in due course, enjoys a privileged position akin to one.  They receive a cheque for collection from their customer (the drawer) and act as an agent.  The banker doesn't acquire the cheque for consideration in the same way a buyer does. However,  the banker gives value by crediting the customer's account provisionally. This provisional credit constitutes value given in good faith.  If the cheque is dishonoured, the banker can debit the customer's account, reversing the provisional credit.  This position protects the banker against claims from the true owner of the cheque if the customer's title is defective, provided the banker acted without notice of any defect.  The banker's rights are derived from the customer's rights, but the provisional credit provides a degree of protection, making them a holder for value in a practical sense, though not strictly under the legal definition of a holder in due course.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '17',
                    text: `Distinguish between Endorsement in Blank and Special Endorsement.`,
                    answer: `Endorsement in blank involves simply signing the back of the cheque without specifying the payee.  This makes the cheque bearer instrument, meaning anyone who possesses it can cash it.  A special endorsement, on the other hand, specifies the name of the payee to whom the cheque is payable.  This restricts the payment to only the named individual and makes the cheque order instrument, requiring proper identification and endorsement by the specified payee before encashment.  For example,  "Pay to X" is a special endorsement, while just a signature is a blank endorsement.  The blank endorsement is riskier as it can be easily misused, while a special endorsement provides greater security.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '17 (Or)',
                    text: `Write a note on Non-Banking Financial Institutions.`,
                    answer: `Non-Banking Financial Institutions (NBFCs) are financial institutions that provide banking services but are not regulated by banking regulations.  They offer a range of financial services including loans, investments, and other financial products. Unlike banks, NBFCs cannot accept demand deposits; they primarily rely on borrowing and raising capital from other sources.  Examples include investment companies, chit funds, and loan companies.  They play a crucial role in supplementing the banking sector, particularly in reaching underserved segments of the population.  However, they are subject to different regulatory frameworks than banks, and their operations are governed by specific legislation.  Their activities contribute to the financial inclusion and economic growth of the country.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '18',
                    text: `Discuss the objectives and functions of LIC.`,
                    answer: `LIC, or Life Insurance Corporation of India, was established to provide life insurance services to the Indian population.  Its primary objective is to ensure financial security for individuals and their families in the event of death or other unforeseen circumstances.  This is achieved through various life insurance policies offering different coverage options and benefits.  LIC functions by collecting premiums from policyholders, investing these funds prudently, and paying out claims to beneficiaries upon the death of the insured or maturity of the policy.  It also plays a crucial role in mobilizing savings and channeling them into productive investments, contributing to national development.  Furthermore, LIC offers various social security schemes and caters to diverse needs, promoting financial inclusion and stability within the Indian economy.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '18 (Or)',
                    text: `Discuss various sources of a bank’s own funds.`,
                    answer: `A bank's own funds, also known as its capital, are crucial for its operations and solvency.  These funds act as a buffer against losses and provide confidence to depositors and creditors.  The primary sources include:  (i) Share capital: This comprises the funds raised by issuing shares to shareholders.  (ii) Reserves and surplus:  Profits retained by the bank after meeting expenses and paying dividends contribute to reserves, strengthening its capital base. (iii)  Borrowings from other banks and financial institutions: Banks can borrow funds from other banks or financial institutions to augment their capital base, though this increases their liabilities.  (iv)  Retained earnings:  Profits not distributed as dividends are reinvested in the bank, increasing its capital.  These sources ensure the bank has sufficient funds to meet its operational needs, lend to borrowers, and maintain its financial stability.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '19',
                    text: `Discuss the General utility services rendered by commercial banks.`,
                    answer: `Commercial banks provide a range of general utility services crucial for the smooth functioning of the economy.  These include accepting deposits, the most fundamental function, where they receive funds from individuals and firms in various forms like savings accounts, current accounts, and fixed deposits.  This mobilization of savings is then channeled into productive investments.  Secondly, they provide lending services, offering loans and advances to individuals and businesses for various purposes like consumption, investment, and working capital.  This credit creation is a key role in stimulating economic activity.  Thirdly, banks facilitate payments through various instruments like cheques, demand drafts, and electronic fund transfers, making transactions efficient and secure.  Furthermore, they offer ancillary services such as locker facilities for safekeeping of valuables, and increasingly, online banking and other digital financial services, enhancing accessibility and convenience.  These services contribute significantly to the financial inclusion and overall economic development of a nation.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q32',
                    
                    number: '19 (Or)',
                    text: `Write the distinction between RBI and a Commercial Bank.`,
                    answer: `The Reserve Bank of India (RBI) is the central bank of India, while commercial banks are private or public sector banks that deal directly with the public.  RBI's primary function is to regulate the monetary policy of the country, maintaining price stability and managing the country's foreign exchange reserves.  Commercial banks, on the other hand, primarily focus on accepting deposits from the public and providing loans for various purposes.  RBI acts as a banker to the government and other banks, while commercial banks cater to individual and business customers.  RBI's operations are aimed at the overall health of the financial system, whereas commercial banks focus on profit maximization through lending and investment activities.  RBI sets the cash reserve ratio (CRR) and statutory liquidity ratio (SLR) for commercial banks, demonstrating its supervisory role.  Finally, RBI issues currency notes, while commercial banks issue cheques and demand drafts.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q33',
                    
                    number: '20',
                    text: `Discuss the circumstances under which the paying banker can refuse payment of a customer’s cheque.`,
                    answer: `A paying banker can refuse payment of a customer's cheque under several circumstances, as outlined in the Negotiable Instruments Act.  These include when the cheque is presented after the expiry of its validity period (usually six months from the date of issue).  Payment can also be refused if the cheque is materially altered, meaning changes have been made that affect its value or payee.  Insufficient funds in the drawer's account (a common reason) will lead to dishonour.  The banker can also refuse payment if the signature on the cheque doesn't match the specimen signature held by the bank, indicating potential forgery.  Furthermore, if the cheque is presented for payment after the death of the drawer, or if a stop payment order has been issued by the drawer, the bank is justified in refusing payment.  Finally, if the cheque is post-dated (dated for a future date) and presented before that date, the bank can refuse payment.  These are all situations where the bank is legally protected from liability for refusing payment.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q34',
                    
                    number: '21',
                    text: `Discuss the principles followed by banks in granting loans and advances.`,
                    answer: `Banks follow several principles while granting loans and advances.  Firstly, they assess the creditworthiness of the borrower, considering factors like their repayment capacity, credit history (CIBIL score), and the purpose of the loan. This involves a thorough analysis of the borrower's income, assets, and liabilities. Secondly, the bank examines the viability and profitability of the project or purpose for which the loan is sought.  This ensures that the loan is used productively and increases the chances of repayment.  Thirdly, banks maintain a diversified loan portfolio, spreading their risk across various sectors and borrowers to minimize potential losses.  They also consider the collateral or security offered by the borrower, which acts as a safeguard in case of loan default.  Finally, banks adhere to regulatory guidelines and internal policies set by the Reserve Bank of India (RBI) regarding loan disbursement and risk management.  These guidelines ensure responsible lending practices and protect the interests of both the bank and the borrower.  For example, a bank might refuse a loan to an individual with a poor credit history or a business plan lacking financial feasibility, even if collateral is offered.  The bank's decision also depends on the prevailing interest rates and the overall economic conditions.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q35',
                    
                    number: '22',
                    text: `What are the different types of Financial market? Write a brief note on the Foreign Exchange Market.`,
                    answer: `Financial markets are broadly classified into money market and capital market.  The money market deals with short-term funds (less than one year), while the capital market deals with long-term funds (more than one year).  Further, capital markets are divided into primary and secondary markets. The primary market deals with new issues of securities, while the secondary market deals with the trading of existing securities.  Other important financial markets include the foreign exchange market, derivatives market, and insurance market.

The Foreign Exchange Market (Forex or FX market) is a global decentralized market for the trading of currencies. It is the largest and most liquid market in the world.  Participants include banks, multinational corporations, central banks, and individual investors.  The market operates 24 hours a day, across different time zones.  Exchange rates, determined by supply and demand, constantly fluctuate.  These fluctuations are influenced by various factors, including economic growth, interest rates, political stability, and speculation.  The Forex market facilitates international trade and investment by enabling the conversion of one currency into another.  Transactions involve buying and selling currencies in pairs (e.g., USD/INR, EUR/USD).  The market uses various mechanisms like spot trading (immediate exchange) and forward contracts (future exchange at a predetermined rate) to manage currency risk.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q36',
                    
                    number: '22 (Or)',
                    text: `What is a Development Bank? Explain the functions of Development Banks.`,
                    answer: `A development bank is a financial institution that provides long-term loans and other financial assistance for developmental projects.  These projects typically aim to promote economic growth and social progress in developing countries or specific regions within a country.  Their functions include providing credit for infrastructure development (like roads, power plants, irrigation systems), supporting industrial growth through loans to businesses, promoting agriculture and rural development via loans and technical assistance, and fostering entrepreneurship by providing funding to small and medium-sized enterprises (SMEs).  They often work in partnership with governments and international organizations to achieve their objectives, sometimes offering technical expertise alongside financial support.  Examples include the World Bank and regional development banks like the Asian Development Bank (ADB) which operate at the international level, and national development banks that operate within individual countries.  These banks often focus on projects with a long gestation period and potentially high social returns, even if they are not immediately commercially viable.`,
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
          <h1>Banking PYQ Solutions - 2019</h1>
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

     .cont   h2 {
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

export default ExamSolutions1912Bank;
