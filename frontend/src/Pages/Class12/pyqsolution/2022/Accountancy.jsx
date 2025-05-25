import React, { useState } from 'react';

const ExamSolutions2212acount = () => {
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
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22'];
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
                    passage: `(i) Income and Expenditure Account is prepared on ____ basis.
(ii) Liability of a partner is:
(iii) Annual Report is issued by a company to its:
(iv) Liquid ratio is the relationship between ____ and current liabilities.
(v) Equity shareholders are ____ of a company.`,
                    number: '1(a)',
                    text: `Fill in the blanks with appropriate word/words: (any four)`,
                    answer: `(i) accrual

(ii) unlimited

(iii) shareholders and stakeholders

(iv) liquid assets

(v) owners`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    passage: `(i) When a new partner is admitted:
(a) Consent of all the partners is required.
(b) Consent of majority of the partners is required.
(c) Consent of any one partner is required.

(ii) Balance of shares forfeited account after re-issue is transferred to:
(a) Reserve Fund
(b) Profit and Loss Account
(c) Capital Reserve`,
                    number: '1(b)',
                    text: `Choose the correct alternative:`,
                    answer: `(i) (a) Consent of all the partners is required.

(ii) (c) Capital Reserve`,
                    marks: '2',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q3',
                    passage: `(i) Outstanding subscription is an asset.
(ii) A Preference Shareholder gets interest at a fixed rate.
(iii) Company’s shares are generally transferable.
(iv) Life membership fee is a capital receipt.`,
                    number: '1(c)',
                    text: `State whether the following statements are “True” or “False”: (any two)`,
                    answer: `(i) False. Outstanding subscription represents money receivable from shareholders for shares allotted but not yet paid; it is a current asset, not a fixed asset.

(iii) True.  Company shares are freely transferable unless the articles of association impose restrictions.  This is a key feature of a company's structure.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '2',
                    text: `Mention two features of a not-for-profit organisation.`,
                    answer: `Two features of a not-for-profit organisation are:  1) They primarily focus on social welfare or a specific cause rather than generating profit for owners.  2)  Their surplus revenue, if any, is reinvested back into the organisation to further its mission, rather than being distributed as dividends to shareholders.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '3',
                    text: `What is Profit and Loss Appropriation Account?`,
                    answer: `A Profit and Loss Appropriation Account is a statement prepared by a partnership firm after the Profit and Loss Account to show how the net profit (or net loss) is distributed among the partners.  It shows the appropriation of profits among partners after considering their salaries, interest on capital, and other agreed-upon sharing arrangements as per the partnership deed.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '4',
                    text: `What is the meaning of Cash Flow from Financing Activities?`,
                    answer: `Cash flow from financing activities refers to the cash inflows and outflows related to the financing of the business.  It includes transactions related to long-term liabilities like borrowings and repayments of loans, equity capital, and dividends.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '5',
                    text: `Mention any two features of a debenture.`,
                    answer: `Debentures are instruments of debt acknowledging a loan.  Two features are: (i) they represent a loan advanced to a company, creating a creditor-debtor relationship; (ii) they carry a fixed rate of interest payable periodically.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '6',
                    text: `Mention any two rights of a partner.`,
                    answer: `Two rights of a partner are:  the right to participate in the management of the business and the right to share in the profits of the firm.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '7',
                    text: `A and B are partners sharing profits and losses in the ratio 3:2. C is admitted into the partnership. A surrendered 1/4th of his share and B surrendered 1/5th of his share in favour of C. Determine the new profit sharing ratio.
OR
Write three distinctions between Fixed Capital Account and Fluctuating Capital Account.`,
                    answer: `A's share = 3/5
B's share = 2/5

A surrendered 1/4th of his share = (1/4) * (3/5) = 3/20
B surrendered 1/5th of his share = (1/5) * (2/5) = 2/25

C's share = 3/20 + 2/25 = (15 + 8)/100 = 23/100

A's new share = (3/5) - (3/20) = (12-3)/20 = 9/20
B's new share = (2/5) - (2/25) = (10-2)/25 = 8/25 = 32/100

New profit sharing ratio of A, B and C = 9/20 : 8/25 : 23/100  = 45:32:23


OR

Three distinctions between Fixed Capital Account and Fluctuating Capital Account are:

1. **Capital Balance:** Fixed capital account maintains a constant capital balance throughout the accounting period, while fluctuating capital account shows varying capital balances due to drawings, additional capital introduced, and share of profits/losses.

2. **Drawing Treatment:** Drawings in a fixed capital account are recorded separately in a drawing account and are not directly deducted from the capital account. In a fluctuating capital account, drawings are directly deducted from the capital balance.

3. **Profit/Loss Distribution:** In a fixed capital account, the profit or loss is distributed among partners, but the capital balance remains unchanged. In a fluctuating capital account, the profit or loss is added to or subtracted from the capital balance, thus changing the capital balance.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '8',
                    text: `Explain three uses of financial statements.`,
                    answer: `Financial statements, primarily the Balance Sheet, Profit and Loss Account, and Cash Flow Statement, serve several crucial purposes.  Firstly, they help assess the financial position of a business.  By analyzing the Balance Sheet, stakeholders can understand the company's assets, liabilities, and equity at a specific point in time, revealing its solvency and liquidity. Secondly, they are vital for evaluating the profitability and performance of a business. The Profit and Loss Account shows the revenue earned, expenses incurred, and the resulting profit or loss over a period, allowing for performance analysis and comparison with previous periods or competitors.  Thirdly, they aid in making informed financial decisions.  Investors use financial statements to assess the risk and return associated with investing in a company, while creditors use them to evaluate the creditworthiness of a borrower.  These statements provide crucial information for decision-making related to investment, lending, and overall business strategy.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '9',
                    text: `Mention any three objectives of preparing a Comparative Statement.
OR
A company’s stock is Rs. 2,00,000. Total liquid assets are Rs. 8,00,000 and quick ratio is 2:1. Calculate current ratio.`,
                    answer: `The objectives of preparing a Comparative Statement are: (i) to highlight the changes in financial position of a business over a period of time, facilitating trend analysis; (ii) to compare the performance of a business with its competitors or industry benchmarks; and (iii) to aid in decision-making by revealing areas of strength and weakness.


OR


Quick Ratio = Quick Assets / Current Liabilities = 2:1
Quick Assets = Total Liquid Assets - Stock = 8,00,000 - 2,00,000 = 6,00,000
Current Liabilities = Quick Assets / 2 = 6,00,000 / 2 = 3,00,000
Current Ratio = Current Assets / Current Liabilities
Current Assets = Total Liquid Assets = 8,00,000
Current Ratio = 8,00,000 / 3,00,000 = 8/3 = 2.67:1`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '10',
                    text: `Explain the following terms:
(i) Capital Fund
(ii) Life Membership Fee
(iii) Entrance Fee
OR
Write three features of Fund Based Accounting.
OR
Calculate the amount of stationery consumed to be shown in the Income and Expenditure A/c for the year ended 31st December, 2020:
01-01-2020  31-12-2020
Creditors for stationery  4,000  6,200
Stock of stationery  5,400  5,000
During the year 2020 payment made for stationery was 40,000.`,
                    answer: `(i) Capital Fund:  It represents the accumulated surplus of a not-for-profit organisation. It is the excess of assets over liabilities and is shown on the liabilities side of the balance sheet.

(ii) Life Membership Fee: This is a single, lump-sum payment made by a member to gain lifelong membership of an organisation.  It is treated as a capital receipt and forms part of the capital fund.

(iii) Entrance Fee: A fee charged from a new member at the time of joining an organisation.  Similar to life membership fee, it is a capital receipt and increases the capital fund.


OR

Three features of Fund Based Accounting are:  (a) Separate accounts are maintained for each fund. (b)  Each fund's income and expenditure are recorded separately. (c)  The accounting equation (Assets = Liabilities + Fund Balance) is applied to each fund individually.


OR

Calculation of stationery consumed:

Opening Stock of Stationery: ₹5,400
Add: Purchases of Stationery (Payments made): ₹40,000
Less: Closing Stock of Stationery: ₹5,000
Add: Increase in Creditors (6200-4000): ₹2200

Stationery Consumed: ₹5,400 + ₹40,000 - ₹5,000 + ₹2200 = ₹42,600

The amount of stationery consumed to be shown in the Income and Expenditure Account for the year ended 31st December 2020 is ₹42,600.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '11',
                    text: `Write three differences between Realisation Account and Revaluation Account.
