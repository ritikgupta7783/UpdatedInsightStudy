import React, { useState } from 'react';

const ExamSolutions1912Eco = () => {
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
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32','q33','q34','q35','q36','q37','q38','q39','q40','q41','q42'];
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
                    
                    number: '1(a)',
                    text: `Define the term scarcity as used in economics.`,
                    answer: `Scarcity in economics refers to the fundamental economic problem of having seemingly unlimited human wants and needs in a world of limited resources.  It means that society has insufficient productive resources to fulfill all human desires.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1(b)',
                    text: `What is opportunity cost?`,
                    answer: `Opportunity cost is the next best alternative forgone when a choice is made.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '1(c)',
                    text: `If marginal utility of a commodity is higher than the price, then the consumer will buy more of the commodity.`,
                    answer: `Yes, this statement is correct.  A consumer will continue to buy more of a commodity as long as its marginal utility (MU) exceeds its price (P).  This is because the consumer derives more satisfaction from consuming an additional unit than the price they pay for it.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '1(d)',
                    text: `What will be the effect of price change on supply of a commodity with perfectly inelastic supply?`,
                    answer: `A change in price will have no effect on the quantity supplied of a commodity with perfectly inelastic supply.  The supply curve is a vertical straight line.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '1(e)',
                    text: `How will an increase in the price of inputs shift the supply curve?`,
                    answer: `An increase in the price of inputs will shift the supply curve to the left.  This is because higher input costs increase the cost of production, making it less profitable to supply the same quantity at the existing price.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '1(f)',
                    text: `What is shut-down price?`,
                    answer: `Shutdown price is the minimum price a firm needs to cover its average variable cost (AVC) in the short run.  If the price falls below this, the firm will shut down its operations.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '2',
                    text: `Why the production possibility curve slopes downward from left to right?`,
                    answer: `The production possibility curve (PPC) slopes downward from left to right because of the scarcity of resources.  To produce more of one good, resources must be shifted from the production of another good, leading to a decrease in the output of the second good. This illustrates the opportunity cost involved in resource allocation.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '3',
                    text: `Give two reasons of a leftward shift in the demand curve.`,
                    answer: `A leftward shift in the demand curve indicates a decrease in demand.  Two reasons for this are: (i) a decrease in consumer income (assuming the good is a normal good), leading to reduced purchasing power and lower demand; and (ii) a rise in the price of a substitute good, making the original good relatively more expensive and thus less desirable.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '4',
                    text: `The price elasticity of demand of a commodity is 4 and the percentage change in price is 8. Find the percentage change in the quantity demanded.`,
                    answer: `Price elasticity of demand (Ed) is calculated as the percentage change in quantity demanded divided by the percentage change in price.  Given Ed = -4 (the negative sign indicates the inverse relationship between price and quantity demanded) and the percentage change in price is 8%, we can use the formula: Ed = (% change in quantity demanded) / (% change in price).  Therefore, -4 = (% change in quantity demanded) / 8%. Solving for the percentage change in quantity demanded, we get -32%.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '5',
                    text: `What is fixed factor? Give one example.`,
                    answer: `A fixed factor is a factor of production whose quantity cannot be changed in the short run.  It remains constant irrespective of the level of output. For example, the size of a factory building.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '6',
                    text: `What is meant by inelastic supply? Draw an inelastic supply curve.`,
                    answer: `Inelastic supply refers to a situation where the percentage change in quantity supplied is less than the percentage change in price.  In other words, even with a significant price change, the quantity supplied responds only marginally.  This is depicted by a steep supply curve close to the vertical axis.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '7',
                    text: `Mention two differences between monopoly and perfectly competitive market.`,
                    answer: `In a perfectly competitive market, there are many buyers and sellers, each too small to influence the market price, leading to price-taking behavior.  In contrast, a monopoly market has a single seller who controls the supply and can influence the market price, exhibiting price-making behavior.  Secondly, perfect competition features homogenous products, while a monopoly offers a unique product with no close substitutes.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '8',
                    text: `Distinguish between change in quantity demanded and change in demand.`,
                    answer: `A change in quantity demanded refers to a movement along a given demand curve caused solely by a change in the price of the good.  For example, if the price of apples falls, the quantity demanded of apples increases, but the demand curve itself remains unchanged.  Conversely, a change in demand represents a shift of the entire demand curve, resulting from factors other than the price of the good, such as changes in consumer income, prices of related goods, consumer tastes and preferences, or consumer expectations. For instance, an increase in consumer income might lead to an increase in the demand for luxury goods, shifting the demand curve to the right.  The key difference lies in the cause: price change affects quantity demanded, while other factors affect demand itself.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '9',
                    text: `Mention the relationship between total utility and marginal utility.`,
                    answer: `Total utility (TU) is the total satisfaction derived from consuming a certain quantity of a good. Marginal utility (MU) is the additional satisfaction gained from consuming one more unit of that good.  The relationship is that total utility increases as long as marginal utility is positive.  When marginal utility becomes zero, total utility is at its maximum.  Further consumption, with negative marginal utility, leads to a decrease in total utility.  In simpler terms, TU increases at a diminishing rate as MU falls, eventually reaching its maximum when MU is zero, and then declining as MU becomes negative.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '10',
                    text: `What is variable cost? Why the average variable cost (AVC) curve becomes U shaped?`,
                    answer: `Variable cost refers to the costs that change with the level of output produced.  These costs are directly related to the quantity of goods or services produced; as output increases, variable costs increase, and vice versa. Examples include raw materials, labor costs (for workers directly involved in production), and fuel.

The average variable cost (AVC) curve is U-shaped due to the law of diminishing marginal returns. Initially, as output increases, AVC falls because of increasing returns to variable factors.  This is because specialization and division of labor become more efficient. However, beyond a certain point, the law of diminishing marginal returns sets in.  Adding more variable inputs leads to smaller and smaller increases in output, causing the AVC to rise.  Therefore, the AVC curve initially falls, reaches a minimum point, and then rises, resulting in its characteristic U-shape.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '11',
                    text: `The production function of a firm is Q=2L². K². Find the amount required of factor K if the firm wants to produce 200 units with available 16 units of factor L. (Q = Output, K=Capital, L = Labour)`,
                    answer: `Given the production function Q = 2L²K², and the firm wants to produce Q = 200 units with L = 16 units.  Substituting these values into the production function, we get: 200 = 2(16)²K².  This simplifies to 200 = 2(256)K²,  then 200 = 512K². Solving for K², we get K² = 200/512 = 25/64. Taking the square root of both sides, we find K = 5/8 = 0.625 units. Therefore, the firm requires 0.625 units of capital (K) to produce 200 units of output with 16 units of labor (L).`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '12',
                    text: `Mention the effects of the following on the supply of a commodity. (i) Fall in the price of factors. (ii) Rise in the per unit tax.`,
                    answer: `(i) A fall in the price of factors of production, such as labour or raw materials, will reduce the cost of producing the commodity.  This leads to an increase in the supply of the commodity at each price level, shifting the supply curve to the right.

(ii) A rise in per-unit tax increases the cost of production for each unit of the commodity. This makes supplying the commodity less profitable at each price level. Consequently, the supply of the commodity decreases, shifting the supply curve to the left.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '13',
                    text: `Explain the Law of Variable Proportion with diagram.`,
                    answer: `The Law of Variable Proportions explains the relationship between the quantity of a variable input (e.g., labour) and the output, keeping other inputs (e.g., capital, land) constant in the short run.  It operates in three stages.  Stage I: Increasing Returns to a Factor – Initially, as more units of the variable input are added, total product (TP) increases at an increasing rate, and marginal product (MP) rises. This is because of better utilization of fixed factors and specialization of labour. Stage II: Diminishing Returns to a Factor –  TP continues to increase but at a diminishing rate, and MP falls but remains positive. This stage is characterized by the optimal combination of variable and fixed factors.  Stage III: Negative Returns to a Factor – TP starts to decline, and MP becomes negative. This happens because the addition of more variable inputs leads to overcrowding and inefficiency.

[Diagram: A properly labelled diagram showing TP, MP, and AP curves should be included here.  The diagram should clearly show the three stages of production, with TP rising at an increasing rate in Stage I, rising at a decreasing rate in Stage II, and falling in Stage III.  MP should be rising in Stage I, falling in Stages II and III, and becoming negative in Stage III. AP should rise initially, reach a maximum, and then fall.]

For example, consider a farmer with a fixed amount of land. Initially, adding more labourers leads to increased output per labourer (increasing returns).  However, beyond a certain point, adding more labourers leads to diminishing returns as the land becomes overcrowded.  Finally, adding even more labourers leads to negative returns as they hinder each other's work.  The optimal level of labour input lies in Stage II, where MP is positive but falling.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '13',
                    text: `The total fixed cost of a firm is Rs. 200. Fill in the blanks of the following table. Output TC AC AVC MC`,
                    answer: `Given that Total Fixed Cost (TFC) is Rs. 200, we can calculate the other costs.  Total Cost (TC) is the sum of Total Fixed Cost (TFC) and Total Variable Cost (TVC).  Average Cost (AC) is TC/Output. Average Variable Cost (AVC) is TVC/Output. Marginal Cost (MC) is the change in TC when output increases by one unit.  Since the table is missing output values, we cannot fill in the blanks without that information.  To illustrate, let's assume some output levels:

If Output = 1 unit, let's assume TVC = Rs. 100. Then TC = TFC + TVC = Rs. 300. AC = TC/Output = Rs. 300/1 = Rs. 300. AVC = TVC/Output = Rs. 100/1 = Rs. 100.  MC (for the first unit) = change in TC/change in output = Rs. 300 (since it's the first unit).

