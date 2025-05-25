import React, { useState } from 'react';

const ExamSolutions1912Account = () => {
  const [expandedQuestions, setExpandedQuestions] = useState({});
  const [activeSection, setActiveSection] = useState('section-1');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleQuestion = (questionId) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const toggleAllQuestions = (expand) => {
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32','q33','q34','q35','q36','q37','q38'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    
            'section-1': [
                
                {
                    id: 'q1',
                    
                    number: '1(a)',
                    text: `Fill in the blanks with appropriate word/ words :`,
                    answer: `The question is missing.  Please provide the fill-in-the-blank question so I can generate an NCERT-centric answer.`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1(b)',
                    text: `Choose the correct alternative :`,
                    answer: `The question is missing.  Please provide the question options for 1(b) so I can provide an NCERT-centric answer.`,
                    marks: '2',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '1(c)',
                    text: `State whether the following statements are “True” or “False” :`,
                    answer: `Please provide the statements to be evaluated as True or False.  I need the statements to answer the question.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '2',
                    text: `Give two distinctions between a not-for-profit organisation and a trading organisation.`,
                    answer: `Not-for-profit organisations primarily focus on social welfare and do not aim to make profits, unlike trading organisations whose main objective is profit maximisation through the sale of goods or services.  Secondly, not-for-profit organisations often rely on donations, grants, and membership fees for funding, while trading organisations generate revenue primarily through sales and market transactions.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '3',
                    text: `A and B are two partners sharing profits and losses in the ratio of 3: 2. C is admitted as a new partner for 1/5th share which he acquires 1/10th from A and 1/10th from B. Calculate new profit sharing ratio.`,
                    answer: `C's share is 1/5.  A sacrifices 1/10 and B sacrifices 1/10.  A's new share = 3/5 - 1/10 = 5/10 = 1/2. B's new share = 2/5 - 1/10 = 3/10.  Therefore, the new profit-sharing ratio between A, B, and C is 5:3:2.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '3 OR',
                    text: `Give two conditions under which a partnership firm is dissolved.`,
                    answer: `A partnership firm is dissolved when (i) the period for which the partnership was constituted expires, or (ii) any event agreed upon in the partnership deed for its dissolution occurs.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '4',
                    text: `Mention any two features of a debenture.`,
                    answer: `Debentures are instruments of debt acknowledging a loan.  Two features are: (i) they represent a loan advanced to a company, creating a creditor-debtor relationship; and (ii) they carry a fixed rate of interest payable periodically.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '5',
                    text: `What is the meaning of Cash Flow from Investing Activities?`,
                    answer: `Cash flow from investing activities refers to the cash inflows and outflows related to the acquisition and disposal of long-term assets and investments.  It includes purchases and sales of property, plant, and equipment (PP&E), investments in other companies, and lending to other entities.  Essentially, it reflects the cash impact of a company's investment decisions.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '6',
                    text: `What is meant by “super profit” in relation to valuation of goodwill?`,
                    answer: `Super profit, in the context of goodwill valuation, refers to the excess of average profits earned by a firm over the normal profits expected from its capital employed.  It represents the additional profit earned due to factors like superior management, brand reputation, or efficient operations.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '7',
                    text: `Mention three objectives of preparing financial statements.`,
                    answer: `The primary objectives of preparing financial statements are:  (i) to present a true and fair view of the financial position of the business, (ii) to ascertain the financial performance of the business during a given period, and (iii) to help in making informed decisions by various stakeholders like investors, creditors, and management.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    passage: `Stock = 50,000/-
Debtors = 80,000/-
Bills Receivable = 10,000/-
Advance Tax = 4,000/-
Cash = 30,000/-
Creditors = 60,000/-
Bills Payable = 40,000/-
Machinery = 50,000/-
Bank Overdraft = 4,000/-
Debentures = 70,000/-`,
                    number: '8',
                    text: `Calculate liquid ratio from the following information :`,
                    answer: `Liquid ratio is a measure of a company's short-term liquidity.  It is calculated by dividing liquid assets by current liabilities. Liquid assets include cash, marketable securities, and receivables (Debtors and Bills Receivable). Current liabilities include Creditors and Bills Payable.  Bank overdraft is also a current liability.  Therefore,

Liquid Assets = Cash + Debtors + Bills Receivable = 30,000 + 80,000 + 10,000 = 120,000

Current Liabilities = Creditors + Bills Payable + Bank Overdraft = 60,000 + 40,000 + 4,000 = 104,000

Liquid Ratio = Liquid Assets / Current Liabilities = 120,000 / 104,000 = 1.15 : 1`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '8 OR',
                    text: `What is Comparative Statement? Mention two objectives of preparing Comparative Statement.`,
                    answer: `A comparative statement is a financial statement that presents the financial data of two or more periods side-by-side, allowing for easy comparison and analysis of changes over time.  Two objectives of preparing a comparative statement are to identify trends in financial performance and position over time (e.g., growth in sales, changes in profitability) and to facilitate better decision-making by highlighting areas of strength and weakness in the business.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '9',
                    text: `What are contingent liabilities? Mention any two items.`,
                    answer: `Contingent liabilities are potential obligations that may arise depending on the occurrence of one or more uncertain future events.  They are not recognised as liabilities in the balance sheet until the event making the obligation probable occurs. Two examples are:  (i)  a pending lawsuit where the outcome is uncertain, and (ii) a guarantee given to a bank for a loan taken by another party.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '9 OR',
                    text: `Explain the average profit method of valuation of goodwill.`,
                    answer: `The average profit method is a simple way to value goodwill.  It involves calculating the average profit of the firm over a specific number of past years. This average profit is then multiplied by a pre-determined number of years' purchase (typically based on factors like the firm's stability and future prospects).  The resulting figure represents the value of the goodwill.  For example, if the average profit is ₹1,00,000 and the number of years' purchase is 3, the goodwill is valued at ₹3,00,000 (₹1,00,000 x 3).  The selection of the number of years' purchase is subjective and depends on various factors.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q15',
                    passage: `Stock of Medicines 01-01-2018 3,000  31-12-2018 500
Creditors for Medicines 2,000 1,300
Amount paid for medicines during 2018 was Rs. 10,800/-.`,
                    number: '10',
                    text: `Calculate amount of medicines consumed to be shown in the Income and Expenditure A/c for the year ended 31-12-2018 :`,
                    answer: `Opening stock of medicines: Rs. 3,000
Add: Purchases of medicines (Amount paid + increase in creditors): Rs. 10,800 + (Rs. 2,000 - Rs. 1,300) = Rs. 11,500
Total: Rs. 14,500
Less: Closing stock of medicines: Rs. 500
Amount of medicines consumed: Rs. 14,000`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '10 OR',
                    text: `Mention any three distinctions between Receipts and Payments A/c and Income and Expenditure A/c.`,
                    answer: `Receipts and Payments Account records all cash receipts and payments during a specific period, irrespective of whether they relate to the current year or not.  Income and Expenditure Account, on the other hand, records only the income earned and expenses incurred during a specific accounting period.  Secondly, Receipts and Payments Account shows the cash inflows and outflows, while Income and Expenditure Account shows the accrual basis of income and expenditure. Finally, Receipts and Payments Account is a summary of cash transactions, while Income and Expenditure Account is a summary of income and expenditure for a specific period, following the accrual concept.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '11',
                    text: `Mention any three limitations of Financial Statements.`,
                    answer: `Financial statements, while useful, have limitations.  Firstly, they are historical in nature, presenting past data which may not accurately reflect the current financial position. Secondly, they primarily focus on quantitative information, neglecting qualitative aspects like employee morale or brand reputation which significantly impact a business's success.  Finally, they are susceptible to manipulation through accounting policies and estimations, potentially misrepresenting the true financial picture.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '11 OR',
                    text: `Write three objectives of preparing Realisation Account.`,
                    answer: `The three objectives of preparing a Realisation Account are:

1. To ascertain the profit or loss on realisation of assets.  This involves comparing the sale proceeds of assets with their book values.

2. To determine the amount payable to or receivable from partners after settling all liabilities and distributing the assets' sale proceeds. This ensures fair distribution of remaining funds.

3. To present a clear and concise summary of all transactions related to the winding up of the partnership firm. This facilitates easy understanding of the final financial position.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q19',
                    passage: `Subscription Received:
2016-17 30,000
2017-18 2,25,000
2018-19 10,000
Donation for Building 60,000
Entrance Fee 23,000
Life Membership Fee 20,000
Printing and Stationery 38,750
Lighting Expenses 26,250
Rent and Taxes Paid 17,000
Telephone Charges 2,600
Postage 2,000
Salaries 88,000
Insurance 15,000
Interest Received 18,000
Locker Rent Received 42,000
Purchase of Furniture 2,00,000
Cash in hand as on 31-03-2018 23,400`,
                    number: '12',
                    text: `North East Club had a Cash balance of 20,000/- and Bank balance of 35,000/- respectively on 01/04/2017. From the following details prepare a Receipts and Payments Account for the year ended 31/3/2018 :`,
                    answer: `Receipts and Payments Account for the year ended 31st March 2018

**Receipts:**

Opening Cash Balance (01/04/2017): 20,000
Opening Bank Balance (01/04/2017): 35,000
Subscriptions: 2016-17 (30,000) + 2017-18 (2,25,000) = 2,55,000
Donations for Building: 60,000
Entrance Fees: 23,000
Life Membership Fees: 20,000
Interest Received: 18,000
Locker Rent Received: 42,000
**Total Receipts:** 4,73,000


**Payments:**

Printing and Stationery: 38,750
Lighting Expenses: 26,250
Rent and Taxes Paid: 17,000
Telephone Charges: 2,600
Postage: 2,000
Salaries: 88,000
Insurance: 15,000
Purchase of Furniture: 2,00,000
**Total Payments:** 3,69,600


**Closing Balance:**

Total Receipts (4,73,000) - Total Payments (3,69,600) = 1,03,400
Cash in hand as on 31-03-2018: 23,400
Therefore, Bank balance as on 31-03-2018: 1,03,400 - 23,400 = 80,000


**Note:**  Subscriptions received for 2018-19 (10,000) are not included in the Receipts as they relate to the next accounting period.  This follows the accrual concept, where revenue is recognized when earned, not when received.  The Receipts and Payments Account is a summary of cash inflows and outflows, not a comprehensive income statement.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q20',
                    passage: `(i) Subscription
(ii) Life Membership Fee
(iii) General Donation
(iv) Specific Donation
(v) Legacy`,
                    number: '12 OR',
                    text: `Explain in brief the treatment of the following items in preparation of Income and Expenditure Account :`,
                    answer: `(i) Subscription:  Income received from members' annual subscriptions is recorded in the Income and Expenditure Account.  Arrears of subscriptions are added to the current year's subscriptions, while subscriptions received in advance are shown as a liability.

(ii) Life Membership Fee:  This is treated as capital receipt and is credited to the Capital Fund. It is not included in the Income and Expenditure Account.

(iii) General Donation:  General donations are treated as income and are included in the Income and Expenditure Account.

(iv) Specific Donation:  Specific donations are earmarked for a particular purpose. They are credited to a separate fund and are not included in the Income and Expenditure Account.  Expenditure from this fund is shown separately.

(v) Legacy:  A legacy is a gift received after the death of a donor. It is treated as a capital receipt and credited to the Capital Fund.  It is not included in the Income and Expenditure Account.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '13',
                    text: `What is Cash Flow Statement? Explain its three limitations.`,
                    answer: `A Cash Flow Statement is a financial statement that shows the movement of cash and cash equivalents into and out of a company during a specific period.  It classifies these cash flows into operating, investing, and financing activities.  Three limitations of a cash flow statement are:  1) It does not reflect the company's profitability, focusing solely on cash flows. 2)  It can be manipulated through aggressive accounting practices, such as timing of payments. 3) It may not accurately reflect the company's true financial position if it relies heavily on non-cash transactions.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q22',
                    passage: `2016 (Rs.) | 2017 (Rs.)
Profit and Loss A/c 3,00,000 2,50,000
Bills Receivable 20,000 18,000
Provision for Depreciation 60,000 80,000
Outstanding Wages 18,000 15,000
Prepaid Insurance 6,000 9,000
Goodwill 40,000 32,000
Provision for Doubtful Debts 10,000 14,000
Debtors 1,20,000 80,000
Cash and Bank Balance 30,000 25,000`,
                    number: '13 OR',
                    text: `From the following information calculate the cash from operating activities :`,
                    answer: `To calculate cash from operating activities, we need to adjust the profit and loss account for non-cash items and changes in working capital.  The indirect method, as per NCERT principles, is suitable here.  First, we start with the profit after tax (which is given as Profit and Loss A/c).  Then, we add back non-cash expenses like depreciation (increase in provision for depreciation represents a non-cash expense). We deduct increases in current assets (like debtors and prepaid insurance) and add decreases in current assets (like bills receivable).  Similarly, we add increases in current liabilities (like outstanding wages and provision for doubtful debts) and deduct decreases in current liabilities.

Therefore, cash from operating activities for 2016 would be calculated as:

Profit and Loss A/c: 3,00,000
Add: Depreciation (increase in provision): 20,000 (80,000 - 60,000)
Less: Increase in Debtors: 40,000 (1,20,000 - 80,000)
Less: Increase in Prepaid Insurance: 3,000 (9,000 - 6,000)
Less: Decrease in Bills Receivable: 2,000 (20,000 - 18,000)
Add: Increase in Outstanding Wages: 3,000 (18,000 - 15,000)
Add: Increase in Provision for Doubtful Debts: 4,000 (14,000 - 10,000)

Cash from Operating Activities (2016) = 3,00,000 + 20,000 - 40,000 - 3,000 - 2,000 + 3,000 + 4,000 = Rs. 2,82,000

A similar calculation can be done for 2017 to arrive at the cash flow from operating activities for that year.  Note that this calculation uses the indirect method, focusing on adjustments to net profit to arrive at cash flow from operations, aligning with NCERT's treatment of cash flow statements.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '14',
                    text: `A business has a current ratio of 3:1 and a quick ratio of 1.2:1. If the Working Capital is 1,80,000, calculate current assets and stock.`,
                    answer: `Current Ratio = Current Assets / Current Liabilities = 3:1
Quick Ratio = (Current Assets - Stock) / Current Liabilities = 1.2:1
Working Capital = Current Assets - Current Liabilities = ₹1,80,000

Let Current Assets be 3x and Current Liabilities be x.  Therefore, 3x - x = 1,80,000, which simplifies to 2x = 1,80,000.  Solving for x, we get x = ₹90,000.

Thus, Current Liabilities = ₹90,000 and Current Assets = 3 * ₹90,000 = ₹2,70,000.

Substituting the values in the Quick Ratio formula: (₹2,70,000 - Stock) / ₹90,000 = 1.2

Solving for Stock: ₹2,70,000 - Stock = 1.2 * ₹90,000 = ₹1,08,000
Therefore, Stock = ₹2,70,000 - ₹1,08,000 = ₹1,62,000

Hence, Current Assets are ₹2,70,000 and Stock is ₹1,62,000.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '14 OR',
                    text: `What are profitability ratios? What is the significance of gross profit and operating profit ratio?`,
                    answer: `Profitability ratios are a type of financial ratio that shows a company's ability to generate earnings from its operations.  They are crucial in assessing the efficiency and effectiveness of a firm's management in generating profits from its resources.  The gross profit ratio and operating profit ratio are two important profitability ratios.

The gross profit ratio indicates the profitability of a business after deducting the cost of goods sold from revenue.  A higher gross profit ratio suggests better efficiency in managing production costs.  For example, a higher ratio might indicate effective inventory management or successful negotiation with suppliers.  A lower ratio might signal the need for cost-cutting measures in production or a review of pricing strategies.  It is calculated as (Revenue - Cost of Goods Sold) / Revenue * 100.

The operating profit ratio, also known as operating margin, shows the profitability of a business after deducting operating expenses from gross profit.  It reflects the efficiency of a company's operations in generating profit from its core business activities. A higher operating profit ratio indicates better control over operating expenses and efficient management of resources.  For instance, a higher ratio might be a result of effective cost control in areas like marketing, administration, and research and development. Conversely, a lower ratio might suggest the need to streamline operations and reduce unnecessary expenses. It is calculated as Operating Profit / Revenue * 100.  Both ratios are essential for evaluating a company's financial health and performance, providing insights into its pricing strategies, cost management, and overall operational efficiency.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q25',
                    passage: `Balance Sheet (Wag 714) Liabilities (Crt) Assets (7™*Ife) (2)
Sundry Creditors 16,000 Building (S41) 23,000
Capital :
A: 20,000/-
B: 7,500/-
C: 28,500 (40,000)
56,000 Debtors (c#Iia) 7,000
Stock (AGS As) 12,000
Patent (C*7G°0 ) 8,000
Bank (A) 6,000
56,000
"B" retired on the above date on the following terms:
i) Building to be appreciated by 8,800.
ii) Provision for doubtful debts be made @ 5% on debtors.
iii) Goodwill of the firm be valued at 9,000.
Pass necessary Journal Entries.`,
                    number: '15',
                    text: `A, B and C were partners sharing profits in the ratio of 3:2:1 respectively. Balance Sheet of the firm as at 31st March, 2017 stood as follows:`,
                    answer: `B's share of goodwill is 9,000 × (2/6) = 3,000.  A and C will compensate B for this, sharing the burden in their profit-sharing ratio (3:1). A's share is 3,000 × (3/4) = 2,250, and C's share is 3,000 × (1/4) = 750.

Journal Entries:

1. **Building Appreciation:**
   Dr. Building Account  8,800
   Cr. Revaluation Account 8,800

2. **Provision for Doubtful Debts:**
   Dr. Revaluation Account 350 (5% of 7,000)
   Cr. Provision for Doubtful Debts Account 350

3. **Goodwill:**
   Dr. Goodwill Account 9,000
   Cr. A's Capital Account 2,250
   Cr. C's Capital Account 750
   Cr. B's Capital Account 6,000

4. **B's Capital Account:**
   Dr. B's Capital Account (Balance)  [B's Capital + B's share of Goodwill - B's share of assets]
   Cr. Bank Account  [B's Capital + B's share of Goodwill - B's share of assets]  *(This requires calculation of B's share of assets based on the adjusted balance sheet)*

*(Note:  The exact amount for entry 4 requires calculating B's share of assets after revaluation and adjustments.  This calculation is not provided in the question, hence a placeholder is used.  The student should demonstrate the calculation of B's share of assets based on the adjusted values of assets after considering the revaluation and provision for doubtful debts.)*`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '15 OR',
                    text: `What is share forfeiture? State the procedure of forfeiture of shares.`,
                    answer: `Share forfeiture is a process where a company cancels the shares of a shareholder who has failed to pay the calls or installments due on their shares.  The procedure involves passing a board resolution authorizing forfeiture, giving the defaulter a reasonable notice, and then passing a second board resolution confirming the forfeiture.  The forfeited shares are then re-issued to recover the amount due.  The company accounts need to be adjusted to reflect the reduction in the number of issued shares and the amount recovered.  Any excess amount received on re-issuance is credited to the share forfeiture account, while any shortfall is debited to the same account.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '16',
                    text: `What is Partnership Deed? Mention its four principal clauses.`,
                    answer: `A Partnership Deed is a written agreement between partners of a firm, outlining the terms and conditions of their partnership.  It is not mandatory but highly recommended.  Four principal clauses typically included are:

1. **Name of the firm:** This clause specifies the name under which the business will operate.  For example, "XYZ & Co."

2. **Nature of business:** This clause clearly defines the type of business activities the partnership will undertake.  For instance, "manufacturing and selling of garments".

3. **Capital contribution of each partner:** This outlines the amount of capital each partner invests in the business.  This could be specified as a fixed amount or a percentage of the total capital.  Example: "Partner A contributes Rs. 50,000 and Partner B contributes Rs. 30,000".

4. **Profit and loss sharing ratio:** This clause determines how profits and losses will be shared among the partners.  This can be equal, unequal, or based on a pre-determined formula.  For example, "Profits and losses will be shared equally between Partner A and Partner B".`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q28',
                    passage: `Balance Sheet (W9E 14) Liabilities (C@t) Assets (7>*Ife) (2)
Sundry Creditors 16,000 Bills Receivable (29 1) 16,000
General Reserve 16,000 Furniture (@baa) 22,600
Capital Accounts :
P: 30,000
Q: 20,000
R: 20,000 70,000 Sundry Debtors 22,000
Cash at Bank (APS Gall) 8,000
Cash in Hand (99% Gal) 3,000
1,02,000 1,02,000
Q died on June 30, 2018. Under the agreement the executors of the deceased partner were entitled to:
a) Amount standing to the credit of Partner's Capital A/c.
b) Interest on Capital @ 5% p.a.
c) Share of goodwill on the basis of twice the average of the past three years' profit.
d) Share of profit from the closing of the last financial year to the date of death on the basis of last year's profit (2017-18).
e) Profits for the last three years were :
Year / a Profit / ae
(2)
2015 - 16 12,000/-
2016 - 17 16,000/-
2017 - 18 14,000/-
Prepare Q's capital account on the date of his death.`,
                    number: '16 OR',
                    text: `Following is the Balance Sheet of P, Q and R as on March 31, 2018.`,
                    answer: `Q's capital account as on June 30, 2018 will show the following:

**1. Capital Balance:** ₹20,000 (as per the balance sheet).

**2. Interest on Capital:**  Interest for 3 months (April 1 to June 30) on ₹20,000 @ 5% p.a. = (20000 * 5/100 * 3/12) = ₹250.

**3. Share of Goodwill:** Average profit of the last three years = (12000 + 16000 + 14000)/3 = ₹14000. Goodwill is twice the average profit, so Goodwill = 14000 * 2 = ₹28000. Q's share of goodwill (assuming equal profit sharing ratio) = 28000/3 = ₹9333.33 (approximately).

**4. Share of Profit:** Profit for 2017-18 was ₹14,000. Q's share of profit for three months (April 1 to June 30) = (14000/365 * 90/3) = ₹1084.93 (approximately).

**Q's Capital Account:**

| Particulars | Amount (₹) |
|---|---|
| Balance as per Balance Sheet | 20,000 |
| Add: Interest on Capital | 250 |
| Add: Share of Goodwill | 9333.33 |
| Add: Share of Profit | 1084.93 |
| **Total** | **30,668.26** |


Therefore, the balance in Q's capital account on the date of his death (June 30, 2018) is ₹30,668.26.  Note that rounding off may lead to slight variations in the final amount.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '17',
                    text: `Distinguish between Realisation Account and Revaluation Account.`,
                    answer: `A Realisation Account is prepared to record the sale proceeds of assets and the payment of liabilities during the dissolution of a partnership firm.  It shows the profit or loss on the realisation of assets.  Conversely, a Revaluation Account is prepared at the time of admission, retirement, or death of a partner to record the changes in the values of assets and liabilities. It reflects the increase or decrease in the value of assets and liabilities.  The Realisation Account deals with the actual sale proceeds and payments, while the Revaluation Account deals with the difference between the book value and the revalued value of assets and liabilities.  The Realisation Account's balance is transferred to the partners' capital accounts, while the Revaluation Account's balance is transferred to the old partners' capital accounts in the ratio of their old profit-sharing ratio.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q30',
                    passage: `Balance Sheet (Wag 714)
Liabilities (Crt) Assets (Wife) (2)
Creditors (“iNSaIHia) 11,200 Sundry Assets 59,000
Bills Payable (27a fe1) 1,800
Reserve Fund (af fe) 6,000
Capitals :
A: 20,000
B: 20,000 40,000
59,000 59,000
The firm is dissolved on the above date. Assets are realised at 49,600. Creditors allowed a discount of 2% and Dissolution Expenses came to 544.
Give Journal Entries to close the books of the firm.`,
                    number: '17 OR',
                    text: `A and B are partners sharing profits equally. Balance Sheet on September 2018 was as follows:`,
                    answer: `Realisation Account:

Dr.                                                               Cr.

Sundry Assets (59,000)                                      49,600
Creditors (11,200 - 2% discount = 10,976)                    10,976
Dissolution Expenses (544)                                      544
Profit on Realisation (49,600 - 10,976 - 544 = 37,080)       38,080


Bank Account:

Dr.                                                               Cr.

Realisation Account (38,080)                                     38,080


Creditors Account:

Dr.                                                               Cr.

Realisation Account (10,976)                                     10,976


Capital Accounts:

Dr.                                                               Cr.

A (20,000 + 19,040 = 39,040)                                    19,040
B (20,000 + 19,040 = 39,040)                                    19,040
Bank Account (38,080)                                             38,080


Note:  The profit on realisation (38,080) is divided equally between A and B (19,040 each).  The journal entries reflect the transfer of assets to the realisation account, payment to creditors, allocation of dissolution expenses, and the final distribution of profits to partners.  The balances in the capital accounts represent the final settlement amounts due to each partner.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '18',
                    text: `Discuss the process for allotment of shares of a company in case of oversubscription.`,
                    answer: `When a company receives applications for shares exceeding the number of shares offered (oversubscription), the allotment process follows a predetermined procedure.  The company's Board of Directors, based on the company's Articles of Association and the prospectus, decides on the allotment.  A common method is pro-rata allotment, where shares are allocated proportionally to the number of shares applied for by each applicant. For example, if 10,000 shares are offered and applications for 20,000 shares are received, each applicant will receive half the number of shares they applied for.  If the Articles of Association permit, the Board may also allot shares on a selective basis, prioritizing certain applicants, but this must be done fairly and transparently.  Any unallotted shares may be offered again or retained by the company.  The allotment process must comply with the Companies Act and SEBI regulations to ensure fairness and transparency to all applicants.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q32',
                    passage: `Particulars (fa24*) 2017 (2) 2018 (2)
Sales 4,00,000 5,00,000
Cost of Goods Sold 2,00,000 3,00,000
Administrative Expenses 40,000 1,00,000
Other Income 20,000 30,000
Income Tax 60,000 70,000`,
                    number: '18 OR',
                    text: `Prepare a Comparative Income Statement from the following particulars :`,
                    answer: `A comparative income statement presents the financial performance of a business over two or more periods, facilitating analysis of trends.  For the given data, we prepare a comparative income statement as follows:

| Particulars          | 2017       | 2018       |
|----------------------|------------|------------|
| Sales                | 4,00,000   | 5,00,000   |
| Less: Cost of Goods Sold | 2,00,000   | 3,00,000   |
| Gross Profit         | 2,00,000   | 2,00,000   |
| Less: Administrative Expenses | 40,000     | 1,00,000   |
| Operating Profit      | 1,60,000   | 1,00,000   |
| Add: Other Income     | 20,000     | 30,000     |
| Net Profit Before Tax | 1,80,000   | 1,30,000   |
| Less: Income Tax      | 60,000     | 70,000     |
| Net Profit After Tax  | 1,20,000   | 60,000     |


This statement shows a decrease in net profit from ₹1,20,000 in 2017 to ₹60,000 in 2018.  The increase in administrative expenses significantly impacted profitability, despite higher sales in 2018.  Further analysis could investigate the reasons behind the rise in administrative costs.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q33',
                    passage: `Dr. Trial Balance (Gye Fier 71a) Cr.