OR
Write any three uses of Cash Flow Statement.`,
                    answer: `Realisation Account records the profit or loss on the sale of assets during dissolution of a partnership firm, while Revaluation Account records the profit or loss on revaluation of assets and liabilities at the time of admission, retirement or death of a partner.  Realisation Account deals with the sale proceeds of assets and payment of liabilities, whereas Revaluation Account deals with the difference between the book value and the revalued value of assets and liabilities.  Finally, Realisation Account is prepared only at the time of dissolution, while Revaluation Account is prepared at various times like admission, retirement, or death of a partner, as well as dissolution.


OR


Cash Flow Statement helps in assessing the firm's liquidity position, evaluating its ability to meet its short-term and long-term obligations, and making informed decisions regarding investments and financing.  It facilitates comparison of cash flows over different periods, highlighting trends and patterns.  Furthermore, it aids in evaluating the efficiency of cash management and identifying areas for improvement in cash flow generation and utilization.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '12',
                    text: `Prepare Income and Expenditure Account from the following Receipts and Payments Account and other details of Surya Club for the year ended 31st December, 2019:

Receipts and Payments Account
Dr. Cr.
Receipt  Payments
To Balance b/d  By Salaries 12,000
Cash-in-hand 10,000
To Subscriptions By Honorarium 3,000
2018 — 900 By Travelling Expenses 2,000
2019 — 19,000
2020 — 1,000  20,900
To Sale of newspaper 100 By Investment 10,000
To Life Membership Fee 5,000 By Construction of Building 7,000
To Donation 6,000 By Rent 2,000
To Donation for Building 8,000 By Postage 1,000
To Interest 200 By Balance c/d
To Maintenance Grant 2,000 Cash-in-hand 11,200
To Sale of Furniture 1,000

Other details:
(i) Outstanding Salaries — 1,000
(ii) Subscription outstanding — 2,000
(iii) Subscription for 2019 received in 2018 — 200

OR
Write five distinctions between Receipts and Payments Account and Income and Expenditure Account.`,
                    answer: `Surya Club
Income and Expenditure Account for the year ended 31st December 2019

Income:
Subscriptions: 19000 + 2000 (outstanding) - 200 (received in advance) = 20800
Sale of Newspaper: 100
Life Membership Fee: 5000
Donation (Revenue): 6000
Interest: 200
Maintenance Grant: 2000
Sale of Furniture: 1000  
Total Income: 35000

Expenditure:
Salaries: 12000 + 1000 (outstanding) = 13000
Honorarium: 3000
Travelling Expenses: 2000
Rent: 2000
Postage: 1000
Total Expenditure: 21000

Excess of Income over Expenditure: 35000 - 21000 = 14000

Note:  Donation for Building and Construction of Building are capital receipts and payments respectively and are not included in the Income and Expenditure Account.  The Investment is also a capital item and not included.  The opening and closing balances of cash are also not included in the Income and Expenditure Account.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '13',
                    text: `Explain the method of calculating “Cash flows from Operating Activities” under the direct method.
