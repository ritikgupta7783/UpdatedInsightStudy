import React, { useState } from 'react';

const ExamSolutions2212ecomarts = () => {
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
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32','q33','q34'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    
            'part-a': [
                
                {
                    id: 'q1',
                    
                    number: '1(i)',
                    text: `Define involuntary unemployment.`,
                    answer: `Involuntary unemployment refers to a situation where individuals are willing to work at the prevailing wage rate but cannot find employment.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1(ii)',
                    text: `What is effective demand?`,
                    answer: `Effective demand refers to the demand backed by the ability to pay.  It is the demand that is effective in influencing the market price and output.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '1(iii)',
                    text: `What do you understand by depreciation of capital?`,
                    answer: `Depreciation of capital refers to the reduction in the value of capital assets due to wear and tear, obsolescence, or normal use over time.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '1(iv)',
                    text: `GNP = GDP.- (Fill in the blank)`,
                    answer: `+ Net Factor Income from Abroad (NFIA).`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '1(v)',
                    text: `What is foreign exchange market?`,
                    answer: `The foreign exchange market is a global marketplace for exchanging national currencies.  It facilitates international trade and investment by enabling the conversion of one currency into another.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '1(vi)',
                    text: `Which of the following transactions are included in the current
account of Balance of Payment ?
(a) Import and Export of goods
(b) Import and Export of services
(c) Unilateral transfer
(d) All of the above
(Choose the correct option)`,
                    answer: `(d) All of the above`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '2',
                    text: `Write the differences between GDP at market price and GDP at factor cost.
OR
Write one similarity and one difference between intermediate goods and
capital goods. 1+1=2`,
                    answer: `GDP at market price includes indirect taxes and excludes subsidies, while GDP at factor cost excludes indirect taxes and includes subsidies.  GDP at factor cost represents the income earned by the factors of production, whereas GDP at market price represents the final value of goods and services at market prices.

OR

Similarity: Both intermediate goods and capital goods are used in the production process.  Difference: Intermediate goods are completely used up in one production cycle, while capital goods are used repeatedly over several production cycles.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '3',
                    text: `What do you understand by ‘Paradox of Thrift’ ?
OR
What is aggregate supply ? Explain.`,
                    answer: `The Paradox of Thrift refers to a situation where individual attempts to save more during an economic downturn actually lead to a decrease in aggregate demand and overall saving.  Increased individual saving reduces consumption, which in turn lowers aggregate demand. This reduced demand causes businesses to cut back production and lay off workers, leading to lower overall income and ultimately lower overall saving.  Thus, the attempt to save more individually results in less saving for the economy as a whole.

OR

Aggregate supply (AS) refers to the total quantity of goods and services that all firms in an economy are willing to supply at a given price level in a given time period.  It represents the relationship between the overall price level and the quantity of output supplied.  AS is influenced by factors like the availability of resources (labour, capital, land), technology, and government policies.  An increase in AS shifts the AS curve to the right, indicating an increase in the economy's potential output. Conversely, a decrease in AS shifts the curve to the left, indicating a decrease in potential output.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '4',
                    text: `Write two differences between direct tax and indirect tax.`,
                    answer: `Direct taxes are levied on the income or profits of individuals or businesses.  Indirect taxes are levied on the production, sale, or consumption of goods and services.  The burden of direct taxes cannot be shifted, while the burden of indirect taxes can be shifted to the consumer.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '5',
                    text: `What are the components of high-powered money ?
OR
Define Bank Rate and Cash Reserve Ratio. 1+1=2`,
                    answer: `High-powered money, also known as the monetary base, consists of currency in circulation with the public and the vault cash of commercial banks.  OR  Bank Rate is the rate at which the central bank lends money to commercial banks. Cash Reserve Ratio (CRR) is the percentage of a bank's total deposits that it is required to maintain with the central bank.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '6',
                    text: `Write two differences between Balance of Payment and Balance of Trade.`,
                    answer: `Balance of Payment (BoP) is a broader concept encompassing all economic transactions between a country and the rest of the world, including trade in goods and services, income receipts and payments, and capital flows.  Balance of Trade (BoT), on the other hand, focuses solely on the difference between the value of a country's exports and imports of goods (merchandise trade).  Therefore, BoT is a component of BoP.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '7',
                    text: `Write in brief the ideas of fixed exchange rate and flexible exchange rate.`,
                    answer: `A fixed exchange rate system is where the government or central bank sets the exchange rate of its currency against another currency or a basket of currencies.  The value remains relatively stable unless the government decides to change it. A flexible or floating exchange rate system, on the other hand, allows the exchange rate to be determined by market forces – supply and demand for the currency in the foreign exchange market.  The rate fluctuates constantly.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '8',
                    text: `What is investment multiplier ? If a new investment of Rs. 300 crore
increases National Income by Rs. 1200 crore, calculate the value of
investment multiplier. In this case, what will be the value of MPC ? 1+44+2=4
OR
Briefly discuss the components of aggregate demand.`,
                    answer: `Investment multiplier refers to the multiple by which an initial increase in investment increases the national income.  It is calculated as the ratio of the change in national income (ΔY) to the change in investment (ΔI):  Multiplier (k) = ΔY/ΔI.

In this case, ΔY = Rs. 1200 crore and ΔI = Rs. 300 crore. Therefore, the investment multiplier is 1200/300 = 4.

The investment multiplier is related to the marginal propensity to consume (MPC).  The formula for the multiplier is k = 1/(1-MPC).  Since k = 4, we can solve for MPC: 4 = 1/(1-MPC). This gives us 1-MPC = 1/4, and therefore MPC = 3/4 or 0.75.  This means that for every additional rupee of income, 75 paise is spent on consumption.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '9',
                    text: `Write differences between the following concepts : (any two) 2+2=4
(i) Autonomous investment and Induced investment.
(ii) Ex-ante consumption and Ex-post consumption.
(iii) Marginal propensity to consume and Marginal propensity to save.
(iv) Marginal propensity to consume and Average propensity to consume.`,
                    answer: `(i) Autonomous investment is independent of the level of income and is determined by factors like technological advancements or expectations of future profits.  Induced investment, on the other hand, is directly related to the level of income; it increases when income rises and decreases when income falls.  It's driven by changes in aggregate demand.

(iii) Marginal propensity to consume (MPC) is the ratio of change in consumption to change in disposable income, representing the proportion of additional income spent on consumption. Marginal propensity to save (MPS) is the ratio of change in saving to change in disposable income, indicating the proportion of additional income saved.  MPC + MPS = 1, as any increase in income is either consumed or saved.

(iv) Average propensity to consume (APC) is the ratio of total consumption to total income, reflecting the overall proportion of income spent on consumption.  MPC, however, focuses on the change in consumption resulting from a change in income.  APC can be greater than 1 (if consumption exceeds income due to borrowing), while MPC is always less than or equal to 1.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '10',
                    text: `Discuss four main functions of Central Bank.
OR
Explain how commercial banks create credit.`,
                    answer: `The Central Bank performs several crucial functions.  Firstly, it acts as the banker to the government, managing government accounts and conducting its financial transactions. Secondly, it issues currency notes, ensuring the smooth flow of money in the economy. Thirdly, it acts as a lender of last resort to commercial banks, providing them with funds during financial crises to maintain stability. Finally, it controls the credit creation process through monetary policy tools like bank rate, CRR, and SLR, influencing the overall money supply and inflation.


OR


Commercial banks create credit through the process of fractional reserve banking.  They receive deposits from customers and are required to maintain only a fraction of these deposits as reserves (CRR). The remaining amount can be lent out to borrowers.  This lent money becomes a deposit in another bank, which again lends out a fraction, leading to a multiplier effect.  The total credit created is a multiple of the initial deposit, depending on the reserve requirement. For example, if the CRR is 20%, and a bank receives a deposit of ₹100, it can lend ₹80. This ₹80 becomes a deposit in another bank, which can lend a further ₹64, and so on. This process continues until the total credit created is significantly larger than the initial deposit.  This credit creation is a crucial function of commercial banks, facilitating economic growth and investment.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '11',
                    text: `Discuss the components of Government Budget.
OR
Define the following : 1+1+1+1=4
(i). Fiscal Deficit
(ii) Primary Deficit
(iii) Planned government expenditure
(iv) Non-planned government expenditure.`,
                    answer: `A government budget comprises the estimated receipts and expenditures of the government during a fiscal year.  Receipts include revenue receipts (tax revenue like direct and indirect taxes, and non-tax revenue like interest receipts and profits of public sector undertakings) and capital receipts (borrowings and recovery of loans). Expenditures are classified as revenue expenditure (on normal functioning of the government, like salaries and subsidies) and capital expenditure (on creation of assets, like infrastructure projects).


OR

(i) Fiscal Deficit: It is the difference between the government's total expenditure and its total receipts excluding borrowings.  A high fiscal deficit indicates that the government is borrowing heavily to finance its expenditure.

(ii) Primary Deficit: It is the fiscal deficit minus interest payments. It shows the government's borrowing needs excluding interest payments on past borrowings.

(iii) Planned government expenditure: This refers to the expenditure incurred on the Five-Year Plans, which are long-term plans for economic development.  It includes investments in infrastructure, social sectors, and other developmental projects.

(iv) Non-planned government expenditure: This refers to the expenditure incurred outside the Five-Year Plans. It includes routine administrative expenses, defense expenditure, and interest payments.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '12',
                    text: `Explain how GDP is calculated using Income method.
OR
Discuss the reasons why GDP can’t be used as an index of country’s welfare.`,
                    answer: `GDP at factor cost using the income method is calculated by summing up the incomes earned by all factors of production in an economy during a given period.  This includes compensation of employees (wages and salaries), operating surplus (profits of companies, rent from land, and interest on capital), and mixed income (income of self-employed individuals).  In essence, it adds up all the incomes generated within the country's borders during a specific time frame.  The formula can be represented as: GDP<sub>FC</sub> = Compensation of Employees + Operating Surplus + Mixed Income.  It's important to note that indirect taxes are added and subsidies are subtracted from GDP at factor cost to arrive at GDP at market prices.


Alternatively, GDP is not a perfect measure of a country's welfare because it doesn't account for several crucial factors.  Firstly, it ignores non-market activities like household production and volunteer work, which contribute significantly to well-being but are not included in GDP calculations. Secondly, it overlooks the distribution of income; a high GDP can coexist with significant income inequality, leaving a large portion of the population impoverished.  Thirdly, it fails to consider factors like environmental degradation, health, education, and leisure, all of which are essential components of a nation's overall welfare.  Finally, it doesn't capture the informal economy, a substantial part of many developing economies, leading to an underestimation of the true economic activity.  Therefore, while GDP provides a valuable snapshot of economic activity, it's insufficient as a sole indicator of a country's overall welfare.`,
                    marks: '6',
                    type: 'long'
                }
            
            ]
        ,
            'part-b': [
                
                {
                    id: 'q18',
                    
                    number: '13(i)',
                    text: `Define sustainable development.`,
                    answer: `Sustainable development is development that meets the needs of the present without compromising the ability of future generations to meet their own needs.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '13(ii)',
                    text: `During British rule, decay of Indian handicrafts was caused by —
(a) Discriminatory tariff policy of the British Government
(b) Competition from machine-made products
(c) Change in patterns of demand
(d) All of the above
(Choose the correct option)`,
                    answer: `(d) All of the above`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '13(iii)',
                    text: `In which year the NITI Aayog was formed?`,
                    answer: `2015`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '13(iv)',
                    text: `What is the difference between ‘Labour Force’ and ‘Work Force’?`,
                    answer: `There is no difference between 'Labour Force' and 'Work Force'.  Both terms are used interchangeably to refer to the total number of people employed or seeking employment in an economy.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '13(v)',
                    text: `Mention one similarity of the economic policies adopted by India and
Pakistan.`,
                    answer: `Both India and Pakistan initially adopted centrally planned economies after independence, emphasizing state control over key industries.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '13(vi)',
                    text: `‘The ‘Great Leap Forward’ campaign in China focused on —
(a) Privatisation
(b) Widespread industrialisation
(c) Development of services sector
(d) Economic reform
(Choose the correct option)`,
                    answer: `(b) Widespread industrialisation`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '14',
                    text: `Mention two major industrial sector reforms in the Indian economy under
the policy of liberalisation.
OR
Write about two positive effects of LPG policies in the Indian economy.`,
                    answer: `Delicensing and deregulation were two major industrial sector reforms under India's liberalisation policy.  Delicensing removed the requirement for industrial licenses for most industries, promoting private sector growth.  Deregulation reduced government control over industrial production and pricing, leading to increased competition and efficiency.
OR
LPG policies led to increased foreign investment and technological advancements in India.  Foreign investment boosted industrial growth and created employment opportunities. Technological advancements improved productivity and efficiency in various sectors.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '15',
                    text: `Write two merits of GST.
OR
What is demonetisation ? Mention one positive effect of demonetisation in
the Indian economy.`,
                    answer: `Two merits of GST are: it has simplified the tax structure by subsuming multiple indirect taxes into a single tax, and it has improved tax compliance by bringing more transactions into the formal economy.

OR

Demonetisation is the act of ceasing to make a particular currency legal tender.  One positive effect was a reduction in unaccounted-for cash in the economy, leading to increased formalization of transactions.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '16',
                    text: `What is structural composition of trade ? As on 2021, which sector
contributed highest to the GDP of India ? 1+1=2
OR
Write two characteristics of small-scale industries.`,
                    answer: `The structural composition of trade includes the various sectors involved in the production, distribution, and exchange of goods and services.  It encompasses primary, secondary, and tertiary sectors. As of 2021, the tertiary sector (services) contributed the highest to India's GDP.

OR

Two characteristics of small-scale industries are: (1) relatively low capital investment and (2) labour-intensive production processes.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '17',
                    text: `Write two differences between economic infrastructure and social
infrastructure.
OR
Write about two problems faced by the power sector in India.`,
                    answer: `Economic infrastructure relates to the production and distribution of goods and services, such as transportation, energy, and communication networks, while social infrastructure focuses on improving the quality of life, including education, healthcare, and sanitation.  Economic infrastructure primarily aims at boosting economic productivity, whereas social infrastructure aims at improving human development indicators.
OR
Two major problems faced by India's power sector are:  (i)  inadequate generation capacity leading to power shortages, particularly in rural areas; and (ii) transmission and distribution losses due to ageing infrastructure and theft.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '18',
                    text: `Write any two measures undertaken by the Government of India to
improve agricultural marketing.
OR
What do you understand by diversification of agriculture?`,
                    answer: `The government has established regulated markets and agricultural produce market committees (APMCs) to ensure transparency and fair prices for farmers.  Another measure is the development of infrastructure like cold storage and transportation facilities to reduce post-harvest losses and improve market access.

OR

Diversification of agriculture refers to shifting from a single crop or livestock system to a more varied production pattern. This includes incorporating different crops, livestock, horticulture, aquaculture, and agroforestry to reduce risk, increase income, and improve resource utilization.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '19',
                    text: `What are the three main measures undertaken by Government of India
to alleviate poverty ?
OR
Write a short note on MGNREGA.`,
                    answer: `The Government of India has undertaken several measures to alleviate poverty.  Three main ones include:  (i)  Providing employment opportunities through schemes like MGNREGA, ensuring a minimum wage and livelihood security. (ii)  Implementing poverty reduction programmes targeting vulnerable groups with food security initiatives like the Public Distribution System (PDS) and nutritional support programmes. (iii)  Investing in human capital development through education and healthcare initiatives to improve the productivity and earning capacity of the poor.
OR
MGNREGA, or Mahatma Gandhi National Rural Employment Guarantee Act, guarantees 100 days of wage employment to rural households.  It aims to enhance livelihood security and reduce rural poverty by providing work opportunities.  The Act ensures a minimum wage and focuses on creating rural infrastructure like water conservation and rural connectivity.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '20',
                    text: `Discuss the goals of planning in India.
OR
Briefly discuss two positive and two negative impacts of Green Revolution. 2+2=4`,
                    answer: `The goals of planning in India, as outlined in the NCERT, were primarily to achieve rapid economic growth, reduce income inequalities, and eradicate poverty.  This involved increasing national income, improving living standards, and creating employment opportunities.  Specific objectives included developing infrastructure, promoting industrialization, and improving agricultural productivity.  The Five Year Plans aimed to achieve these goals through a mix of public and private sector investments, focusing on sectors deemed crucial for national development.

OR

Two positive impacts of the Green Revolution were increased food grain production, leading to greater food security, and a boost to agricultural incomes for some farmers.  However, two negative impacts included the widening gap between rich and poor farmers due to unequal access to resources like HYV seeds and irrigation, and environmental degradation from increased pesticide and fertilizer use, leading to soil and water pollution.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '21',
                    text: `Write a comparative note on the growth indicators for India, China
and Pakistan.
OR
(i) Write two reasons for rapid economic development in China. 2
(ii) Write two reasons for slow economic growth in Pakistan 2`,
                    answer: `India, China, and Pakistan have followed different paths to economic development, resulting in varying growth indicators.  China experienced rapid growth driven by export-oriented industrialization and significant foreign direct investment, attracting global capital and technology.  This led to high GDP growth rates and a substantial reduction in poverty.  In contrast, India's growth has been more gradual, initially driven by agricultural reforms and later by the services sector. While poverty has also declined, the pace has been slower than China's. Pakistan's economic growth has been hampered by political instability, weak governance, and a dependence on volatile agricultural exports.  Its infrastructure development has lagged behind India and China, resulting in lower GDP growth and persistent poverty.  Specifically, China's success can be attributed to its economic reforms initiated in 1978, including the establishment of Special Economic Zones (SEZs) and opening up to foreign investment, while Pakistan's slow growth is linked to issues like inefficient bureaucracy, lack of investment in human capital, and vulnerability to external shocks.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q32',
                    
                    number: '22',
                    text: `Write about different types of unemployment.`,
                    answer: `Unemployment is broadly classified into several types.  Firstly, there is **disguised unemployment**, common in rural areas, where more people are employed than actually needed to perform a task.  For example, a family working on a small farm may have more members involved than are necessary for optimal output.  Secondly, **frictional unemployment** refers to temporary unemployment experienced by individuals between jobs, while searching for better opportunities or due to a change in career.  Thirdly, **structural unemployment** arises due to a mismatch between the skills possessed by the workforce and the skills demanded by the industries.  For instance, technological advancements might render certain skills obsolete, leading to unemployment among those possessing those skills. Finally, **cyclical unemployment** is associated with business cycles and occurs during economic downturns or recessions, when demand for goods and services falls, leading to job losses.  These are the main types of unemployment discussed in the NCERT.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q33',
                    
                    number: '23',
                    text: `Is economic growth a cause of environmental degradation ? justify your
answer.
OR
(i) Write two causes of global warming. 2
(ii) Suggest two measures for attaining sustainable development in India. 2`,
                    answer: `Economic growth, particularly unsustainable growth driven by industrialization and increased consumption, is a significant cause of environmental degradation.  This is because it often leads to increased resource depletion, pollution (air, water, and land), and habitat destruction.  For example, the expansion of industries leads to increased greenhouse gas emissions contributing to global warming, while deforestation for agriculture and urbanization destroys biodiversity and reduces carbon sequestration.  However, it's crucial to note that economic growth itself isn't inherently detrimental; sustainable development aims to decouple economic growth from environmental damage.


OR

(i) Two causes of global warming are increased greenhouse gas emissions (like carbon dioxide and methane) from the burning of fossil fuels and deforestation, which reduces the planet's capacity to absorb carbon dioxide.

(ii) Two measures for attaining sustainable development in India include promoting renewable energy sources (like solar and wind power) to reduce reliance on fossil fuels and implementing stricter environmental regulations and enforcement to control pollution and resource depletion.  Sustainable agricultural practices, like promoting organic farming, can also be included as a measure.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q34',
                    
                    number: '24',
                    text: `What is organic farming ? Discuss its merits and demerits. 1+5=6
OR
What is Human Capital ? Discuss the sources of human capital formation. 1+5=6`,
                    answer: `Organic farming is a farming system that avoids the use of synthetic inputs such as fertilizers, pesticides, herbicides, and genetically modified organisms (GMOs).  It relies on ecological principles and natural processes to maintain soil fertility and control pests and diseases.

Its merits include improved soil health due to increased organic matter and beneficial microbial activity, leading to better water retention and nutrient availability.  It reduces environmental pollution by minimizing the use of harmful chemicals.  Organic produce is often perceived as healthier and tastier, commanding higher market prices.  It promotes biodiversity by supporting a wider range of plant and animal life.  Furthermore, it contributes to sustainable agriculture by reducing reliance on non-renewable resources.

However, organic farming also has demerits.  Yields can be lower compared to conventional farming, potentially leading to higher food prices.  It can be more labor-intensive and require more careful management.  The availability of organic inputs and certified organic products might be limited in certain regions.  The certification process can be costly and complex for farmers.  Finally, the effectiveness of organic pest and disease control methods can be variable and dependent on environmental conditions.


OR


Human capital refers to the stock of knowledge, skills, abilities, and other characteristics embodied in individuals that are relevant to their productive capacity.  It is essentially the value of the workforce to an economy.  It is not just about the number of people but their quality and productivity.

Human capital formation involves investments that enhance the productivity of individuals.  These sources include education and training, which equip individuals with knowledge and skills.  Healthcare improves the health and well-being of individuals, increasing their efficiency and productivity.  On-the-job training and experience provide practical skills and knowledge relevant to specific jobs.  Migration can lead to a better allocation of human resources, improving overall productivity.  Finally, investments in research and development contribute to technological advancements, which can enhance productivity and create new opportunities for skilled workers.  For example, investing in primary education improves literacy rates, leading to a more skilled workforce.  Similarly, improved healthcare reduces absenteeism and increases the overall health of the population, boosting productivity.`,
                    marks: '6',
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
          <h1>Economics PYQ Solutions - 2022</h1>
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

export default ExamSolutions2212ecomarts;