If Output = 2 units, let's assume TVC = Rs. 180. Then TC = Rs. 380. AC = Rs. 190. AVC = Rs. 90. MC = Rs. 80 (Rs. 380 - Rs. 300).

This demonstrates the calculation.  To complete the table, output values and corresponding TVC values are needed.  The calculations would follow the same principles as shown above.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '14',
                    text: `Explain the process of Long-run Equilibrium Price determination of perfectly competitive industry with diagram.`,
                    answer: `In the long run, under perfect competition, firms can adjust their plant size and even exit or enter the industry.  Initially, if the market price (P) is above the minimum average total cost (ATC), firms earn supernormal profits. This attracts new firms into the industry, increasing market supply and shifting the supply curve (S) to the right. This continues until the price falls to the point where it equals the minimum ATC, eliminating supernormal profits.  Conversely, if the initial price is below the minimum ATC, firms incur losses, leading to some firms exiting the industry. This reduces market supply, shifting the supply curve to the left, and raising the price until it reaches the minimum ATC, eliminating losses.  Therefore, the long-run equilibrium price in a perfectly competitive industry is determined where the market supply curve intersects the market demand curve at a price equal to the minimum average total cost of each firm.  This is represented graphically by a downward sloping demand curve (D) intersecting an upward sloping supply curve (S) at the equilibrium point E, where the price (P<sub>e</sub>) equals the minimum ATC.  At this point, firms earn only normal profits, and there is no incentive for firms to enter or exit the industry.  The diagram shows a perfectly elastic supply curve at the long-run equilibrium price, reflecting the free entry and exit of firms.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '14',
                    text: `Show the effects of change in demand of a commodity on equilibrium price, if (i) the supply of the commodity is perfectly elastic (ii) the supply of the commodity is perfectly inelastic.`,
                    answer: `(i) If the supply of a commodity is perfectly elastic, the supply curve is a horizontal line.  A change in demand, whether an increase or decrease, will only affect the equilibrium quantity; the equilibrium price will remain unchanged. This is because suppliers are willing to supply any quantity at the given price.  An increase in demand will lead to a higher equilibrium quantity at the same price, while a decrease in demand will lead to a lower equilibrium quantity at the same price.