OR
Calculate cash from operating activities from the following information:
2019  2020
Profit and Loss A/c  60,000  65,000
Debtors  87,000  50,000
Bills Receivable  62,000  1,03,000
General Reserve  2,02,000  2,37,000
Salary Outstanding  30,000  12,000
Wages Prepaid  5,000  7,000
Goodwill  80,000  70,000
Cash and Bank Balance  40,000  30,000`,
                    answer: `The direct method of calculating cash flows from operating activities involves determining cash inflows and outflows related to the business's main operations.  It directly adds up cash receipts from customers (including cash sales and collections from debtors) and subtracts cash payments to suppliers, employees (salaries, wages), and others for operating expenses.  This method requires detailed information on cash receipts and payments, which is not always readily available.  Therefore, the indirect method is often preferred.


OR


Cash flow from operating activities can be calculated using the indirect method, starting with net profit.  The provided data lacks sufficient information for a direct method calculation. Using the indirect method:

Net Profit (2020): 65,000

Adjustments:

* Increase in Debtors (87,000 - 50,000 = 37,000): Deduct 37,000 (increase in debtors represents sales on credit, not cash)
* Increase in Bills Receivable (103,000 - 62,000 = 41,000): Deduct 41,000 (similar to debtors)
* Increase in General Reserve (237,000 - 202,000 = 35,000):  This is a non-cash item and is ignored in cash flow calculation.
* Decrease in Salary Outstanding (30,000 - 12,000 = 18,000): Add 18,000 (reduction means salaries paid in cash)
* Increase in Wages Prepaid (7,000 - 5,000 = 2,000): Deduct 2,000 (prepaid wages are not cash outflows yet)
* Decrease in Goodwill (80,000 - 70,000 = 10,000): This is a non-operating item and is ignored.

