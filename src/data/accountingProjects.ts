export type ProjectCategory = 'AP & P2P' | 'AR & O2C' | 'Reconciliation' | 'Reporting & Close'

export interface SampleRow {
  col1: string
  col2: string
  col3: string
  col4: string
  status: string
}

export interface AccountingProject {
  id: string
  number: string
  title: string
  category: ProjectCategory
  accent: string
  overview: string
  scenario: string
  workflow: string[]
  sampleHeaders: [string, string, string, string, string]
  sampleRows: SampleRow[]
  interactiveNote: string
  interactiveMetrics: { label: string; value: string; highlight?: boolean }[]
  checklistItems?: string[]
  outcomes: string[]
}

export const ACCOUNTING_PROJECTS: AccountingProject[] = [
  {
    id: 'ap-workflow',
    number: '01',
    title: 'Complete Accounts Payable Workflow',
    category: 'AP & P2P',
    accent: '#00e5ff',
    overview:
      'End-to-end Accounts Payable (AP) simulation covering vendor invoice receipt, duplicate checks, 2-way/3-way PO matching, approval routing, and scheduled ACH/check payment.',
    scenario:
      'NorthStar Supply Co. (fictional US distributor) receives 5 vendor bills in a weekly cycle, including one duplicate invoice and one price variance against a purchase order.',
    workflow: [
      'Receive vendor invoice and log into AP register with invoice number, PO reference, and due date.',
      'Run duplicate invoice check across vendor ID, invoice number, and amount.',
      'Perform 3-way match comparing Purchase Order (PO), Goods Receipt Note (GRN), and Vendor Invoice.',
      'Flag variances for buyer/manager approval and route compliant bills for payment batching.',
      'Post vendor payment in AP sub-ledger and update AP Aging schedule.',
    ],
    sampleHeaders: ['Invoice #', 'Vendor (Fictional)', 'PO / Match', 'Amount (USD)', 'Status'],
    sampleRows: [
      { col1: 'INV-4012', col2: 'Apex Logistics LLC', col3: 'PO-881 (3-Way)', col4: '$2,450.00', status: 'Approved for ACH' },
      { col1: 'INV-4013', col2: 'Midwest Packaging Inc.', col3: 'PO-884 (3-Way)', col4: '$1,180.00', status: 'Paid' },
      { col1: 'INV-4012', col2: 'Apex Logistics LLC', col3: 'Duplicate Check', col4: '$2,450.00', status: 'Blocked (Duplicate)' },
      { col1: 'INV-4019', col2: 'Summit Office Tech', col3: 'PO-890 (Variance)', col4: '$960.00', status: 'On Hold (+$60)' },
    ],
    interactiveNote: 'Weekly AP Batch Control Summary (Fictional Sample Data)',
    interactiveMetrics: [
      { label: 'Total Submitted', value: '$7,040.00' },
      { label: 'Duplicates Blocked', value: '$2,450.00', highlight: true },
      { label: 'Variance Held', value: '$960.00' },
      { label: 'Net Cleared to Pay', value: '$3,630.00', highlight: true },
    ],
    outcomes: [
      'Prevented duplicate vendor disbursement through systematic invoice key matching.',
      'Applied 2-way and 3-way matching controls before payment release.',
      'Structured clean AP sub-ledger documentation ready for month-end review.',
    ],
  },
  {
    id: 'ar-management',
    number: '02',
    title: 'Accounts Receivable Management',
    category: 'AR & O2C',
    accent: '#8b5cf6',
    overview:
      'Practice demonstration of US Accounts Receivable (AR) lifecycle: customer invoicing, payment posting, cash application, credit memo handling, and AR aging follow-up.',
    scenario:
      'BrightPath Services (fictional B2B agency) bills monthly retainer and project clients on Net 30 terms and tracks overdue balances across 0–30, 31–60, and 61–90 day buckets.',
    workflow: [
      'Generate customer invoices from approved sales orders / service logs on Net 30 terms.',
      'Record incoming ACH/wire receipts and apply cash accurately to open invoice numbers.',
      'Issue credit notes for approved billing adjustments or service discounts.',
      'Generate weekly AR Aging report and prioritize follow-ups for 31+ day overdue accounts.',
      'Maintain customer communication logs and escalate unresolved disputes.',
    ],
    sampleHeaders: ['Invoice #', 'Customer (Fictional)', 'Aging Bucket', 'Balance (USD)', 'Status'],
    sampleRows: [
      { col1: 'AR-1051', col2: 'Crestview Retail Group', col3: '0–30 Days', col4: '$4,200.00', status: 'Cash Applied' },
      { col1: 'AR-1039', col2: 'Harbor Health Partners', col3: '31–60 Days', col4: '$3,150.00', status: 'Follow-up Sent' },
      { col1: 'AR-1022', col2: 'Oakridge Builders', col3: '61–90 Days', col4: '$1,800.00', status: 'Collections Notice' },
      { col1: 'CM-014', col2: 'Crestview Retail Group', col3: 'Credit Note', col4: '-$200.00', status: 'Applied to AR-1051' },
    ],
    interactiveNote: 'AR Aging & Cash Application Snapshot (Fictional Sample Data)',
    interactiveMetrics: [
      { label: 'Total Billed', value: '$9,150.00' },
      { label: 'Cash + Credit Applied', value: '$4,200.00', highlight: true },
      { label: 'Overdue (31+ Days)', value: '$4,950.00' },
      { label: 'Collection Priority', value: '2 Accounts', highlight: true },
    ],
    outcomes: [
      'Practiced accurate cash application against multi-invoice customer remittances.',
      'Built structured AR aging buckets to improve visibility of overdue receivables.',
      'Demonstrated proper credit note documentation without distorting revenue.',
    ],
  },
  {
    id: 'bank-reconciliation',
    number: '03',
    title: 'Bank Reconciliation',
    category: 'Reconciliation',
    accent: '#10b981',
    overview:
      'Step-by-step bank reconciliation aligning the ending bank statement balance with the general ledger cash book by identifying deposits in transit, outstanding checks, and bank fees.',
    scenario:
      'At month-end, Horizon Merchandising (fictional US business) has a bank statement balance of $28,450.00 and a cash book balance of $27,910.00 requiring full reconciliation.',
    workflow: [
      'Compare bank statement line items against the Cash / Bank General Ledger register.',
      'Identify deposits in transit recorded in books but not yet cleared by the bank.',
      'List outstanding vendor checks issued in books but not yet presented for payment.',
      'Record unposted bank service charges and interest earned via adjusting journal entries.',
      'Verify Adjusted Bank Balance equals Adjusted Book Balance ($0.00 variance).',
    ],
    sampleHeaders: ['Item Type', 'Reference', 'Book / Bank', 'Amount (USD)', 'Reconciling Action'],
    sampleRows: [
      { col1: 'Ending Bank Balance', col2: 'Stmt 30-Nov', col3: 'Bank Side', col4: '$28,450.00', status: 'Starting Bank' },
      { col1: 'Deposit in Transit', col2: 'DEP-904', col3: 'Bank Side (+)', col4: '$2,100.00', status: 'Add to Bank' },
      { col1: 'Outstanding Check', col2: 'CHK-512', col3: 'Bank Side (-)', col4: '-$2,680.00', status: 'Deduct from Bank' },
      { col1: 'Monthly Bank Fee', col2: 'FEE-NOV', col3: 'Book Side (-)', col4: '-$40.00', status: 'Post Journal Entry' },
    ],
    interactiveNote: 'Bank vs. Book Reconciliation Proof (Fictional Sample Data)',
    interactiveMetrics: [
      { label: 'Adjusted Bank Balance', value: '$27,870.00', highlight: true },
      { label: 'Adjusted Book Balance', value: '$27,870.00', highlight: true },
      { label: 'Unreconciled Variance', value: '$0.00' },
      { label: 'Adjusting JEs Needed', value: '1 Entry ($40)' },
    ],
    outcomes: [
      'Reconciled timing differences (deposits in transit & outstanding checks) cleanly.',
      'Prepared adjusting journal entry for bank service charges.',
      'Achieved zero-variance tie-out between bank statement and general ledger.',
    ],
  },
  {
    id: 'vendor-reconciliation',
    number: '04',
    title: 'Vendor Reconciliation',
    category: 'Reconciliation',
    accent: '#00e5ff',
    overview:
      'Vendor statement reconciliation matching supplier monthly statements against the Accounts Payable sub-ledger to catch unrecorded invoices, unapplied credits, or payment timing gaps.',
    scenario:
      'Pacific Freight Services (fictional vendor) sends a month-end statement showing $11,240.00 due, whereas the AP sub-ledger shows $9,890.00.',
    workflow: [
      'Obtain monthly vendor statement and export vendor AP sub-ledger activity.',
      'Match opening balances, billed invoices, and cleared payments line by line.',
      'Identify missing vendor invoice ($1,500.00) not yet entered into AP.',
      'Identify unapplied vendor credit memo (-$150.00) omitted from vendor statement.',
      'Send reconciliation summary to vendor and accrue missing valid invoice.',
    ],
    sampleHeaders: ['Document #', 'Description', 'Vendor Stmt', 'AP Ledger', 'Variance'],
    sampleRows: [
      { col1: 'INV-7701', col2: 'Freight Charge Oct', col3: '$5,400.00', col4: '$5,400.00', status: 'Matched ($0)' },
      { col1: 'INV-7745', col2: 'Freight Charge Nov', col3: '$4,340.00', col4: '$4,490.00', status: 'Credit -$150 Missing' },
      { col1: 'INV-7789', col2: 'Express Delivery', col3: '$1,500.00', col4: '$0.00', status: 'Unrecorded Invoice' },
      { col1: 'NET DIFF', col2: 'Total Reconciliation', col3: '$11,240.00', col4: '$9,890.00', status: 'Explained ($1,350)' },
    ],
    interactiveNote: 'Vendor Statement Tie-Out Summary (Fictional Sample Data)',
    interactiveMetrics: [
      { label: 'Vendor Statement Total', value: '$11,240.00' },
      { label: 'AP Sub-Ledger Total', value: '$9,890.00' },
      { label: 'Explained Variance', value: '$1,350.00', highlight: true },
      { label: 'Unexplained Gap', value: '$0.00', highlight: true },
    ],
    outcomes: [
      'Identified unrecorded vendor liabilities prior to month-end close.',
      'Tracked unapplied vendor credit memos to prevent overpayment.',
      'Produced a clear vendor tie-out schedule for AP audit trail.',
    ],
  },
  {
    id: 'customer-reconciliation',
    number: '05',
    title: 'Customer Account Reconciliation',
    category: 'Reconciliation',
    accent: '#8b5cf6',
    overview:
      'Customer ledger reconciliation resolving short-payments, unapplied cash receipts, and disputed invoice line items between customer remittance advice and AR records.',
    scenario:
      'A key B2B customer (fictional: Lakeside Distributors) remits $6,750.00 against $7,000.00 in open invoices without specifying a $250.00 deduction.',
    workflow: [
      'Review customer remittance advice against open AR invoices.',
      'Apply $6,750.00 payment to matched invoices and isolate the $250.00 short-payment.',
      'Contact customer AP team to confirm whether the deduction is a damaged-goods claim or pricing dispute.',
      'Issue approved credit note or re-bill invalid deduction to clear the customer account.',
      'Deliver updated customer statement of account showing reconciled ending balance.',
    ],
    sampleHeaders: ['Reference', 'Transaction', 'Billed (USD)', 'Paid (USD)', 'Resolution'],
    sampleRows: [
      { col1: 'INV-3011', col2: 'Monthly Product Supply', col3: '$4,000.00', col4: '$4,000.00', status: 'Fully Paid' },
      { col1: 'INV-3024', col2: 'Add-on Shipment', col3: '$3,000.00', col4: '$2,750.00', status: 'Short-Paid ($250)' },
      { col1: 'CM-088', col2: 'Approved Freight Credit', col3: '-$250.00', col4: '$0.00', status: 'Clears Balance' },
      { col1: 'ENDING', col2: 'Reconciled Customer Bal', col3: '$6,750.00', col4: '$6,750.00', status: 'Zero Balance' },
    ],
    interactiveNote: 'Customer Remittance & Short-Pay Resolution (Fictional Sample Data)',
    interactiveMetrics: [
      { label: 'Original Open AR', value: '$7,000.00' },
      { label: 'Cash Received', value: '$6,750.00' },
      { label: 'Short-Pay Investigated', value: '$250.00', highlight: true },
      { label: 'Final Open Balance', value: '$0.00', highlight: true },
    ],
    outcomes: [
      'Resolved unapplied cash and short-payment discrepancies cleanly.',
      'Maintained accurate customer statements of account.',
      'Strengthened O2C dispute documentation workflow.',
    ],
  },
  {
    id: 'payroll-demo',
    number: '06',
    title: 'Payroll Processing Demonstration',
    category: 'Reporting & Close',
    accent: '#f59e0b',
    overview:
      'Practice demonstration of US payroll register calculation, employee gross-to-net pay, federal/FICA withholdings, employer payroll taxes, and payroll journal entry recording.',
    scenario:
      'Bi-weekly payroll run for 4 fictional US employees (salaried & hourly) calculating gross wages, Social Security (6.2%), Medicare (1.45%), federal income tax withholding, and net pay.',
    workflow: [
      'Verify approved timesheets for hourly staff and base salary rates for salaried staff.',
      'Calculate gross pay, federal withholding, Social Security (6.2%), and Medicare (1.45%).',
      'Compute net pay per employee and total employer FICA matching obligation.',
      'Prepare balanced Payroll Journal Entry (Debit Wage Expense & Payroll Tax Expense; Credit Cash & Tax Liabilities).',
      'Reconcile payroll register totals to bank disbursement.',
    ],
    sampleHeaders: ['Employee (Fictional)', 'Gross Pay', 'FICA + Fed Tax', 'Net Pay', 'Employer FICA'],
    sampleRows: [
      { col1: 'E-01 (Salaried)', col2: '$3,000.00', col3: '$629.50', col4: '$2,370.50', status: '$229.50' },
      { col1: 'E-02 (Hourly 80h)', col2: '$2,400.00', col3: '$463.60', col4: '$1,936.40', status: '$183.60' },
      { col1: 'E-03 (Salaried)', col2: '$3,500.00', col3: '$767.75', col4: '$2,732.25', status: '$267.75' },
      { col1: 'TOTAL RUN', col2: '$8,900.00', col3: '$1,860.85', col4: '$7,039.15', status: '$680.85' },
    ],
    interactiveNote: 'US Bi-Weekly Payroll Journal Summary (Fictional Sample Data)',
    interactiveMetrics: [
      { label: 'Total Gross Wages', value: '$8,900.00' },
      { label: 'Employee Withholdings', value: '$1,860.85' },
      { label: 'Net Cash Disbursed', value: '$7,039.15', highlight: true },
      { label: 'Employer FICA Match', value: '$680.85', highlight: true },
    ],
    outcomes: [
      'Understood US FICA (Social Security & Medicare) employee/employer split.',
      'Translated payroll registers into balanced General Ledger journal entries.',
      'Verified gross-to-net accuracy before payroll funding.',
    ],
  },
  {
    id: 'month-end-close',
    number: '07',
    title: 'Month-End Closing Checklist',
    category: 'Reporting & Close',
    accent: '#3b82f6',
    overview:
      'Interactive month-end close tracker organizing AP/AR cutoffs, bank reconciliations, accrual & prepayment journal entries, trial balance review, and financial statement sign-off.',
    scenario:
      '5-day month-end close schedule for a fictional US service company ensuring all sub-ledgers tie out to the General Ledger before issuing monthly financials.',
    workflow: [
      'Day 1: Complete AP invoice cutoff and AR customer billing for the closing period.',
      'Day 2: Reconcile all bank and credit card accounts to ending statements.',
      'Day 3: Post recurring accruals, prepaid expense amortization, and depreciation entries.',
      'Day 4: Reconcile AP/AR aging summaries to General Ledger control accounts.',
      'Day 5: Review Trial Balance, generate P&L and Balance Sheet, and lock period.',
    ],
    sampleHeaders: ['Close Day', 'Task', 'Owner Role', 'Dependency', 'Status'],
    sampleRows: [
      { col1: 'Day 1', col2: 'AP & AR Sub-Ledger Cutoff', col3: 'AP/AR Associate', col4: 'All Invoices Posted', status: 'Completed' },
      { col1: 'Day 2', col2: 'Bank & Card Reconciliation', col3: 'Staff Accountant', col4: 'Bank Statements', status: 'Completed' },
      { col1: 'Day 3', col2: 'Accruals & Prepayments JEs', col3: 'Staff Accountant', col4: 'AP Cutoff', status: 'In Review' },
      { col1: 'Day 5', col2: 'Trial Balance & P&L Sign-off', col3: 'Controller', col4: 'All Reconciliations', status: 'Pending' },
    ],
    interactiveNote: 'Interactive Month-End Close Checklist (Click items below to test)',
    interactiveMetrics: [
      { label: 'Close Window', value: '5 Business Days' },
      { label: 'Control Accounts', value: 'Bank, AP, AR' },
      { label: 'Key JEs', value: 'Accruals & Prepaids' },
      { label: 'Final Output', value: 'TB, P&L, BS', highlight: true },
    ],
    checklistItems: [
      'Verify all vendor bills & customer invoices are posted for the period',
      'Reconcile checking & credit card accounts to month-end statements',
      'Tie AP Aging & AR Aging totals to General Ledger control accounts',
      'Post monthly accrual & prepaid expense amortization journal entries',
      'Review Trial Balance for unusual balances & generate P&L / Balance Sheet',
    ],
    outcomes: [
      'Structured a repeatable 5-day month-end closing sequence.',
      'Linked sub-ledger reconciliations directly to General Ledger accuracy.',
      'Reduced close bottlenecks through clear dependency tracking.',
    ],
  },
  {
    id: 'mis-dashboard',
    number: '08',
    title: 'Financial Reporting and MIS Dashboard',
    category: 'Reporting & Close',
    accent: '#10b981',
    overview:
      'Management Information System (MIS) financial summary presenting Profit & Loss (P&L), Balance Sheet highlights, AP/AR aging KPIs, and working capital visibility.',
    scenario:
      'Quarterly MIS pack prepared for management of a fictional US SaaS & Services company comparing Q3 vs. Q4 revenue, gross margin, operating expenses, and net income.',
    workflow: [
      'Extract Trial Balance data and map accounts into Income Statement and Balance Sheet groupings.',
      'Calculate Gross Profit, Operating Margin, and Net Income variance vs. prior period.',
      'Summarize AP & AR aging health to monitor short-term cash flow.',
      'Highlight key expense drivers and present executive-ready MIS tables.',
    ],
    sampleHeaders: ['Line Item (Fictional)', 'Q3 (USD)', 'Q4 (USD)', 'Variance', 'Trend'],
    sampleRows: [
      { col1: 'Service Revenue', col2: '$142,000', col3: '$158,500', col4: '+$16,500', status: '+11.6%' },
      { col1: 'Cost of Services', col2: '$48,000', col3: '$51,200', col4: '+$3,200', status: '+6.7%' },
      { col1: 'Operating Expenses', col2: '$61,500', col3: '$64,000', col4: '+$2,500', status: '+4.1%' },
      { col1: 'Net Operating Income', col2: '$32,500', col3: '$43,300', col4: '+$10,800', status: '+33.2%' },
    ],
    interactiveNote: 'Quarterly P&L & Working Capital Summary (Fictional Sample Data)',
    interactiveMetrics: [
      { label: 'Q4 Revenue', value: '$158,500', highlight: true },
      { label: 'Gross Margin', value: '67.7%' },
      { label: 'Net Operating Income', value: '$43,300', highlight: true },
      { label: 'Net Margin', value: '27.3%' },
    ],
    outcomes: [
      'Translated raw Trial Balance figures into decision-ready P&L summaries.',
      'Calculated period-over-period variances and margin percentages.',
      'Connected AP/AR aging metrics to working capital reporting.',
    ],
  },
  {
    id: 'qbo-practice',
    number: '09',
    title: 'QuickBooks Online Practice Company',
    category: 'AP & P2P',
    accent: '#22c55e',
    overview:
      'Hands-on QuickBooks Online (QBO) practice company setup covering Chart of Accounts configuration, vendor bills, customer invoices, bank feed categorization, and reconciliation.',
    scenario:
      'Configured a fictional US consulting firm ("Summit Ridge Advisory LLC") in QuickBooks Online practice mode to simulate a full monthly bookkeeping cycle.',
    workflow: [
      'Set up Chart of Accounts (Assets, Liabilities, Equity, Income, COGS, Expenses).',
      'Create vendor and customer profiles with payment terms (Net 15 / Net 30).',
      'Record sample vendor bills, bill payments, customer invoices, and received payments.',
      'Categorize simulated bank feed transactions and match against open bills/invoices.',
      'Run Bank Reconciliation, Profit & Loss, Balance Sheet, and Trial Balance reports.',
    ],
    sampleHeaders: ['QBO Module', 'Practice Activity', 'Account Impact', 'Sample Entry', 'Status'],
    sampleRows: [
      { col1: 'Chart of Accounts', col2: 'US GAAP Structure', col3: 'All Account Types', col4: '32 Accounts Configured', status: 'Completed' },
      { col1: 'Vendors & Bills', col2: 'Enter & Pay Bill', col3: 'AP / Expense / Bank', col4: '$1,450 Software Bill', status: 'Reconciled' },
      { col1: 'Customers & AR', col2: 'Invoice & Receive Pay', col3: 'AR / Revenue / Bank', col4: '$3,800 Retainer Fee', status: 'Deposited' },
      { col1: 'Reports', col2: 'P&L, BS & Trial Bal', col3: 'Financial Statements', col4: 'Period Balanced', status: 'Verified' },
    ],
    interactiveNote: 'QBO Practice Company Cycle Summary (Fictional Sample Data)',
    interactiveMetrics: [
      { label: 'Chart of Accounts', value: '32 Accounts' },
      { label: 'Sample Transactions', value: '25+ Posted' },
      { label: 'Trial Balance', value: 'Balanced ($0 Diff)', highlight: true },
      { label: 'Reports Generated', value: 'P&L, BS, Aging', highlight: true },
    ],
    outcomes: [
      'Gained practical familiarity with QuickBooks Online navigation and workflows.',
      'Connected daily AP/AR entries directly to P&L and Balance Sheet outputs.',
      'Practiced bank feed matching and period-end reconciliation.',
    ],
  },
]