(ii) If the supply of a commodity is perfectly inelastic, the supply curve is a vertical line. A change in demand will only affect the equilibrium price; the equilibrium quantity will remain unchanged. This is because the quantity supplied is fixed regardless of the price. An increase in demand will lead to a higher equilibrium price at the same quantity, while a decrease in demand will lead to a lower equilibrium price at the same quantity.  For example, consider a limited edition painting.  Regardless of demand fluctuations, the quantity supplied remains constant, leading to price changes reflecting the shifts in demand.`,
                    marks: '6',
                    type: 'long'
                }
            
            ]
        ,
            'part-b': [
                
                {
                    id: 'q22',
                    
                    number: '15(a)',
                    text: `In what circumstances, the GDP of an economy can be equal to GNP?`,
                    answer: `GDP equals GNP when the net factor income from abroad is zero.  This means that the income earned by domestic factors of production from abroad is exactly equal to the income earned by foreign factors of production within the domestic economy.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '15(b)',
                    text: `What is transfer payment?`,
                    answer: `Transfer payments are payments made by the government to individuals or firms for which no goods or services are exchanged in return.  Examples include pensions, unemployment benefits, and scholarships.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '15(c)',
                    text: `What is voluntary unemployment?`,
                    answer: `Voluntary unemployment refers to a situation where individuals are able and willing to work at the prevailing wage rate but choose not to work.  They are not actively seeking employment.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '15(d)',
                    text: `What is Break-Even income?`,
                    answer: `Break-even income is the level of income where total revenue equals total costs, resulting in zero profit or loss.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '15(e)',
                    text: `What is the full form of GST?`,
                    answer: `Goods and Services Tax.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '15(f)',
                    text: `What is zero primary deficit?`,
                    answer: `Zero primary deficit means that the government's revenue from taxes and other non-debt sources is equal to its expenditure excluding interest payments on its debt.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '16',
                    text: `Mention two subject matters of Macroeconomics.`,
                    answer: `National income determination and employment are two key subject matters of macroeconomics.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '17',
                    text: `Mention any two types of leakages found in the Circular Flow of Income.`,
                    answer: `Two leakages in the circular flow of income are savings and taxes.  Savings represent income not spent on consumption, reducing the flow of money back into the economy. Taxes are compulsory payments to the government, diverting income away from the circular flow.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '18',
                    text: `What is investment multiplier? Write the relationship between investment multiplier and MPC.`,
                    answer: `Investment multiplier is the ratio of the total increase in national income to the initial increase in investment.  It shows how a small change in investment can lead to a larger change in national income.  The relationship between the investment multiplier (k) and the marginal propensity to consume (MPC) is: k = 1/(1-MPC).  A higher MPC leads to a higher multiplier effect because a larger proportion of increased income is spent, leading to further increases in demand and income.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '19',
                    text: `Mention the two primary functions of money.`,
                    answer: `The two primary functions of money are:  (i) a medium of exchange, facilitating transactions without the need for barter; and (ii) a store of value, allowing individuals to save purchasing power for future use.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q32',
                    
                    number: '20',
                    text: `Mention two differences between revenue receipts and capital receipts.`,
                    answer: `Revenue receipts are recurring in nature and don't lead to a reduction in the government's assets or an increase in its liabilities.  Capital receipts, on the other hand, are non-recurring and either create liabilities for the government (e.g., borrowing) or reduce its assets (e.g., selling government property).`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q33',
                    
                    number: '21',
                    text: `State two sources of supply of foreign currency.`,
                    answer: `Exports of goods and services earn foreign exchange for the country.  Foreign investments in the form of FDI (Foreign Direct Investment) and FII (Foreign Institutional Investment) also contribute to the supply of foreign currency.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q34',
                    
                    number: '22',
                    text: `The value of MPC of an economy is 0:4. What amount of new investment is required to generate new income of Rs. 500 crore in the economy?`,
                    answer: `The multiplier (k) is the reciprocal of the Marginal Propensity to Save (MPS).  Since MPC + MPS = 1, MPS = 1 - MPC = 1 - 0.4 = 0.6. Therefore, the multiplier (k) = 1/MPS = 1/0.6 = 5/3 ≈ 1.67.  New income (ΔY) is related to new investment (ΔI) by the equation ΔY = k * ΔI.  To generate a new income of Rs. 500 crore, we need to solve for ΔI:  500 = (5/3) * ΔI.  Therefore, ΔI = (3/5) * 500 = Rs. 300 crore.  An investment of Rs. 300 crore is required.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q35',
                    
                    number: '23',
                    text: `Explain any two fiscal measures to solve the problems of excess demand in an economy.`,
                    answer: `To curb excess demand, the government can employ contractionary fiscal policies.  Firstly, it can reduce government expenditure. This involves cutting down on public spending on projects like infrastructure development or subsidies.  Reduced government spending directly lowers aggregate demand. Secondly, the government can increase taxes.  Higher taxes, such as income tax or sales tax, leave less disposable income with consumers, thus reducing their consumption expenditure and overall aggregate demand.  Both these measures help to control inflationary pressures arising from excess demand.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q36',
                    
                    number: '24',
                    text: `Mention four factors causing disequilibrium in Balance of Payment of a country.`,
                    answer: `High import of goods and services leading to a trade deficit,  fluctuations in foreign capital inflows like FDI and portfolio investments, changes in exchange rates affecting the value of exports and imports, and excessive government borrowing from abroad can all cause disequilibrium in a country's Balance of Payments.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q37',
                    
                    number: '25',
                    text: `Write down four differences between Direct Tax and Indirect Tax.`,
                    answer: `Direct taxes are levied directly on the income or profits of individuals or businesses.  Indirect taxes, on the other hand, are levied on goods and services and are collected from the seller, who then passes the tax burden on to the consumer through higher prices.  Secondly, the incidence and impact of direct taxes fall on the same person, while in indirect taxes, the incidence (who pays initially) and impact (who ultimately bears the burden) may differ.  Thirdly, direct taxes are generally progressive, meaning higher income earners pay a larger percentage of their income in taxes, whereas indirect taxes can be regressive, disproportionately affecting lower-income groups as they spend a larger portion of their income on goods and services subject to these taxes. Finally, direct taxes are relatively easier to administer as the tax base is clearly defined, unlike indirect taxes which can be complex to administer due to the multiple stages of production and distribution.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q38',
                    
                    number: '26',
                    text: `What is Budget Deficit? What are the three types of Budgetary Deficit?`,
                    answer: `Budget deficit refers to the excess of government expenditure over its revenue during a fiscal year.  It signifies that the government is spending more than it is earning through taxes and other sources of revenue.  The three types of budgetary deficits are: (1) Revenue Deficit: This arises when the government's revenue receipts (tax revenue, non-tax revenue) fall short of its revenue expenditure (expenditure on salaries, subsidies, interest payments).  (2) Fiscal Deficit: This is the difference between the government's total expenditure and its total receipts excluding borrowings. It represents the total borrowings needed by the government to finance its expenditure. (3) Primary Deficit: This is the fiscal deficit minus interest payments. It indicates the government's borrowing requirement excluding the interest payments on its past borrowings.  A high fiscal deficit can be a cause for concern as it indicates increased government borrowing, potentially leading to higher interest rates and inflation.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q39',
                    
                    number: '27',
                    text: `Describe the Circular Flow of Income in a Three Sector Economy.`,
                    answer: `In a three-sector economy, the circular flow of income involves households, firms, and the government. Households provide factors of production (land, labour, capital, and entrepreneurship) to firms, receiving factor payments (rent, wages, interest, and profit) in return.  Firms use these factors to produce goods and services, which are sold to households and the government.  Households spend their income on consumption expenditure, while the government spends on public goods and services.  Firms also pay taxes to the government.  The government, in turn, provides public goods and services and may also engage in transfer payments to households (like pensions or unemployment benefits). This flow of income, expenditure, and factor payments continues in a circular manner.  Leakages from the circular flow include savings, taxes, and imports, while injections include investment, government spending, and exports.  The equilibrium level of national income is determined by the balance between leakages and injections.  For example, if savings increase (a leakage), investment must also increase (an injection) to maintain equilibrium, otherwise, the national income will fall.  Similarly, increased government spending injects funds into the economy, stimulating demand and potentially increasing national income.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q40',
                    
                    number: '27',
                    text: `Explain the Expenditure Method of calculating Gross Domestic Product (GDP).`,
                    answer: `The expenditure method of calculating GDP sums up all the spending on final goods and services produced within a country during a specific period.  It's based on the idea that total expenditure on domestically produced goods and services must equal the total value of those goods and services.  This method categorizes expenditure into four main components:  (i) Private final consumption expenditure (C): spending by households on goods and services; (ii) Government final consumption expenditure (G): government spending on goods and services; (iii) Investment (I): spending on capital goods (machinery, equipment, buildings) and changes in inventories; and (iv) Net exports (X-M): the difference between exports (X) and imports (M).  Therefore, GDP (expenditure method) = C + G + I + (X-M).  For example, a household's purchase of a new car is included in C, government spending on a new highway in G, a firm's purchase of new machinery in I, and the value of exports minus imports represents net exports.  It's important to note that only final goods and services are considered to avoid double counting. Intermediate goods, used in the production of final goods, are not included.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q41',
                    
                    number: '28',
                    text: `Explain the process of credit creation by commercial banks.`,
                    answer: `Commercial banks create credit through the process of fractional reserve banking.  They receive deposits from individuals and businesses.  A fraction of these deposits (the reserve requirement, mandated by the central bank) is kept as reserves, while the remaining portion is lent out as loans.  This lent money becomes deposits in other banks, which then lend out a fraction of those deposits, and the cycle repeats.  This process leads to a multiple expansion of credit, meaning the total amount of credit created is a multiple of the initial deposit. For example, if the reserve requirement is 10% and a bank receives a deposit of ₹1000, it can lend ₹900. This ₹900 becomes a deposit in another bank, which can then lend ₹810, and so on.  The total credit created is significantly larger than the initial deposit, depending on the reserve requirement and the banks' lending behaviour.  This process, however, is subject to factors like the willingness of people to borrow and the banks' assessment of creditworthiness.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q42',
                    
                    number: '28',
                    text: `Describe the Quantitative methods adopted by the Central Bank to control credit created by commercial banks.`,
                    answer: `The Central Bank employs several quantitative methods to control credit creation by commercial banks.  These methods primarily focus on influencing the money supply and credit availability in the economy.  Firstly, **Bank Rate** manipulation is crucial; an increase in the bank rate raises the borrowing cost for commercial banks from the central bank, thus discouraging lending and reducing credit creation. Conversely, a decrease stimulates lending.  Secondly, **Cash Reserve Ratio (CRR)** dictates the minimum percentage of deposits commercial banks must maintain with the central bank.  A higher CRR reduces the amount available for lending, thereby contracting credit.  Lowering the CRR has the opposite effect.  Thirdly, **Statutory Liquidity Ratio (SLR)** mandates the minimum percentage of deposits commercial banks must maintain in liquid assets like government securities.  Increasing SLR reduces the funds available for lending, controlling credit expansion.  Finally, **Open Market Operations (OMO)** involve the buying and selling of government securities by the central bank in the open market.  Selling securities absorbs liquidity, reducing credit, while buying injects liquidity, expanding credit.  These quantitative tools are used strategically by the central bank to manage inflation, maintain price stability, and influence the overall economic growth trajectory.`,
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
      <div className="cont">
        <header>
          <h1>Economics PYQ Solutions - 2019</h1>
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
            key='Part A'
            className={activeSection === 'part-a' ? 'active' : ''}
            onClick={() => setActiveSection('part-a')}
          >
            Part A
          </button>
          
          <button
            key='Part B'
            className={activeSection === 'part-b' ? 'active' : ''}
            onClick={() => setActiveSection('part-b')}
          >
            Part B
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

export default ExamSolutions1912Eco;