Cash Flow from Operating Activities (Indirect Method): 65,000 - 37,000 - 41,000 + 18,000 - 2,000 = -1,000

Note:  A complete calculation requires more detailed information on operating expenses and other cash inflows and outflows.  This calculation is an approximation using the limited data provided.  The negative cash flow suggests potential issues with cash management.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '14',
                    text: `What is Ratio Analysis? Mention any three limitations of ratio analysis. 2+3=5
OR
Briefly explain the meaning and significance of any two of the following ratios: 2x2=5
(i) Debt-Equity Ratio
(ii) Gross Profit Ratio
(iii) Quick Ratio
(iv) Stock Turnover Ratio
OR
Cost of Goods Sold — 3,00,000
Stock Turnover Ratio — 6 times
Find out the value of Opening Stock, if Opening Stock is 10,000 less than the Closing Stock.`,
                    answer: `Ratio analysis is a technique of financial analysis in which the relationship between two or more items of financial statements is expressed in the form of ratios.  It helps in evaluating the financial performance and position of a business.

Three limitations of ratio analysis are:  (i) Ratios are calculated from accounting data which may be manipulated. (ii)  Ratios are only indicators and do not provide a complete picture of the financial health of a business.  (iii)  Comparison of ratios across different companies may be difficult due to variations in accounting policies and industry practices.


OR

(i) **Debt-Equity Ratio:** This ratio indicates the proportion of debt and equity used to finance the assets of a business. It is calculated as Total Debt / Total Equity. A higher debt-equity ratio signifies higher reliance on borrowed funds, which increases financial risk but can also lead to higher returns.  A lower ratio suggests greater financial stability.

(ii) **Gross Profit Ratio:** This ratio measures the profitability of a business after deducting the cost of goods sold from revenue. It is calculated as (Revenue – Cost of Goods Sold) / Revenue * 100. A higher gross profit ratio indicates better efficiency in managing production costs and pricing strategies.


OR

Let Closing Stock be 'x'.
Opening Stock = x - 10,000
Stock Turnover Ratio = Cost of Goods Sold / Average Stock
6 = 3,00,000 / [(x + x - 10,000) / 2]
12 = 3,00,000 / (2x - 10,000)
12(2x - 10,000) = 3,00,000
24x - 1,20,000 = 3,00,000
24x = 4,20,000
x = 17,500 (Closing Stock)
Opening Stock = 17,500 - 10,000 = 7,500
Therefore, the value of Opening Stock is 7,500.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '15',
                    text: `From the following Income Statement, prepare a Common Size Income Statement and give your comments:
2018  2019 Particulars 2018 (%)  2019 (%)
To Cost of Goods Sold 95,000 1,05,000
To Gross Profit c/d 25,000 40,000
1,20,000 1,45,000
By Net Sales 1,20,000 1,45,000
By Gross Profit b/d 25,000 40,000
To Office Expenses 2,000 8,000
To Distribution Expenses 3,000 5,000
To Net Profit c/d 20,000 27,000
25,000 40,000