Particulars (f444%) Particulars (fa<4*) (2)
Machinery (ag7ifs) 10,000 Capital :
Furniture (S1Ib@a) 20,860 Rana = 65,000
Rent (44 Sil) 19,740 Raju = 3,000 7,000
Salaries (%4al) 9,000
Debtors (Cam) 40,500
Cash at Bank (@&o Gall) 45,000
Drawings ( a) 2 Commission (We) 300
Raju (Al) = 3,000
Closing Stock (ARRI AeS) 12,500 Commission (7ef8) 5,000
Trading Account (aaeera far') : Gross Profit (2 71) 57,200
1,85,900 1,85,900
Prepare the Profit & Loss Account and Profit & Loss Appropriation Account for the year ended 31st March, 2018 and a Balance Sheet of the Firm as on that date after taking into consideration the following additional information :
1) Depreciate Machinery @ 10% p.a. and Furniture @ 20% p.a.
ii) Partners will get interest on Capital @ 5% p.a.
iii) Raju is entitled to a salary of 1,800 p.a.
iv) The Profit sharing ratio between Rana and Raju was 3:2.`,
                    number: '19',
                    text: `Following is the Trial Balance of Rana and Raju as on 31st March, 2018 :`,
                    answer: `**Profit & Loss Account for the year ended 31st March, 2018**

