import React, { useState } from 'react';

const ExamSolutions2212finance = () => {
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
                    text: `In which year ‘Lead Bank Scheme’ was introduced ?`,
                    answer: `1969`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1(b)',
                    text: `Who issues one-rupee note ?`,
                    answer: `The Reserve Bank of India (RBI) does not issue one-rupee notes.  They are issued by the Ministry of Finance, Government of India.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '1(c)',
                    text: `Write the full form of OCTEL.`,
                    answer: `Optical Character Recognition Technology and Language.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '1(d)',
                    text: `FCI was established in :`,
                    answer: `1965`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '1(e)',
                    text: `State the meaning of Hundi.`,
                    answer: `A Hundi was a bill of exchange used extensively in India during the pre-colonial and colonial periods.  It functioned as a credit instrument facilitating the transfer of money over long distances.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '1(f)',
                    text: `Define General Crossing of a cheque.`,
                    answer: `A general crossing is a cheque that has two parallel transverse lines drawn across its face, with or without the words "and company" or "not negotiable" between the lines.  This makes the cheque payable only through a bank.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '1(g)',
                    text: `What is meant by Bank Overdraft ?`,
                    answer: `Bank overdraft is a facility offered by banks to their account holders, allowing them to withdraw more money than they have in their account.  It is essentially a short-term loan.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '1(h)',
                    text: `Name two subsidiaries of SBI.`,
                    answer: `State Bank of Bikaner and Jaipur (SBBJ) and State Bank of Travancore (SBT).`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '2',
                    text: `Write a note on Presidency Banks.`,
                    answer: `Presidency banks were established in the three major cities of British India – Calcutta, Bombay, and Madras – during the early 19th century.  They acted as the government's bankers, handling its revenue and expenditure.  Unlike other banks, they enjoyed a privileged position, receiving government patronage and support.  Their role was crucial in the development of the Indian financial system, though their operations were primarily focused on government transactions.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '3',
                    text: `What is the meaning of underwriting ?`,
                    answer: `Underwriting is the process by which an underwriter (typically an investment bank) assesses and assumes the financial risk of an offering of securities, such as shares or bonds, by a company.  It involves guaranteeing the sale of the securities at a predetermined price, thereby reducing the risk for the issuing company.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '4',
                    text: `Write two objectives of IBRD.`,
                    answer: `To foster economic development and reduce poverty in member countries by providing loans and technical assistance for various development projects.  To promote international monetary cooperation and facilitate the balanced growth of international trade.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '5',
                    text: `What is a Post-dated Cheque ?`,
                    answer: `A post-dated cheque is a cheque that is written with a future date.  The bank will not honour the cheque until the specified date arrives.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '6',
                    text: `Who is a Paying Banker ?`,
                    answer: `A paying banker is a banker who undertakes to pay a cheque or other negotiable instrument drawn upon him.  This essentially means they are responsible for honouring the payment instructions embedded within the instrument.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '7',
                    text: `Write three differences between current account and saving deposit account.`,
                    answer: `Saving deposit accounts offer cheque-book facility, whereas current accounts usually do not.  Current accounts typically have a higher minimum balance requirement compared to saving accounts.  Interest rates on saving accounts are generally higher than those offered on current accounts.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '8',
                    text: `Write three objectives of Money Market.`,
                    answer: `The primary objectives of the money market are: (i) providing short-term funds to businesses and individuals; (ii) facilitating the smooth functioning of the payment system by enabling quick and efficient transfer of funds; and (iii) regulating the money supply and interest rates to maintain macroeconomic stability.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '9',
                    text: `Write three functions of NABARD.`,
                    answer: `NABARD provides financial assistance to rural banks and other financial institutions involved in rural development.  It also undertakes refinancing of loans for agricultural and rural development activities. Finally, NABARD plays a crucial role in developing and implementing rural development schemes and policies.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '10',
                    text: `Write a note on Endorsement in blank.`,
                    answer: `Endorsement in blank is a type of endorsement where the endorser simply signs their name on the back of the negotiable instrument, without specifying the endorsee's name.  This makes the instrument payable to the bearer, meaning anyone who possesses it can claim payment.  It is the simplest form of endorsement but carries the highest risk of loss or theft as anyone can cash it.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '11',
                    text: `Under what circumstances banker must pay a cheque ?`,
                    answer: `A banker must pay a cheque presented to him if it is properly drawn, contains no apparent forgery or alteration, and there are sufficient funds in the drawer's account to cover the amount.  The cheque must also be presented within a reasonable time and not be stale.  Furthermore, the banker must not have received any notice of the drawer's death or insolvency.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '11 (OR)',
                    text: `State the minimum reserve system of note issue.`,
                    answer: `The minimum reserve system of note issue requires the central bank to maintain a minimum percentage of its total note issue as reserves in the form of gold and foreign exchange.  This minimum percentage is specified by law.  The remaining amount can be issued as currency notes based on the demand.  This system provides a degree of control over money supply but allows for flexibility in meeting the public's demand for currency.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '12',
                    text: `Write a note on social control of Commercial Bank.`,
                    answer: `Commercial banks operate within a framework of social control to ensure stability and prevent misuse of funds.  This control is exercised through various mechanisms.  The Reserve Bank of India (RBI), as the central bank, plays a crucial role by setting reserve requirements (CRR and SLR), influencing interest rates (repo and reverse repo rates), and regulating lending practices.  These measures control the money supply and credit creation, preventing excessive risk-taking by banks.  Further, the RBI monitors banks' financial health through regular inspections and audits, ensuring compliance with banking regulations and preventing fraudulent activities.  Government regulations, including those related to KYC norms and reporting requirements, also contribute to social control.  Finally, public awareness and consumer protection laws empower individuals to hold banks accountable for unethical practices, further strengthening social control over their operations.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '12 (OR)',
                    text: `Discuss the organisational set-up of the RBI.`,
                    answer: `The Reserve Bank of India (RBI) has a hierarchical organisational structure.  At the apex is the Central Board of Directors, appointed by the Government of India, which lays down the general policy and exercises overall control.  Below the Central Board are various departments, each responsible for specific functions like monetary policy, banking supervision, currency management, and exchange control.  These departments are further divided into various divisions and offices.  The Governor heads the RBI and is responsible for the day-to-day functioning.  The Deputy Governors assist the Governor in managing different aspects of the bank's operations.  This structure ensures efficient coordination and execution of RBI's diverse responsibilities in maintaining financial stability and regulating the Indian banking system.  The RBI also has regional offices across the country to facilitate its operations and supervision of banks in different regions.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '13',
                    text: `Discuss the features of Indian Capital Market.`,
                    answer: `The Indian capital market comprises the primary and secondary markets.  The primary market deals with new issues of securities, while the secondary market facilitates trading of existing securities.  Key features include a diverse range of instruments like equity shares, preference shares, debentures, and bonds.  It's characterized by the presence of both organized exchanges like the National Stock Exchange (NSE) and the Bombay Stock Exchange (BSE), and unorganized markets.  Regulation is a crucial feature, primarily undertaken by the Securities and Exchange Board of India (SEBI), which ensures transparency, fair practices, and investor protection.  The market is influenced by both domestic and global factors, exhibiting volatility influenced by economic conditions and investor sentiment.  Finally, the market plays a vital role in mobilizing savings and channeling them towards productive investments, contributing significantly to economic growth.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '13 (OR)',
                    text: `Write the functions of IMF.`,
                    answer: `The International Monetary Fund (IMF) primarily works to foster global monetary cooperation, secure financial stability, facilitate international trade, promote high employment and sustainable economic growth, and reduce poverty around the world.  It achieves this through surveillance of member countries' economies, providing loans to countries facing balance of payments problems, and offering technical assistance to help improve their economic management.  Specifically, the IMF provides financial assistance to countries experiencing balance of payments crises, often with conditions attached to ensure macroeconomic stability and structural reforms.  It also monitors the global economy and provides policy advice to member countries.  The IMF's activities aim to prevent and resolve financial crises, thereby contributing to a more stable and prosperous global economy.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '14',
                    text: `Write the features of Negotiable Instruments.`,
                    answer: `Negotiable instruments are instruments that can be transferred from one person to another by mere delivery or endorsement and delivery.  Key features include:  transferability (freely transferable by endorsement and delivery), negotiability (transfer of title and rights), certainty (clear terms and conditions), unconditional promise or order to pay a certain sum of money, and payable on demand or at a fixed or determinable future time.  These features ensure smooth and efficient transfer of funds and credit, forming the backbone of commercial transactions.  For instance, a promissory note, a bill of exchange, and a cheque are all examples of negotiable instruments that possess these characteristics, facilitating easy transfer of financial obligations.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '14 (OR)',
                    text: `Explain the duties of a Collecting Banker.`,
                    answer: `A collecting banker acts as an agent for the customer in collecting cheques and other negotiable instruments.  Their duties include receiving the instruments for collection, presenting them to the drawee bank for payment, and crediting the customer's account upon successful collection.  They must exercise due diligence and reasonable care in handling the instruments, ensuring proper endorsement and timely presentation.  Failure to do so can render them liable for any losses incurred.  For instance, if the banker fails to present a cheque within a reasonable time and the drawee bank becomes insolvent, the collecting banker may be held responsible for the loss to the customer.  They also have a duty to inform the customer of any dishonour of the instrument and to return the instrument to the customer.  Finally, they must maintain proper records of all collections undertaken.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '15',
                    text: `Write the functions of Stock Exchange.`,
                    answer: `Stock exchanges perform several crucial functions in a market economy.  They provide a platform for buying and selling of existing securities, facilitating the transfer of ownership. This enhances liquidity in the market, allowing investors to easily convert their investments into cash.  Furthermore, stock exchanges provide price discovery, determining the fair value of securities through the interaction of buyers and sellers.  This price transparency helps investors make informed decisions.  They also contribute to capital formation by enabling companies to raise capital through the issuance of new shares (Initial Public Offerings or IPOs). Finally, stock exchanges promote efficient allocation of capital by channeling funds from savers to businesses with promising investment opportunities.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '15 (OR)',
                    text: `What are the objectives of LIC ?`,
                    answer: `The Life Insurance Corporation of India (LIC) aims to provide financial security to individuals and their families.  Its objectives include mobilizing savings, providing life insurance coverage at affordable rates, and investing these savings for national development.  Specifically, LIC aims to cater to a wide range of individuals, including those in rural areas, and promote financial inclusion.  It also strives to offer a variety of insurance products to meet diverse needs and risk profiles.  Furthermore, LIC plays a crucial role in the Indian financial system by contributing to capital formation and economic growth through its investments.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '16',
                    text: `State the five differences between Bill of Exchange and Promissory Note.`,
                    answer: `A Bill of Exchange is a three-party instrument where the drawer orders the drawee to pay a certain sum to the payee.  A Promissory Note, conversely, is a two-party instrument where the maker promises to pay a certain sum to the payee.  Secondly, a Bill of Exchange involves three parties: drawer, drawee, and payee, while a Promissory Note involves only two: maker and payee.  Thirdly, a Bill of Exchange is an order to pay, while a Promissory Note is a promise to pay.  Fourthly, a Bill of Exchange is usually drawn for a specific purpose, like trade transactions, whereas a Promissory Note can be issued for various reasons, including loans. Finally,  acceptance is crucial for a Bill of Exchange; the drawee must accept the bill before it becomes legally binding.  A Promissory Note doesn't require acceptance; it's binding upon its creation.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '17',
                    text: `Write the circumstance under which a banker can dishonour a cheque.`,
                    answer: `A banker can dishonour a cheque under several circumstances, primarily when there are insufficient funds in the drawer's account (insufficient funds or 'NSF').  Other reasons include the cheque being post-dated (dated for a future date),  stale (presented after three months from the date of issue),  materially altered (changes made to the cheque after issuance),  bearing forged signatures, or if a stop payment order has been issued by the drawer.  The banker may also dishonour a cheque if it is presented for payment after the death of the drawer or if the account is frozen due to legal proceedings.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '18',
                    text: `State the factors that affect cash reserve of a commercial bank.`,
                    answer: `The cash reserve of a commercial bank is primarily affected by the statutory liquidity ratio (SLR) mandated by the Reserve Bank of India (RBI).  The SLR specifies the minimum percentage of a bank's total deposits that must be maintained in the form of liquid assets, including cash and government securities.  Higher SLR leads to a larger cash reserve.  Furthermore, the cash reserve ratio (CRR), also determined by the RBI, dictates the percentage of a bank's net demand and time liabilities that must be kept with the RBI.  A higher CRR directly reduces the bank's available cash.  Finally, factors like the level of deposit inflows and outflows, loan demand, and the bank's own internal liquidity management policies also influence its cash reserve.  Unexpected withdrawals or a surge in loan applications can temporarily deplete a bank's cash reserves.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '19',
                    text: `Discuss the principles followed by a commercial bank in investing its funds in securities.`,
                    answer: `Commercial banks, while primarily involved in accepting deposits and providing loans, also invest a portion of their funds in securities to earn profits and maintain liquidity.  Their investment decisions are guided by several principles.  Firstly, safety and liquidity are paramount.  Banks prioritize investments in government securities and other highly-rated bonds that offer minimal risk of default.  This ensures the safety of depositors' funds and allows the bank to meet its day-to-day obligations. Secondly, profitability is a key consideration.  Banks aim to maximize returns on their investments while adhering to the safety principle.  This involves diversifying their portfolio across different types of securities to reduce risk and potentially enhance returns.  Thirdly, maturity matching is crucial.  Banks try to match the maturity of their investments with the maturity of their liabilities (deposits).  This helps them avoid liquidity mismatches, where they might struggle to meet withdrawal demands.  For example, short-term deposits might be invested in treasury bills or commercial paper, while long-term deposits could be invested in longer-term government bonds. Finally, banks must comply with regulatory guidelines set by the Reserve Bank of India (RBI) regarding the types and proportions of securities they can hold. These regulations aim to maintain the stability and soundness of the banking system.  The RBI sets limits on exposure to specific sectors and types of securities to prevent excessive risk-taking.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q32',
                    
                    number: '20',
                    text: `Discuss the various agency services rendered by commercial bank.`,
                    answer: `Commercial banks provide a wide range of agency services acting as intermediaries between their customers and various other parties.  These services primarily involve facilitating transactions and managing paperwork on behalf of their clients, without directly involving the bank's own funds.  Key agency services include:  collecting cheques and other payments from various sources on behalf of the customer;  paying various bills and other dues on behalf of the customer;  purchasing and selling securities like shares and bonds on behalf of the customer;  acting as trustee or executor of wills;  providing locker facilities for safekeeping of valuables; and acting as a registrar for companies, maintaining share registers and transferring shares.  These services are crucial for individuals and businesses, simplifying financial management and reducing the time and effort required for various transactions.  For example, a bank collecting payments from multiple clients for a business saves the business significant time and administrative costs.  Similarly, the safekeeping of valuables in lockers provides security and peace of mind to customers.  The bank charges a fee for providing these agency services.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q33',
                    
                    number: '21',
                    text: `Explain the characteristics of Non-Banking financial institutions.`,
                    answer: `Non-Banking Financial Institutions (NBFCs) are financial institutions that provide banking services but are not regulated by banking regulations.  Key characteristics include:  they accept deposits in the form of commercial paper or bonds, but not demand deposits like checking accounts; they primarily lend money for various purposes like consumer durables, housing, or business expansion; they invest in securities markets; they are not allowed to issue cheques; and their operations are governed by the Reserve Bank of India (RBI) under the NBFC Act, 2007, though not as stringently as banks.  Examples include housing finance companies (HDFC), investment banks, and chit funds.  They play a crucial role in supplementing the banking sector by catering to niche markets and providing credit to sectors that banks may not readily serve.  However, they are subject to higher risks compared to banks due to less stringent regulations and higher reliance on borrowed funds.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q34',
                    
                    number: '21 (OR)',
                    text: `Discuss the objectives and functions of Industrial Development Bank of India.`,
                    answer: `The Industrial Development Bank of India (IDBI) aimed to provide long-term and medium-term credit to industries, fostering industrial growth.  Its objectives included promoting balanced regional development, supporting the growth of small-scale and ancillary industries, and facilitating the modernization and expansion of existing industries.  IDBI achieved these objectives through various functions such as providing direct financial assistance in the form of loans and underwriting of shares and debentures.  It also acted as a refinancing institution for other financial institutions, thereby expanding the reach of credit to industries.  Furthermore, IDBI played a crucial role in promoting industrial research and development, and providing technical and managerial assistance to industries.  Its activities contributed significantly to the growth of the Indian industrial sector, particularly in the post-independence era.  The bank's approach involved a mix of direct lending and indirect support through other financial intermediaries, reflecting a strategy to catalyze broader industrial development.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q35',
                    
                    number: '22',
                    text: `Explain the significance of different kinds of endorsement.`,
                    answer: `Endorsement is the act of signing the back of a negotiable instrument like a cheque or a promissory note.  Different types of endorsements have different legal implications. A blank endorsement, where only the payee's signature is present, makes the instrument payable to bearer, meaning anyone who possesses it can claim the amount. This carries a high risk of loss or theft. A special endorsement specifies the name of the endorsee to whom the instrument is payable, making it safer than a blank endorsement. A restrictive endorsement limits the use of the instrument, for example, "Pay to X only" or "For collection only".  This prevents further negotiation and ensures the instrument is used only as directed.  An endorsement in full, also known as a full endorsement, involves the endorser signing the instrument and writing "Pay to [endorsee's name]" above their signature. This provides a clear chain of ownership and reduces the risk of misuse.  Each type of endorsement carries specific legal consequences and impacts the negotiability and transferability of the instrument.  Choosing the appropriate type of endorsement is crucial for ensuring the safety and proper use of negotiable instruments.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q36',
                    
                    number: '22 (OR)',
                    text: `Explain briefly about the different types of crossing of cheques with suitable examples.`,
                    answer: `A cheque can be crossed generally or specially.  A general crossing involves two parallel transverse lines drawn across the cheque with or without the words "and company" or "not negotiable" between the lines. This makes the cheque payable only through a bank and prevents cash payment over the counter. For example, two parallel lines drawn across a cheque with "and company" written between them makes it a general crossing.  A special crossing involves the name of a specific bank written between two parallel transverse lines. This restricts payment to only that particular bank. For example, writing "Pay into the account of XYZ Bank only" between two parallel lines on a cheque constitutes a special crossing.  A cheque crossed "account payee" further restricts payment to the payee's account only, enhancing security.  "Not negotiable" crossing adds an extra layer of security, preventing further transfer of the cheque.`,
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
      <div className="container">
        <header>
          <h1>Finance PYQ Solutions - 2022</h1>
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

export default ExamSolutions2212finance;