OR
Give the new format of the Balance Sheet of a company (main headings only) as per the requirements of the revised Schedule-VI of the Companies Act.
OR
Give five points of distinctions between under-subscription and over-subscription.`,
                    answer: `To prepare a common size income statement, we express each item as a percentage of net sales.  For 2018: Cost of Goods Sold (95,000/120,000) * 100 = 79.17%; Gross Profit (25,000/120,000) * 100 = 20.83%; Office Expenses (2,000/120,000) * 100 = 1.67%; Distribution Expenses (3,000/120,000) * 100 = 2.5%; Net Profit (20,000/120,000) * 100 = 16.67%.  For 2019: Cost of Goods Sold (105,000/145,000) * 100 = 72.41%; Gross Profit (40,000/145,000) * 100 = 27.59%; Office Expenses (8,000/145,000) * 100 = 5.52%; Distribution Expenses (5,000/145,000) * 100 = 3.45%; Net Profit (27,000/145,000) * 100 = 18.62%.

Comments:  The gross profit margin improved from 20.83% to 27.59%, indicating better pricing or reduced cost of goods sold. However, office expenses increased significantly as a percentage of sales, from 1.67% to 5.52%, which needs investigation.  Net profit margin also showed improvement, rising from 16.67% to 18.62%, suggesting overall improved profitability.  Further analysis is needed to understand the reasons behind the changes in expense ratios.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '16',
                    text: `A, B and C were in partnership sharing profits and losses in the ratio of 3:2:1. On 1st January, 2020, B retired from the firm. On that date their Balance Sheet was as follows:
Balance Sheet Liabilities Assets
Creditors 27,180 Cash 9,400
Debtors 16,000
Capitals:
Building 46,000
A: 30,000
B: 20,000
70,000
97,180 97,180

The terms of the retirement were:
(i) Building is to be appreciated by 14,000
(ii) Provision for doubtful debts is to be made at 5% on the debtors.
(iii) The goodwill of the firm is to be valued at 36,000.
(iv) No cash is to be paid to B immediately and the balance of his capital account is to be transferred to his loan account.

Prepare Revaluation Account and Partners’ Capital Account.
OR
Write the uses of securities premium amount.`,
                    answer: `Revaluation Account

| Particulars | Dr. Amount (₹) | Cr. Amount (₹) |
|---|---|---|
| To Provision for Doubtful Debts (5% of 16,000) | 800 |  |
| To Building Appreciation | 14,000 |  |
| By Goodwill |  | 36,000 |
| By Balance c/d (Balancing Figure) |  | 21,200 |
| **Total** | **25,800** | **25,800** |


Partners' Capital Accounts

| Particulars | A (₹) | B (₹) | C (₹) |
|---|---|---|---|
| Balance b/d | 30,000 | 20,000 | 10,000 |
| Share of Goodwill (36,000 x 3/6, 2/6, 1/6) | 18,000 | 12,000 | 6,000 |
| Share of Revaluation Profit (21,200 x 3/6, 2/6, 1/6) | 10,600 | 7,067 | 3,533 |
| Total | 58,600 | 40,067 | 19,533 |
| B's Capital transferred to Loan A/c |  | (40,067) |  |
| Balance c/d | 58,600 |  | 19,533 |
| **Total** | **58,600** | **40,067** | **19,533** |

Note:  The figures are rounded off to the nearest rupee.  The exact distribution of the revaluation profit might vary slightly depending on rounding methods.  The solution demonstrates the process as per NCERT principles of accounting for partnership adjustments upon partner retirement.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '17',
                    text: `P, Q and R were in partnership sharing profits and losses in the ratio of 4:3:3. On 31st March, 2020 their Balance Sheet was as follows:
Balance Sheet
Liabilities Assets
Creditors 87,000 Fixed Assets 2,90,000
Reserve 33,000 Stock and Debtors 85,000
Capital Accounts:
Cash 15,000
P — 1,05,000
Q — 85,000
R — 80,000 2,70,000
3,90,000 3,90,000

‘Q’ died on 30.6.2020. Under the partnership agreement the executors of a deceased partner were entitled to:
(a) Amount standing to the credit of the deceased partner's capital account.
(b) Interest on capital @ 12% p.a.
(c) His share of goodwill. The goodwill of the firm on Q’s death was valued at 2,70,000.
(d) Share of profit from the closing of the last financial year to the date of death on the basis of last year’s profits.