Gross Profit: 57,200
Less: Rent: 19,740
Salaries: 9,000 + 1,800 (Raju's Salary) = 10,800
Depreciation on Machinery (10% of 10,000): 1,000
Depreciation on Furniture (20% of 20,860): 4,172
Commission: 5,300 (300 + 5000)
Net Profit before Interest on Capital: 57,200 – 19,740 – 10,800 – 1,000 – 4,172 - 5,300 = 16,188

**Profit & Loss Appropriation Account for the year ended 31st March, 2018**

Net Profit: 16,188
Add: Interest on Capital:
Rana (5% of 65,000): 3,250
Raju (5% of 3,000): 150
Total: 3,400
Net Profit after Interest: 16,188 + 3,400 = 19,588
Less:  Profit sharing (3:2 ratio):
Rana (3/5 * 19,588): 11,753
Raju (2/5 * 19,588): 7,835


**Balance Sheet as on 31st March, 2018**

**Liabilities:**

Capital Accounts:
Rana: 65,000 + 11,753 = 76,753
Raju: 3,000 + 7,835 = 10,835
Creditors (implied from trial balance):  (Calculate by deducting all assets from liabilities in the trial balance.  This information is missing from the question and needs to be derived.)
Drawings: 2,000

**Assets:**

Machinery: 10,000 – 1,000 = 9,000
Furniture: 20,860 – 4,172 = 16,688
Debtors: 40,500
Cash at Bank: 45,000
Closing Stock: 12,500
(Note:  The trial balance shows a Commission expense of 5300.  This is likely an error and should be clarified.  The above solution assumes this is a total commission expense.  If it is a commission receivable, it would be added to the assets side.)


**(Note:  The above solution requires some assumptions due to missing information in the provided trial balance.  A complete and accurate solution requires a correctly balanced trial balance with all accounts clearly identified as debit or credit.)**`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q34',
                    passage: `On Application— Rs. 25 per share
On Allotment — Rs. 25 per share
On First Call — Rs. 20 per share
On Final Call — Rs. 30 per share
All the shares were duly subscribed for, called-up and paid-up, except Mr. A holding 400 shares did not pay the final call money. Show the entries in the Cash Book and Journal of the company for the above transactions.`,
                    number: '20',
                    text: `M. S. Limited issued 1,000 equity shares of Rs. 100 each payable as follows :`,
                    answer: `The company received applications for 1000 shares.  The cash book will record the receipts for application, allotment, first call, and final call money.  The total application money received is 1000 shares * Rs. 25/share = Rs. 25,000.  The allotment money received is also Rs. 25,000. The first call money received is Rs. 20,000.  For the final call, Mr. A did not pay for 400 shares, so the amount received is (1000-400) shares * Rs. 30/share = Rs. 18,000.  The total cash received is Rs. 88,000.  This will be recorded as a debit in the cash book.

The journal entries will reflect the following:

* **Application Money Received:** Dr. Bank Account Rs. 25,000; Cr. Share Application Account Rs. 25,000.
* **Allotment Money Received:** Dr. Bank Account Rs. 25,000; Cr. Share Allotment Account Rs. 25,000.
* **First Call Money Received:** Dr. Bank Account Rs. 20,000; Cr. First Call Account Rs. 20,000.
* **Final Call Money Received:** Dr. Bank Account Rs. 18,000; Cr. Final Call Account Rs. 18,000.
* **Transfer of Application Money to Share Capital:** Dr. Share Application Account Rs. 25,000; Cr. Share Capital Account Rs. 25,000.
* **Transfer of Allotment Money to Share Capital:** Dr. Share Allotment Account Rs. 25,000; Cr. Share Capital Account Rs. 25,000.
* **Transfer of First Call Money to Share Capital:** Dr. First Call Account Rs. 20,000; Cr. Share Capital Account Rs. 20,000.
* **Mr. A's unpaid final call:** Dr. Calls-in-Arrears Account Rs. 12,000; Cr. Final Call Account Rs. 12,000. (400 shares * Rs. 30/share).


These entries reflect the cash received and the transfer of money from various share application and call accounts to the share capital account, along with the recording of Mr. A's unpaid amount as calls-in-arrears.  The final share capital account will show a balance of Rs. 80,000 (1000 shares * Rs. 80 called-up capital).`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q35',
                    passage: `a) Redemption of Debentures
b) Loss on Isssue of Debentures
c) Minimum Subscription`,
                    number: '20 OR',
                    text: `Write short notes on:`,
                    answer: `a) Redemption of debentures refers to the repayment of the principal amount borrowed through the issue of debentures at the maturity date or as per the terms and conditions specified in the debenture certificate.  Methods include redemption at maturity, redemption by drawings, and redemption through sinking fund.

b) Loss on issue of debentures arises when debentures are issued at a discount or when the expenses incurred in issuing debentures exceed the discount received.  This loss is shown in the statement of profit and loss.  For example, if debentures of ₹100 are issued at ₹95, the loss per debenture is ₹5.

c) Minimum subscription refers to the minimum amount of debentures that must be subscribed for during the initial public offer (IPO) for the issue to be considered successful.  If the minimum subscription is not met, the company is legally bound to return the application money to the applicants.  This is a crucial aspect of protecting investors and ensuring the financial stability of the company.  The Companies Act specifies the minimum subscription percentage.`,
                    marks: '8',
                    type: 'short'
                }
            ,
                {
                    id: 'q36',
                    passage: `i) Issued at Par and Redeemable at par after 5 years.
ii) Issued at Par and Redeemable at a premium of 5% after 5 years.
iii) Issued at a Premium of 5% Redeemable at Par after 5 years.`,
                    number: '21',
                    text: `S. K. Ltd. issued 1,000, 12% Debentures of Rs. 100 each. Give journal entries for Redemption of the debentures in the books of the company under the following conditions :`,
                    answer: `**(i) Issued at Par and Redeemable at Par after 5 years:**

Dr. Debentures  1,00,000
Cr. Bank Account 1,00,000
(Being debentures redeemed at par)


**(ii) Issued at Par and Redeemable at a premium of 5% after 5 years:**

Premium on Redemption of Debentures = 1,000 debentures * Rs. 100 * 5% = Rs. 5,000

Dr. Debentures 1,00,000
Dr. Loss on Redemption of Debentures 5,000
Cr. Bank Account 1,05,000
(Being debentures redeemed at a premium of 5%)


**(iii) Issued at a Premium of 5% Redeemable at Par after 5 years:**

Premium on Issue of Debentures = 1,000 debentures * Rs. 100 * 5% = Rs. 5,000

Dr. Debentures 1,00,000
Dr. Premium on Issue of Debentures 5,000
Cr. Bank Account 1,05,000
(Being debentures redeemed at par; premium on issue written off)

Note:  The treatment of the loss on redemption in (ii) assumes that the loss is not material and is directly charged to the profit and loss account.  If the loss is material, it might be treated differently according to accounting standards not explicitly covered in basic NCERT.  Similarly, the treatment of the premium on issue in (iii) assumes it's written off against the redemption.  Alternative treatments might exist depending on the company's accounting policies.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q37',
                    passage: `i) Authorised Share Capital