The profit of the firm for the year ended 31.3.2020 was 2,40,000.

Prepare Q’s capital account on the date of his death.
OR
Distinguish between Profit and Loss account and Profit and Loss Appropriation account.`,
                    answer: `Q’s Capital Account as on 30.6.2020:

**Opening Capital:** ₹85,000

**Add:** Interest on Capital (₹85,000 x 12% x 3/12) : ₹2,550

**Add:** Share of Goodwill: (2,70,000 x 3/10) : ₹81,000

**Add:** Share of Profit (2,40,000 x 3/10 x 3/12): ₹1,800  *(Profit for the year ended 31.3.2020 is shared in the profit-sharing ratio.  Profit from 31.3.2020 to 30.6.2020 is calculated for 3 months.)*

**Total:** ₹1,70,350`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '18',
                    text: `What is Realisation Account? Write three cases where a partnership firm may be dissolved by a court. 2+3=5
OR
Amal and Bimal are two partners in a firm. They share profits as 3:2. Following is their Balance Sheet as on 31st March, 2021 on which date the firm is dissolved:
Balance Sheet
Liabilities Assets
Creditors 20,000 Fixed Assets 30,000
Reserve 5,000 Stock 10,000
Capitals:
Debtors 15,000
Amal: 20,000 Cash 3,000
Bimal 15,000 Profit & Loss A/c 2,000
60,000 60,000

Fixed Assets are realised at 28,000. Stock at 8,000 and Debtors at 13,000. Expenses on realisation are 1,500. Creditors are paid at a discount of 10%.

Prepare Realisation Account, Partners’ Capital Account and Cash Account. 2+2+1=5`,
                    answer: `A Realisation Account is an account prepared during the dissolution of a partnership firm to record the sale of assets and payment of liabilities.  It shows the profit or loss on realisation of assets.

A court may dissolve a partnership firm in the following three cases:  (i) When a partner becomes insolvent; (ii) When a partner is declared permanently incapable of performing his duties; (iii) When the business of the firm becomes unlawful.


**Realisation Account**

| Particulars | Amount (₹) | Particulars | Amount (₹) |
|---|---|---|---|
| To Fixed Assets | 30,000 | By Cash | 28,000 |
| To Stock | 10,000 | By Stock | 8,000 |
| To Debtors | 15,000 | By Debtors | 13,000 |
| To Profit & Loss A/c (Balancing Figure) | 4,500 | By Creditors (90% of 20,000) | 18,000 |
|  |  | By Realisation Expenses | 1,500 |
|  | 60,000 |  | 60,000 |


**Partners' Capital Accounts**

| Particulars | Amal (₹) | Bimal (₹) |
|---|---|---|
| To Balance b/d | 20,000 | 15,000 |
| To Realisation Profit (4,500 x 3/5) | 2,700 |  |
| To Realisation Profit (4,500 x 2/5) |  | 1,800 |
| By Cash (Balance) | 22,700 | 16,800 |
|  | 22,700 | 16,800 |


**Cash Account**

| Particulars | Amount (₹) | Particulars | Amount (₹) |
|---|---|---|---|
| To Balance b/d | 3,000 | By Creditors | 18,000 |
| To Fixed Assets | 28,000 | By Realisation Expenses | 1,500 |
| To Stock | 8,000 | By Amal's Capital | 22,700 |
| To Debtors | 13,000 | By Bimal's Capital | 16,800 |
|  | 52,000 |  | 52,000 |`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '19',
                    text: `Pradeep and Pranab are partners in a firm. The Trial Balance of the firm as on 31st March, 2020 was as under:
Trial Balance
Capital:
Machinery 54,000 Pradeep 60,000
Goodwill 10,000 Pranab 40,000
Patent 20,000
Sundry Debtors 21,000
Cash in hand 1,000 Sundry Creditors 5,000
Closing Stock 25,000 Interest on Investment 400
Investment 10,000
Depreciation on Machinery 6,000 Sundry Receipts 200
Bills Payable 2,000
Bank Overdraft 10,000
Carriage Outwards
Outstanding Wages 500
Taxes 500
Telephone charges 3,600
Trading Account:
Commission 900 Gross Profit 71,000
Drawings:
Discount 900
Pradeep 5,000 Salaries 8,000
Pranab 4,000 Bank Charges 100
9,000
1,80,000 1,80,000

Prepare Profit and Loss Account, Profit and Loss Appropriation Account and the Balance Sheet of the firm for the year ended 31st March, 2020, after considering the following information:
(i) Write off 1,000 as Bad Debt and provide a 5% Provision on Sundry Debtors for Doubtful Debts.
(ii) Interest on Investment Accrued 600.
(iii) Interest on Partners’ capital is allowed @ 5% p.a.
(iv) Create a General Reserve by taking 5,000 out of profit.`,
                    answer: `**Profit and Loss Account for the year ended 31st March, 2020**

Gross Profit: 71,000
Add: Sundry Receipts: 200
Less:  Carriage Outwards: (Assume this is an expense, needs clarification in question)
Less:  Discount: 900
Less:  Commission: 900
Less:  Salaries: 8,000
Less:  Telephone Charges: 3,600
Less:  Bank Charges: 100
Less:  Bad Debts: 1,000
Less:  Depreciation on Machinery: 6,000
Net Profit before Interest and Appropriation: 49,700

**Profit and Loss Appropriation Account for the year ended 31st March, 2020**

Net Profit before Interest and Appropriation: 49,700
Add: Interest on Investment Accrued: 600
Less: Interest on Pradeep's Capital (60,000 * 5%): 3,000
Less: Interest on Pranab's Capital (40,000 * 5%): 2,000
Profit after Interest: 45,300
Less: General Reserve: 5,000
Profit available for distribution: 40,300
Pradeep's share (40,300/2): 20,150
Pranab's share (40,300/2): 20,150


**Balance Sheet as on 31st March, 2020**

**Liabilities:**

Sundry Creditors: 5,000
Bills Payable: 2,000
Bank Overdraft: 10,000
Outstanding Wages: 500
Taxes: 500
General Reserve: 5,000
Pradeep's Capital: 60,000 + 20,150 - 5,000 = 75,150
Pranab's Capital: 40,000 + 20,150 - 4,000 = 56,150
Provision for Doubtful Debts (21,000 * 5%): 1,050

**Assets:**

Machinery: 54,000 - 6,000 = 48,000
Goodwill: 10,000
Patent: 20,000
Sundry Debtors: 21,000 - 1,000 = 20,000
Cash in hand: 1,000
Closing Stock: 25,000
Investment: 10,000 + 600 = 10,600


Note:  The Carriage Outwards amount needs clarification from the question to be correctly classified as an expense or otherwise.  The Profit and Loss Account and Balance Sheet are presented based on the assumption that it is an expense.  The allocation of profit between partners is assumed to be equal (50/50) in the absence of a partnership agreement specifying otherwise.  This is a common assumption in basic accounting principles.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '20',
                    text: `(a) Write two differences between Authorised Capital and Issued Capital of a company.
(b) What is Minimum Subscription?
(c) What is Reserve Capital?
(d) What is Call-in-Arrear?`,
                    answer: `(a) Authorised capital is the maximum amount of share capital a company can raise as per its Memorandum of Association.  Issued capital, on the other hand, is the portion of authorised capital that the company has actually offered to the public for subscription.  Thus, issued capital is always less than or equal to authorised capital.

(b) Minimum subscription refers to the minimum amount of share capital that a company must receive from the public during its initial public offering (IPO) before it can proceed with the allotment of shares.  If this minimum amount is not subscribed, the company is legally bound to return the money received to the applicants.

(c) Reserve capital is that part of the share capital which a company decides not to issue immediately but keeps in reserve for future needs. It is a part of the authorised capital but not issued capital. This capital can be used only in times of emergency or for specific purposes as decided by the company.

(d) Call-in-arrear refers to the amount due from shareholders who have not paid the calls made by the company on their shares.  A call is a demand made by the company on its shareholders to pay the remaining amount on their shares.  If a shareholder fails to pay the call, the unpaid amount is known as call-in-arrear.`,
                    marks: '8',
                    type: 'short'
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
          <h1>Accountancy PYQ Solutions - 2022</h1>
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

export default ExamSolutions2212acount;