ii) Call-in-Arrear
iii) Pro-Rata Allotment
iv) Preference Share`,
                    number: '21 OR',
                    text: `Write short notes on:`,
                    answer: `i) Authorised share capital is the maximum amount of share capital a company can issue as per its Memorandum of Association.  It represents the total number of shares the company is legally permitted to issue.

ii) Call-in-arrears refers to the amount of money that shareholders have not paid on shares already allotted to them.  It represents the unpaid portion of the called-up capital.

iii) Pro-rata allotment is a method of allotting shares where shares are distributed proportionally among applicants when the demand for shares exceeds the number of shares available for issue.  If an applicant applies for more shares than are available, they receive a proportionate share of the available allotment. For example, if 100 shares are available and applications for 200 shares are received, each applicant will receive half the number of shares they applied for.

iv) Preference shares are a type of share that gives its holders preferential rights over equity shareholders in receiving dividends and repayment of capital during liquidation.  They usually offer a fixed rate of dividend, which is paid before dividends are paid to equity shareholders.


OR

Authorised share capital is the maximum amount of share capital a company can issue, as stated in its MoA.  Issued share capital is the portion of authorised share capital that has been offered to the public.  Subscribed share capital is the portion of issued share capital that has been accepted by investors.  Called-up capital is the portion of subscribed share capital that the company has demanded from shareholders.  Paid-up capital is the portion of called-up capital that has been paid by shareholders.  Calls-in-arrears represent the unpaid portion of called-up capital.  These terms are crucial for understanding a company's capital structure and financial health.  A company cannot issue shares beyond its authorised share capital.  The difference between the various types of capital highlights the stages of share issuance and payment.`,
                    marks: '8',
                    type: 'short'
                }
            ,
                {
                    id: 'q38',
                    
                    number: '22',
                    text: `Vimal and Nirmal are partners in a firm sharing profits and losses in the ratio 3:2. Their Balance Sheet as on 31st December, 2018 was as under:`,
                    answer: `The question is incomplete; a balance sheet is needed to answer.  To provide an NCERT-centric answer, I need the Balance Sheet data for Vimal and Nirmal's firm as on 31st December 2018.  Once the balance sheet is provided, I can prepare a solution addressing aspects like preparation of the balance sheet, calculation of capital, and any other relevant accounting concepts from the NCERT textbook, tailored to the 8-mark allocation.  The answer will cover relevant topics such as partnership accounting, profit and loss sharing, and balance sheet preparation as per NCERT guidelines.`,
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
          <h1>Accountancy PYQ Solutions - 2019</h1>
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
            key='Section 1'
            className={activeSection === 'section-1' ? 'active' : ''}
            onClick={() => setActiveSection('section-1')}
          >
            Section 1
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

      .cont  h1 {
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

export default ExamSolutions1912Account;
