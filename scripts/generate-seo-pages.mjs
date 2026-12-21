import fs from 'fs';
import path from 'path';
import { cashGuides } from './cash-guides.mjs';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const adClient = process.env.VITE_GOOGLE_ADSENSE_CLIENT || '';
const adSlots = {
  top: process.env.VITE_ADSENSE_SLOT_LANDING_TOP || '',
  mid: process.env.VITE_ADSENSE_SLOT_LANDING_MID || '',
  bottom: process.env.VITE_ADSENSE_SLOT_LANDING_BOTTOM || '',
  sidebar: process.env.VITE_ADSENSE_SLOT_LANDING_SIDEBAR || '',
};

const siteName = 'BondSBA';
const siteOrigin = 'https://bondsba.com';
const supportEmail = 'contactbondsba@gmail.com';

const commonLinks = [
 { href: '/contractor-cash-flow-forecast', label: 'Contractor cash flow guide' },
 { href: '/13-week-cash-flow-template', label: 'Free 13-week input template' },
  { href: '/contractor-submission-readiness', label: 'Contractor Submission Readiness' },
  { href: '/sba-loan-requirements', label: 'SBA Loan Requirements' },
  { href: '/sba-loan-documents', label: 'SBA Loan Documents' },
  { href: '/sba-7a-calculator-guide', label: 'SBA 7(a) Calculator Guide' },
  { href: '/submission-ops-queue-guide', label: 'Submission Ops Queue Guide' },
  { href: '/surety-underwriting', label: 'Surety Underwriting' },
  { href: '/sba-504-loans', label: 'SBA 504 Loans' },
  { href: '/contractor-bonding', label: 'Contractor Bonding' },
  { href: '/bond-capacity-calculator', label: 'Bond Capacity Calculator' },
  { href: '/wip-schedule-errors', label: 'WIP Schedule Errors' },
  { href: '/surety-submission-checklist', label: 'Surety Submission Checklist' },
  { href: '/sba-7a-construction-guide', label: 'SBA 7(a) for Construction' },
  { href: '/overbilled-vs-underbilled-guide', label: 'Overbilled vs Underbilled Guide' },
  { href: '/contractor-bond-submission-scorecard', label: 'Bond Submission Scorecard' },
  { href: '/about', label: 'About BondSBA' },
];

const pages = [...cashGuides,
  {
    "slug": "bond-capacity-calculator",
    "reviewed": "December 20, 2026",
    "title": "How Much Bonding Can My Contractor Business Get? | BondSBA",
    "description": "How sureties size a contractor's bond capacity: single and aggregate limits, working capital multiples, what changes the answer, and a hypothetical example.",
    "heading": "How much bonding can my contractor business get?",
    "eyebrow": "Bond capacity",
    "intro": "Your bonding capacity is set by the surety, not by a published formula. It usually shows up as a single limit for your largest job and an aggregate limit for all active bonded work. Advisers often cite a rule of thumb of roughly 10 to 20 times working capital, but the real number depends on your financials, your track record and the surety's own judgment.",
    "primaryCta": {
      "href": "/#workspace",
      "label": "Open the free cash forecast"
    },
    "secondaryCta": {
      "href": "/contractor-bond-submission-scorecard",
      "label": "Score your bond submission"
    },
    "sections": [
      [
        "What are single and aggregate bond limits?",
        "A single limit is the largest individual contract a surety will bond for you. An aggregate limit is the combined value of all your active bonded projects at one time. Both are set by the surety after it reviews your company. Think of the aggregate as a ceiling on how much bonded work you can have underway, and the single limit as the ceiling on any one job. When a job is awarded, the surety looks at the new contract and at the work you already have in progress. A limit is an approved program, not a promise that every bond request will be issued, because sureties keep discretion over whether to issue bonding."
      ],
      [
        "How do sureties think about working capital and net worth?",
        "Working capital is current assets minus current liabilities. It is the cushion that pays for payroll, materials and subcontractors while you wait to be paid, and advisers treat it as a central input to capacity. Net worth is total assets minus total liabilities. Sureties do not necessarily take your balance sheet at face value. One CPA firm says receivables more than 90 days old may be discounted, that sureties generally discount inventory (it cites 50%) and certain prepaid expenses, and that shareholder notes receivable and owner receivables classified as current are discounted. The adjusted figure can be lower than the one on your statement."
      ],
      [
        "What are the three Cs, and what else do sureties review?",
        "The three Cs of bonding are commonly listed as capital, capacity and character. Surety and construction attorneys writing in the NASBP Surety Bond Quarterly say that shorthand falls short of the full prequalification process. They describe underwriters generally asking for CPA-audited financial statements for the preceding three years, plus current statements, a detailed work-in-progress report, information on bank and other credit relationships, project history, equipment and personnel reports, resumes of key employees, and often personal financial statements of key individuals and owners, especially for small businesses. Specifics vary from surety to surety."
      ],
      [
        "What working capital multiples do people quote?",
        "Advisers describe aggregate capacity as a multiple of working capital. One CPA firm (UHY) says sureties calculate capacity using the lesser of 10 to 20 times working capital or 10 to 20 times net worth. Another (JMCO) says sureties typically apply a multiplier of around 10 times net working capital, so $500,000 of working capital points to a program in the $5 million range, and that there is no universal formula. These are rules of thumb, not standards. Sureties do not publish their formulas, and the two advisers give different ranges, so treat any multiple as a rough planning range and confirm it with a surety professional."
      ],
      [
        "How do backlog, profitability, bank line and experience change the answer?",
        "Backlog and work in progress show how much of your capacity is already used. JMCO describes a work-in-progress schedule as showing costs to date, estimated costs to complete and profit recognition by job, and says a current, reconciled schedule signals financial control while an outdated one limits what a surety will extend. NASBP's authors note that sureties track work in progress to spot profit fade and watch for under-billings, and that they ask about bank and credit relationships. JMCO also lists your track record of completing work as an underwriting factor. How much weight each item gets differs by surety."
      ],
      [
        "What does a hypothetical worked example look like?",
        "This example is illustrative only and does not describe any real company. Suppose a contractor reports current assets of $1,400,000 and current liabilities of $900,000, so working capital is $500,000. Suppose $50,000 of receivables are over 90 days and are excluded, giving adjusted working capital of $450,000 and adjusted net worth of $750,000 (from $800,000 reported: total assets $1,900,000 less total liabilities $1,100,000, less the same $50,000). At 10 to 20 times, working capital gives $4.5 million to $9.0 million and adjusted net worth gives $7.5 million to $15.0 million. The lesser figure, $4.5 million to $9.0 million, is a possible aggregate. If $3.0 million of work is in progress, the planning headroom is about $1.5 million to $6.0 million."
      ],
      [
        "How can I increase my bonding capacity?",
        "Most steps raise adjusted working capital or net worth, or make your numbers more reliable. UHY says collecting $100,000 of receivables outstanding over 90 days can increase bonding capacity by approximately $1 million, which matches a 10 times multiple. It also suggests evaluating how much in owner distributions is actually needed to cover owners' tax obligations, since retained profit builds the balance sheet, and notes that owner capital contributions of $100,000 would add about $1 million at the same multiple. Beyond the balance sheet, JMCO emphasizes keeping an accurate work-in-progress schedule and managing your financial position with bonding in mind throughout the year. Your surety agent or CPA can tell you which steps fit your situation."
      ],
      [
        "What can a bond capacity estimate tell me, and what can it not?",
        "An estimate can give you a directional range for planning. It can show whether a job size looks realistic, which levers matter most, and what questions to bring to your surety agent, broker or CPA. It cannot tell you what a surety will actually approve. Underwriters weigh financials, performance history, reputation and the quality of your reporting in ways a simple multiple cannot capture. BondSBA is a planning tool. It does not issue bonds, guarantee approval, or replace a surety, lender or CPA. For SBA-backed bonds, SBA guarantees certain bonds issued by sureties, but the surety still applies its own credit, capacity and character requirements."
      ]
    ],
    "faq": [
      [
        "Is there one formula that every surety uses?",
        "No. JMCO states there is no universal formula, and sureties do not publish theirs. Multiples of working capital and net worth are rules of thumb, and results vary by surety and by the quality of your financial reporting."
      ],
      [
        "What is the difference between my single limit and my aggregate limit?",
        "The single limit is the largest individual contract the surety will bond for you. The aggregate limit is the combined value of all your active bonded projects at one time."
      ],
      [
        "Do I need audited financial statements to get bonded?",
        "It depends on the surety and program size. NASBP's authors say underwriters and producers generally request CPA-audited statements for the preceding three years, while JMCO says the threshold for independent financial reporting varies by surety and program size. Ask your agent what your surety requires."
      ],
      [
        "Why would a surety count my working capital as lower than my balance sheet shows?",
        "Sureties often adjust reported figures. UHY says receivables over 90 days may be discounted, inventory and certain prepaid expenses are generally discounted, and shareholder notes receivable and owner receivables classified as current are discounted."
      ],
      [
        "Does the SBA Surety Bond Guarantee program remove the surety's review?",
        "No. SBA guarantees bid, performance and payment bonds issued by certain sureties for eligible small businesses, with contract caps of up to $9 million for non-federal contracts and up to $14 million for federal prime contracts per SBA's page. The business must still meet the surety company's credit, capacity and character requirements."
      ]
    ],
    "sources": [
      [
        "NASBP Surety Bond Quarterly: Surety Prequalification Goes Beyond Three Cs",
        "https://nasbp.org/wp-content/uploads/2024/11/Surety_Prequalification_Goes_Beyond_Three_Cs_-_SBQ_Winter_2021.pdf"
      ],
      [
        "SBA: Surety Bonds",
        "https://www.sba.gov/funding-programs/surety-bonds"
      ],
      [
        "UHY: A Contractor's Guide to Increasing Bonding Capacity",
        "https://uhy-us.com/insights/news/2026/august/a-contractor-s-guide-to-increasing-bonding-capacity"
      ],
      [
        "JMCO: Bonding Capacity for Construction Companies",
        "https://www.jmco.com/articles/construction/bonding-capacity-for-construction-companies/"
      ]
    ]
  },  {
    slug: 'wip-schedule-errors',
    reviewed: 'September 10, 2026',
    title: 'WIP Schedule Checks: Costs, Billings and Estimates | BondSBA',
    description: 'Check WIP inputs, compare job-to-date cost and billing totals, and review estimated losses. Includes a free spreadsheet template and browser workspace.',
    heading: 'Check your WIP schedule before sharing it',
    eyebrow: 'Contractor bookkeeping',
    intro: 'Start with the same jobs, reporting date and job-to-date period in your spreadsheet and supporting reports. Use the checks below to identify differences before reviewing the schedule with your accountant or bond agent.',
    primaryCta: { href: '/?view=wip#workspace', label: 'Open the WIP check' },
    secondaryCta: { href: '/templates/wip-input.tsv', label: 'Download the WIP input template' },
    sections: [
      ['Prepare five columns', 'Use job name, contract value, cost to date, estimated total cost and billed to date, in that order. Contract values should include approved changes. Estimated total cost includes costs already incurred. In the WIP check, expand Paste jobs from a spreadsheet, paste the tab-separated cells and select Check pasted jobs. Review the preview before replacing existing jobs.'],
      ['Use job-to-date totals for multi-year work', 'A year-to-date cost report can omit costs from earlier years on an active job. Select the same jobs and cutoff date when comparing the schedule with source reports. Include a report name and cutoff note so a reviewer can identify the comparison.'],
      ['Compare costs and billings with independent totals', 'Enter cost-to-date and billed-to-date control totals from the matching job-ledger reports. BondSBA shows schedule minus report, including cents. A zero difference means only that these entered totals match. It does not prove that all jobs are present, costs are allocated correctly, or financial statements are reconciled.'],
      ['Review estimates before interpreting the results', 'The simplified cost-to-cost calculation requires positive contract value and estimated total cost. If incurred costs exceed the total estimate, update the estimate before relying on the result. An estimated loss needs review with your accountant; a warning is not a journal entry or a loss-recognition determination.'],
      ['Separate billing position from cash collection', 'For a fictional job with a $400,000 contract, $180,000 cost to date and $320,000 estimated total cost, completion is 56.25% and earned revenue is $225,000. If billings are $200,000, the simplified underbilling is $25,000. That difference is not automatically collectible cash. Review billing milestones, disputes and receipt timing separately.'],
      ['Keep the review with your working records', 'Export WIP CSV for job inputs, calculated results and warnings. Save or download a JSON backup to preserve the report totals and reference. The printed Review packet also includes those controls. Keep the supporting reports separately; this workspace does not upload or independently verify them.'],
    ],
    faq: [
      ['Can I paste Excel or Google Sheets rows?', 'Yes. Copy five tab-separated columns, with an optional header, for up to 100 jobs. US dollar signs and grouped commas are supported. Enter 0 where appropriate instead of leaving amount cells blank. The input template contains columns, not spreadsheet formulas.'],
      ['Does matching both totals certify the schedule?', 'No. It checks two entered totals only. Review completeness, estimates, allocations, accounting adjustments and supporting records with your accountant.'],
      ['Does the WIP check connect to QuickBooks?', 'No. It accepts pasted job rows and manual figures. Calculations run in your browser, and a saved plan stays in that browser profile.'],
    ],
    sources: [['NASBP: WIP as a strategic tool', 'https://www.nasbp.org/post/wip-work-in-progress-is-it-a-history-lesson-or-a-strategic-tool/'], ['BondSBA calculation methods', '/#methodology']],
  },
  {
    "slug": "surety-submission-checklist",
    "reviewed": "December 20, 2026",
    "title": "What Does a Surety Need to Issue a Bond? | BondSBA",
    "description": "A plain-language checklist of what a surety typically asks a contractor for: financial statements, WIP, bank letters, indemnity, resume and credit information.",
    "heading": "What does a surety need from a contractor to issue a bond?",
    "eyebrow": "Surety submission checklist",
    "intro": "A surety usually asks for company financial statements, a current work-in-progress (WIP) schedule, a bank reference and line of credit details, personal financial statements from the owners and a signed indemnity agreement, plus a resume showing you have done similar work. For a specific bond it also wants the contract or bid details. Requirements vary by surety, program and bond size, so treat this as a working checklist and confirm the final list with your broker or surety.",
    "primaryCta": {
      "href": "/contractor-bond-submission-scorecard",
      "label": "Score your bond submission"
    },
    "secondaryCta": {
      "href": "/wip-schedule-errors",
      "label": "Check your WIP schedule"
    },
    "sections": [
      [
        "Is the checklist different for a first-time contractor and an established one?",
        "Often, mainly in how much evidence the surety has to rely on. An established contractor is usually expected to bring a fuller file: several years of year-end statements, a current WIP schedule, a list of completed jobs, and an explanation of any ownership or structural changes. A newer contractor has less history, so the surety may put more weight on the owners' personal finances and credit and on the experience of the key people. In both cases a complete, organized first submission helps, because that package is how the underwriter forms an opinion of you. What a given surety asks for is its own decision."
      ],
      [
        "Which financial statement level do I need: compiled, reviewed or audited?",
        "The levels differ in how much the CPA checks. In a compilation the CPA formats your numbers into statements without verifying them. In a review the CPA performs analytical procedures and inquiries and gives limited assurance. An audit is the highest level, with transaction testing, third-party confirmations and a formal opinion. One broker guide says smaller bond programs may accept internally prepared or CPA-compiled statements, while larger programs usually need reviewed or audited ones. A CPA firm article says many sureties treat review-quality statements as the standard minimum once bonding becomes part of the business. Public owners can set their own rules, and the surety makes the final call, so ask which level your target bond size requires."
      ],
      [
        "What should my WIP schedule include?",
        "A WIP schedule lists your open jobs, typically with contract amount, costs to date, billings to date, estimated cost to complete and percent complete. From those columns an underwriter can see whether jobs are overbilled or underbilled and whether margins are holding. It is usually expected to be current and prepared on the same basis as your year-end statements, since the two are likely to be compared. If they do not agree, expect questions and possible delay. One broker guide suggests updating it at least quarterly, and monthly if you are bidding larger work, but individual sureties set their own expectations."
      ],
      [
        "What do the bank reference and line of credit letter need to show?",
        "Sureties commonly ask for a bank reference, because the bank relationship shows how you handle cash. One broker guide describes it as covering your account history, average balances and credit line details. If you have a revolving line of credit, that guide says to include the limit, the current balance and the terms. Some carrier checklists also ask about how the line is secured, when it expires and the standing of the account, though this varies by surety. Ask your broker how the letter should be addressed and what it should cover, and allow your bank some lead time."
      ],
      [
        "Why do sureties ask for personal financial statements and indemnity?",
        "A surety is extending credit and expects to be reimbursed if it has to pay a claim. It addresses that through an indemnity agreement. Most contract bonds include a personal indemnity agreement signed by the owners, so their personal assets can stand behind the surety's exposure. For that reason sureties commonly ask for a personal financial statement from each owner holding 10 percent or more of the company. The statement lists assets, liabilities and liquidity, and the surety typically pulls credit reports on the business and on each individual signing the indemnity. Whether a spouse must also provide information depends on the surety and the circumstances, so confirm this with your broker. An indemnity agreement is a legal commitment, and many contractors have their own attorney review it."
      ],
      [
        "What do resumes, tax returns and interim statements add?",
        "The company resume tells the underwriter whether you have done this kind of work. It usually covers company history, specialties, a list of completed projects (bonded and non-bonded) and resumes for the project managers, superintendents and estimators. Some sureties also ask for business or personal tax returns, and some ask for interim statements covering the period since your last year end; both vary by surety. One broker guide advises submitting year-end financials within 90 to 120 days of fiscal year end. That is one guide's suggestion rather than a universal rule, so ask your surety what timing it expects."
      ],
      [
        "What does the surety need for the specific bond, and why do submissions stall?",
        "For a specific bond the surety generally wants the bid or contract documents and project specifications, the timeline, your cost estimate and any special conditions, such as liquidated damages. Commonly cited reasons a submission slows down include missing documents, outdated financials, a WIP schedule that does not match the statements, unexplained ownership changes, unaddressed credit issues, and starting to assemble the file only when a bid deadline is close. Many contractors prepare the core file ahead of time and keep it updated, then add the bond-specific items as soon as they have them. Your broker can tell you what a particular surety needs and by when."
      ]
    ],
    "faq": [
      [
        "Will submitting everything on this list guarantee a bond?",
        "No. A surety decides case by case based on credit, capacity and character, and a complete file only lets the underwriter evaluate you. BondSBA does not issue bonds or guarantee approval."
      ],
      [
        "Can I get a bond with only internally prepared financial statements?",
        "Sometimes, for smaller bond programs, but larger programs usually need CPA-reviewed or audited statements. Ask your broker or surety what your target size requires."
      ],
      [
        "Does the SBA Surety Bond Guarantee program change the checklist?",
        "The SBA guarantees bid, performance and payment bonds issued by participating sureties for eligible small businesses, on contracts up to $9 million (non-federal) or $14 million (federal prime), according to SBA. The surety still reviews credit, capacity and character, so expect a similar file. Check SBA's page for current limits and fees."
      ],
      [
        "How current does my WIP need to be?",
        "Use the most recent period you can, prepared consistently with your financials. One broker guide suggests at least quarterly updates, and monthly when bidding large work. Your surety sets its own expectations."
      ],
      [
        "Who should gather these documents?",
        "Usually the contractor, working with a surety broker and a CPA. The broker typically packages the file for the surety, and the CPA prepares the statements."
      ],
      [
        "Do I need a CPA who knows construction?",
        "It may help. Construction accounting for percentage-of-completion and WIP differs from general accounting, and some sureties prefer statements prepared by CPAs familiar with the industry. Ask your broker what your target surety expects."
      ]
    ],
    "sources": [
      [
        "SBA: Surety bonds",
        "https://www.sba.gov/funding-programs/surety-bonds"
      ],
      [
        "Grit Insurance: Building an underwriting file",
        "https://gritinsurance.com/bonds-surety/bond-education-center/contractor-guide-to-surety-bonding/building-an-underwriting-file/"
      ],
      [
        "JMCO: Audit, review or compilation for construction companies",
        "https://www.jmco.com/articles/construction/audit-review-or-compilation-what-your-construction-company-needs/"
      ],
      [
        "Old Republic Surety (Insurance Journal): Your underwriter says you need a CPA-prepared statement",
        "https://www.insurancejournal.com/perspectives/old-republic-surety/your-underwriter-says-you-need-a-cpa-prepared-statement-what-now-part-i.htm"
      ]
    ]
  },  {
    slug: 'sba-7a-construction-guide',
    title: 'SBA 7(a) for Construction Companies | BondSBA',
    description: 'A practical SBA 7(a) construction guide focused on documentation, cash-flow support, and underwriting readiness.',
    heading: 'SBA 7(a) for Construction Companies',
    eyebrow: 'Construction-focused SBA prep',
    intro: 'Construction requests need stronger narrative support around cash flow, project concentration, and repayment durability. This guide shows how to package that clearly.',
    primaryCta: { href: '/sba-eligibility-screener', label: 'Run Eligibility Screener' },
    secondaryCta: { href: '/sba-loan-calculator', label: 'Open SBA Calculator' },
    sections: [
      ['Where construction files get challenged', 'Volatile margins, heavy working-capital swings, and weak project-level support can reduce confidence even when top-line demand is strong.'],
      ['What strengthens construction SBA files', 'Consistent interim reporting, realistic debt-service support, clear ownership details, and a clean use-of-proceeds narrative improve review quality.'],
      ['How to align with surety context', 'If bonding and financing overlap, align narratives so capital use, backlog risk, and execution capability tell the same story.'],
      ['Best next step', 'Screen eligibility, run payment scenarios, then build document readiness before lender outreach.'],
    ],
    faq: [
      ['Can construction firms qualify for SBA 7(a)?', 'Yes, many do, but file quality and repayment narrative are decisive in review outcomes.'],
      ['What document gap appears most often?', 'Incomplete or inconsistent interim financial support relative to projected repayment.'],
      ['Should teams compare 7(a) and 504 early?', 'Yes. Program fit should be clarified before final packaging to avoid avoidable rework.'],
    ],
  },
  {
    slug: 'overbilled-vs-underbilled-guide',
    title: 'Overbilling vs Underbilling: WIP Examples & Formula | BondSBA',
    description: 'See overbilling and underbilling formulas with a $500,000 job example. Understand billings in excess, earned revenue and cash collection; check your WIP free.',
    heading: 'Overbilling vs underbilling: definitions and worked examples',
    eyebrow: 'Contractor WIP risk interpretation',
    intro: 'Overbilling means you have billed more than the revenue earned so far; underbilling means you have earned more than you have billed. Work through the same job with two billing amounts, then check your own figures in the free WIP worksheet.',
    primaryCta: { href: '/?view=wip#workspace', label: 'Check my overbilling or underbilling' },
    secondaryCta: { href: '/contractor-cash-flow-forecast', label: 'Connect WIP to cash planning' },
    sources: [['NASBP: WIP as a strategic tool','https://www.nasbp.org/post/wip-work-in-progress-is-it-a-history-lesson-or-a-strategic-tool/'],['BondSBA calculation methodology','/#methodology']],
    reviewed: 'September 19, 2026',
    sections: [
      ['Overbilling means billings exceed earned revenue', 'In a cost-to-cost WIP calculation, estimated percentage complete equals costs incurred divided by estimated total costs. Earned revenue equals that percentage times the contract value. Overbilling, often described as billings in excess, is the amount billed above earned revenue. It does not mean the invoice was collected or that the customer was charged incorrectly.'],
      ['Worked overbilling example', 'For a $500,000 contract with $400,000 estimated total costs and $200,000 costs incurred, the job is 50% complete on a cost-to-cost basis. Estimated earned revenue is $250,000. If billings to date are $300,000, overbilling is $50,000. Cash collection remains a separate question. These are fictional figures; accounting treatment depends on the contract and applicable standards.'],
      ['Worked underbilling example', 'Keep the same contract, costs and $250,000 earned revenue, but change billings to $225,000. Underbilling is $25,000: earned revenue exceeds billings. Investigate the billing schedule, pending approvals, estimates and documentation. This balance is not automatically an overdue receivable.'],
      ['Check the estimate before trusting the difference', 'A stale estimated cost to complete can distort both earned revenue and the apparent billing position. Reconcile costs and billings to the job ledger, review unapproved change orders separately, and ask your accountant to review the recognition method. Do not use a single billing balance as proof of profitability or bond capacity.'],
      ['Overbilling formula: billed minus earned', 'Billing position = billings to date minus earned revenue. In the examples above, $300,000 minus $250,000 equals $50,000 overbilled; $225,000 minus $250,000 equals negative $25,000, or $25,000 underbilled. A zero difference means billing matches estimated earned revenue, not that the job has broken even.'],
      ['What overbillings may indicate', 'Overbillings can support cash flow, but unusual concentration or trend shifts can signal execution risk that requires explanation.'],
      ['What underbillings may indicate', 'Underbillings can reflect timing, but persistent growth without clear support can pressure liquidity and raise concern.'],
      ['How reviewers interpret the pattern', 'Trend direction, job mix, and consistency with earnings narrative matter more than one isolated number.'],
      ['Prepare five figures for the WIP check', 'Gather the job name, contract value, estimated total cost, cost incurred to date and amount billed to date, all as of the same review date. Open the WIP check above and enter those figures. Review the result alongside unpaid invoices and expected collection dates in your cash plan; billed revenue is not a bank balance.'],
    ],
    faq: [
      ['Are overbillings always good?', 'Not always. They can help cash flow, but context and sustainability still matter.'],
      ['Are underbillings always bad?', 'Not always, but persistent or accelerating underbillings usually require clear explanation.'],
      ['Is underbilling the same as accounts receivable?', 'No. Underbilling compares earned revenue with billings. Accounts receivable represents amounts billed but not yet collected. A job can be overbilled and still have unpaid invoices, so review the WIP schedule and receivables together.'],
    ],
  },
  {
    slug: 'contractor-bond-submission-scorecard',
    title: 'Contractor Bond Submission Scorecard | BondSBA',
    description: 'Score contractor bond submission quality before market outreach and reduce avoidable follow-up cycles.',
    heading: 'Contractor Bond Submission Scorecard',
    eyebrow: 'Pre-submission QA workflow',
    intro: 'Use this scorecard framework to pressure-test packet quality before surety outreach, so teams can correct obvious weaknesses early.',
    primaryCta: { href: '/surety-dashboard', label: 'Open Submission Workflow' },
    secondaryCta: { href: '/submission-ops-queue', label: 'Open Ops Queue' },
    sections: [
      ['How scoring should work', 'Score completeness, financial clarity, WIP support, narrative strength, and owner accountability so risk is visible before market contact.'],
      ['Why scorecards improve throughput', 'Teams align faster when packet quality has an explicit standard rather than subjective “looks ready” judgment.'],
      ['How to run weekly', 'Review active files, score each packet, clear top blockers, and re-score before handoff to maintain execution rhythm.'],
      ['Best next step', 'Adopt scorecard cadence inside your queue so readiness quality improves week over week.'],
    ],
    faq: [
      ['Who should own the scorecard?', 'Usually the broker or producer with support from analyst and CPA contributors.'],
      ['How detailed should scoring be?', 'Detailed enough to expose blockers, but simple enough for weekly operational use.'],
      ['Can executives use this?', 'Yes. It provides a clear portfolio-quality lens without reading every packet in detail.'],
    ],
  },
  {
    slug: 'contractor-submission-readiness',
    title: 'Contractor Submission Readiness | BondSBA',
    description: 'Turn incomplete contractor files into cleaner SBA and surety submissions with a workflow built around missing items, WIP follow-up, and underwriter-ready handoff.',
    heading: 'Contractor Submission Readiness',
    eyebrow: 'Cleaner files before underwriting',
    intro: 'BondSBA is built for broker shops, construction-focused CPAs, and surety teams that need to tighten contractor files before a lender or underwriter spends time on them.',
    primaryCta: { href: '/surety-dashboard', label: 'Open Triage Workspace' },
    secondaryCta: { href: '/sba-eligibility-screener', label: 'Run Eligibility Screener' },
    sections: [
      ['What slows contractor submissions down', 'Missing financial statements, weak WIP support, unclear ownership details, and raw files that still need cleanup create immediate friction.'],
      ['What BondSBA does differently', 'BondSBA helps teams surface missing items, normalize the numbers, and package cleaner follow-up before underwriting review begins.'],
      ['Where SBA and surety connect', 'Many contractor files touch both financing and bonding, so the workflow is designed to support both the capital lane and the surety lane.'],
      ['Best next step', 'Queue the file, review the readiness output, and share a cleaner memo or checklist packet instead of forwarding the raw upload.'],
    ],
    faq: [
      ['What is contractor submission readiness?', 'It means the financials, WIP, and supporting file are organized enough for a real underwriting review instead of another round of cleanup questions.'],
      ['Who should use this workflow?', 'Brokers, CPAs, surety producers, and contractor-focused teams working through incomplete or messy submission files.'],
      ['What does the workflow produce?', 'It produces a readiness view, follow-up questions, missing items, and sharable output that can travel with the file.'],
    ],
  },
  {
    slug: 'sba-loan-requirements',
    title: 'SBA Loan Requirements Guide | BondSBA',
    description: 'Understand SBA loan requirements, eligibility, credit expectations, equity, and borrower readiness before you submit a deal.',
    heading: 'SBA Loan Requirements Guide',
    eyebrow: 'Eligibility & submission prep',
    intro: 'Use this page to understand what lenders and referral partners usually need to see before an SBA request is ready for real underwriting attention.',
    primaryCta: { href: '/sba-eligibility-screener', label: 'Open Eligibility Screener' },
    secondaryCta: { href: '/sba-document-checklist', label: 'Review Document Checklist' },
    sections: [
      ['What lenders look at first', 'Most SBA reviews begin with time in business, repayment capacity, ownership structure, credit profile, and whether the intended use of proceeds fits the program.'],
      ['What affects approval', 'Debt-service coverage, management depth, liquidity, collateral support, tax compliance, and any recent operational volatility can materially change how a deal is viewed.'],
      ['Common mistakes', 'Thin borrower narratives, incomplete ownership details, stale financial statements, and unclear use-of-proceeds support slow the file down and reduce confidence quickly.'],
      ['Best next step', 'Run the screener first, then gather the checklist items that explain repayment ability, borrower stability, and the structure of the request.'],
    ],
    faq: [
      ['What are the basic SBA loan requirements?', 'Most SBA requests are evaluated on borrower credit, business history, repayment ability, ownership profile, and whether the request fits current SBA program rules.'],
      ['Do SBA loans always require a down payment?', 'Not always in the same form, but equity injection, borrower support, or transaction structure often matters and should be documented clearly.'],
      ['What makes an SBA file easier to review?', 'Clear financials, complete ownership information, a realistic use of proceeds, and a short credit narrative usually improve review quality.'],
    ],
  },
  {
    slug: 'sba-loan-documents',
    title: 'SBA Loan Documents Checklist | BondSBA',
    description: 'See the SBA loan documents lenders and partners commonly need, from tax returns and interim financials to debt schedules and entity records.',
    heading: 'SBA Loan Documents Checklist',
    eyebrow: 'Submission readiness',
    intro: 'This landing page organizes the common borrower and business documents that help an SBA request move from casual inquiry to a clean, reviewable submission.',
    primaryCta: { href: '/sba-document-checklist', label: 'Open Document Checklist' },
    secondaryCta: { href: '/sba-eligibility-screener', label: 'Check Basic Eligibility' },
    sections: [
      ['Core borrower documents', 'Expect requests for tax returns, personal financial statements, debt schedules, ownership details, and explanations for any notable credit or liquidity issues.'],
      ['Core business documents', 'Lenders often need business tax returns, interim financials, formation documents, business debt schedules, and details supporting the requested loan structure.'],
      ['Use-of-proceeds support', 'Purchase contracts, payoff statements, equipment quotes, project budgets, or refinance backup help underwriters understand what the financing is actually doing.'],
      ['How to avoid delays', 'Send complete packages with matching dates, legible statements, and consistent borrower narratives so the file does not stall over preventable clean-up questions.'],
    ],
    faq: [
      ['What documents are usually required for an SBA loan?', 'Typical requests include tax returns, interim financials, ownership records, debt schedules, bank statements, and transaction-specific backup.'],
      ['Do all SBA lenders ask for the same documents?', 'The core package is similar, but each lender may ask for additional items based on credit profile, industry, or transaction complexity.'],
      ['Why do debt schedules matter so much?', 'Debt schedules help show repayment obligations, maturity risk, leverage, and how the new request fits into total borrower debt service.'],
    ],
  },
  {
    slug: 'sba-7a-calculator-guide',
    title: 'SBA 7(a) Calculator Guide | BondSBA',
    description: 'Estimate SBA 7(a) payments, amortization, and fee impact with a calculator workflow designed for brokers, CPAs, and financing partners.',
    heading: 'SBA 7(a) Calculator Guide',
    eyebrow: 'Payment planning',
    intro: 'This page helps you frame what an SBA 7(a) calculator should estimate, what changes monthly payment most, and when to move from rough math to a structured submission.',
    primaryCta: { href: '/sba-loan-calculator', label: 'Open SBA Calculator' },
    secondaryCta: { href: '/sba-program-comparison', label: 'Compare SBA Programs' },
    sections: [
      ['What a good calculator should estimate', 'A useful SBA 7(a) calculator should estimate monthly payment, amortization, debt-service burden, and how fees and term assumptions change the result.'],
      ['What changes payment most', 'Loan amount, amortization term, interest rate, guaranty fee assumptions, and repayment structure all shift affordability quickly.'],
      ['What a calculator does not replace', 'A calculator is not underwriting. Final eligibility, structure, pricing, and lender appetite still depend on full credit review and current SBA guidance.'],
      ['How to use the output well', 'Use calculator results to frame borrower expectations, then validate the request with eligibility, documentation, and a realistic repayment story.'],
    ],
    faq: [
      ['How accurate is an SBA 7(a) calculator?', 'It is directionally useful for planning, but final payment and structure depend on lender terms, fees, and current market pricing.'],
      ['Can a calculator help with DSCR planning?', 'Yes. A payment estimate helps you understand whether projected cash flow is likely to support the requested debt service.'],
      ['Why compare rate and term scenarios?', 'Small changes in amortization or pricing can materially affect monthly payment and borrower affordability.'],
    ],
  },
  {
    slug: 'submission-ops-queue-guide',
    title: 'Submission Ops Queue | BondSBA',
    description: 'Operate a repeat-ready submission queue for brokers, CPAs, and surety producers with practical prioritization and handoff structure.',
    heading: 'Submission Ops Queue',
    eyebrow: 'Repeat-ready operations workflow',
    intro: 'Run the same operational rhythm teams already use in spreadsheets, but with cleaner triage logic, owner accountability, and submission-readiness sequencing.',
    primaryCta: { href: '/submission-ops-queue', label: 'Open Submission Ops Queue' },
    secondaryCta: { href: '/sba-document-checklist', label: 'Open Document Checklist' },
    sections: [
      ['Why teams revisit this workflow', 'Queue management is daily work. Teams return to update missing items, follow-up dates, and ownership status as deals move toward underwriting readiness.'],
      ['How it fits existing process', 'Import your queue from Excel, prioritize follow-up by readiness risk, and export the updated handoff view without forcing a full process change.'],
      ['How executives use it', 'Leadership can monitor throughput, bottlenecks, and readiness quality trends instead of reviewing one-off anecdotal file updates.'],
      ['Best next step', 'Start with the queue, clear high-priority blockers, then move ready files into surety or SBA workflows for formal partner handoff.'],
    ],
    faq: [
      ['Is this meant to replace our spreadsheet process?', 'No. It is designed to work with existing spreadsheet operations and improve execution quality around them.'],
      ['Can multiple team roles use the same queue?', 'Yes. Coordinators, analysts, producers, CPAs, and executives can each use the same queue with different cadence and ownership focus.'],
      ['What makes this practical in day-to-day work?', 'It keeps intake and follow-up simple while adding enough prioritization logic to reduce repeated manual triage decisions.'],
    ],
  },
  {
    slug: 'surety-underwriting',
    title: 'Surety Underwriting Guide | BondSBA',
    description: 'Understand how surety underwriting reviews contractor financial strength, WIP schedules, backlog quality, and submission readiness.',
    heading: 'Surety Underwriting Guide',
    eyebrow: 'Contractor bond workflow',
    intro: 'Bond submissions move faster when the underwriter gets a clean picture of contractor financial strength, current workload, bank support, and the nature of the bonded opportunity.',
    primaryCta: { href: '/surety-dashboard', label: 'Open Surety Dashboard' },
    secondaryCta: { href: '/wip-schedule-analyzer', label: 'Analyze a WIP Schedule' },
    sections: [
      ['What underwriters review first', 'Most surety reviews start with the contractor financial profile, organizational structure, backlog mix, banking support, and history of completing similar work.'],
      ['Why WIP matters', 'The WIP schedule is one of the fastest ways to spot profit fade, project concentration, overbillings, underbillings, and execution risk.'],
      ['What strengthens a submission', 'Audited or reviewed financials, a current WIP, clear bond request details, strong continuity, and a concise explanation of the opportunity improve usability.'],
      ['Where to start', 'Use the dashboard and analyzers to structure the file before you ask a surety market to react to an incomplete package.'],
    ],
    faq: [
      ['What is surety underwriting looking for?', 'Surety underwriting is usually measuring contractor financial strength, character, capacity, continuity, and the ability to complete the bonded obligation.'],
      ['How important is WIP analysis?', 'It is critical because open-job performance often reveals risk earlier than summary financial statements alone.'],
      ['What makes a contractor bond submission cleaner?', 'Current financials, WIP, bank support, organizational details, and clear bond request context usually make the file far easier to review.'],
    ],
  },
  {
    slug: 'sba-504-loans',
    title: 'SBA 504 Loans Guide | BondSBA',
    description: 'Learn how SBA 504 loans are used for owner-occupied real estate and equipment, and how to prepare a cleaner financing submission.',
    heading: 'SBA 504 Loans Guide',
    eyebrow: 'Owner-occupied real estate & equipment',
    intro: 'SBA 504 conversations tend to center on project fit, occupancy, borrower strength, and whether the capital stack is documented clearly enough to support lender and CDC review.',
    primaryCta: { href: '/sba-program-comparison', label: 'Compare SBA Programs' },
    secondaryCta: { href: '/sba-document-checklist', label: 'Review Required Documents' },
    sections: [
      ['When 504 is usually discussed', 'The 504 structure is often used for owner-occupied real estate, major equipment, and longer-term fixed-asset financing discussions.'],
      ['What reviewers want to see', 'Project details, occupancy support, borrower financial strength, injection support, and realistic sources-and-uses all matter early.'],
      ['Where deals lose momentum', 'Confusion around occupancy, weak project detail, incomplete costs, and unclear borrower contribution often create avoidable friction.'],
      ['Best next step', 'Use the program comparison and checklist to position the request before you ask lenders or CDC partners for a real response.'],
    ],
    faq: [
      ['What is an SBA 504 loan used for?', 'It is commonly discussed for owner-occupied commercial real estate, facility improvements, and major fixed-asset purchases.'],
      ['How is 504 different from 7(a)?', 'The use case, structure, and review path are different, so comparing the programs early helps clarify which lane makes more sense.'],
      ['What helps a 504 request move faster?', 'Clear project costs, occupancy support, borrower financials, and a complete sources-and-uses story usually help a lot.'],
    ],
  },
  {
    slug: 'contractor-bonding',
    title: 'Contractor Bonding Guide | BondSBA',
    description: 'A contractor bonding guide for brokers, CPAs, and contractors who need cleaner financials, WIP support, and underwriter-ready bond submissions.',
    heading: 'Contractor Bonding Guide',
    eyebrow: 'Bond capacity & submission quality',
    intro: 'Contractor bonding is easier when the submission explains who the contractor is, what work is in progress, how the bank relationship looks, and why the requested bond makes sense now.',
    primaryCta: { href: '/surety-dashboard', label: 'Open Bond Workflow' },
    secondaryCta: { href: '/financial-spreading', label: 'Spread Financial Statements' },
    sections: [
      ['What affects bond capacity', 'Working capital, net worth, profitability, WIP quality, bank support, and execution history all influence how much confidence an underwriter can extend.'],
      ['What CPAs and brokers can improve', 'Cleaner statement presentation, stronger WIP narratives, and earlier identification of project concentration issues often improve the conversation materially.'],
      ['What underwriters want less of', 'Incomplete submissions, stale schedules, unsupported backlog claims, and missing explanations around rapid growth create immediate drag.'],
      ['How to build momentum', 'Start with financial spreading, review WIP quality, then package the bond request with a short narrative that answers the obvious questions up front.'],
    ],
    faq: [
      ['What is contractor bonding?', 'Contractor bonding refers to surety-backed obligations that support project performance, payment, and other contract requirements.'],
      ['Why does bank support matter in bonding?', 'The banking relationship helps signal liquidity, operating discipline, and whether the contractor has working capital support during job execution.'],
      ['What should a contractor bring to a bond discussion?', 'Current financials, WIP, organizational information, bond request details, and context around backlog and project mix are the best place to start.'],
    ],
  },
];

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderAdUnit(slot, className = '') {
  if (!adClient || !slot) return '';

  return `
    <section class="ad-slot ${className}" aria-label="Advertisement">
      <ins class="adsbygoogle"
           style="display:block"
           data-ad-client="${escapeHtml(adClient)}"
           data-ad-slot="${escapeHtml(slot)}"
           data-ad-format="auto"
           data-full-width-responsive="true"></ins>
    </section>
  `;
}

function renderFaqSchema(page) {
  return {
    '@type': 'FAQPage',
    mainEntity: page.faq.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  };
}

function renderBreadcrumbSchema(page) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: siteName,
        item: `${siteOrigin}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: page.heading,
        item: `${siteOrigin}/${page.slug}`,
      },
    ],
  };
}

function renderPage(page) {
  const canonical = `${siteOrigin}/${page.slug}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [renderBreadcrumbSchema(page), renderFaqSchema(page)],
  };
  const relatedLinks = commonLinks.filter((link) => link.href !== `/${page.slug}`);
  const adsScript = adClient ? `
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${escapeHtml(adClient)}" crossorigin="anonymous"></script>
    <script>
      window.addEventListener('load', function () {
        document.querySelectorAll('.adsbygoogle').forEach(function () {
          try { (adsbygoogle = window.adsbygoogle || []).push({}); } catch (error) {}
        });
      });
    </script>
  ` : '';

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(page.title)}</title>
    <meta name="description" content="${escapeHtml(page.description)}" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="article" />
    <meta property="og:title" content="${escapeHtml(page.title)}" />
    <meta property="og:description" content="${escapeHtml(page.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${siteOrigin}/og-image.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(page.title)}" />
    <meta name="twitter:description" content="${escapeHtml(page.description)}" />
    <meta name="theme-color" content="#0A2540" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
    ${adsScript}
    <style>
      :root {
        color-scheme: light;
        --navy: #0A2540;
        --navy-2: #1B3A6B;
        --slate: #475569;
        --line: #cbd5e1;
        --bg: #f8fafc;
        --card: #ffffff;
      }
      * { box-sizing: border-box; }
      body { margin: 0; font-family: Arial, Helvetica, sans-serif; background: var(--bg); color: #0f172a; }
      a { color: inherit; }
      .shell { min-height: 100vh; }
      .topbar { background: white; border-top: 4px solid var(--navy); border-bottom: 1px solid var(--line); color: var(--navy); }
      .topbar-inner, .content, .footer-inner { width: min(1120px, calc(100% - 32px)); margin: 0 auto; }
      .topbar-inner { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 56px; }
      .brand { display: flex; align-items: center; gap: 10px; text-decoration: none; color: var(--navy); font-weight: 700; font-size: 22px; letter-spacing: -.8px; }
      .brand-mark { display: grid; place-items: center; width: 30px; height: 30px; background: var(--navy); color: white; font: bold 26px Georgia,serif; border-radius: 2px; }
      .brand small { color: #cbd5e1; font-size: 11px; font-weight: 600; text-transform: uppercase; }
      .content { padding: 28px 0 40px; display: grid; grid-template-columns: minmax(0, 1fr) 300px; gap: 24px; }
      .hero, .card, .faq, .links, .sidebar-card { background: var(--card); border: 1px solid var(--line); }
      .hero, .card, .faq, .links { padding: 24px; }
      .eyebrow { margin: 0 0 8px; color: #475569; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; }
      h1 { margin: 0; font-size: clamp(1.75rem, 3vw, 2.2rem); line-height: 1.2; letter-spacing: -.5px; color: #0f172a; }
      h2 { margin: 0 0 8px; font-size: 1.15rem; color: #0f172a; }
      p { margin: 0; color: var(--slate); line-height: 1.7; }
      .lede { margin-top: 14px; font-size: 1rem; max-width: 66ch; }
      .cta-row { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 20px; }
      .btn { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 0 18px; text-decoration: none; font-weight: 700; font-size: .95rem; border: 1px solid transparent; }
      .btn-primary { background: var(--navy); color: white; }
      .btn-secondary { background: white; color: var(--navy); border-color: var(--navy); }
      .stack { display: grid; gap: 16px; }
      .cards { background: white; padding: 0 24px; border: 1px solid var(--line); }
      .cards > .card { padding: 22px 0; border: 0; }
      .cards > .card + .card { border-top: 1px solid var(--line); }
      .links-grid { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
      .link-card { display: block; padding: 16px; border: 1px solid var(--line); text-decoration: none; background: #fff; font-weight: 700; color: var(--navy); }
      .link-card span { display: block; margin-top: 6px; color: var(--slate); font-size: .92rem; font-weight: 500; }
      .faq-item + .faq-item { border-top: 1px solid #e2e8f0; margin-top: 14px; padding-top: 14px; }
      .faq-item h3 { margin: 0 0 6px; font-size: 1rem; color: #0f172a; }
      .sidebar { display: grid; gap: 16px; align-content: start; }
      .sidebar-card { padding: 18px; }
      .sidebar-card ul { margin: 12px 0 0; padding-left: 18px; color: var(--slate); }
      .sidebar-card li + li { margin-top: 8px; }
      .ad-slot { min-height: 90px; }
      .footer { background: white; border-top: 1px solid var(--line); }
      .footer-inner { padding: 24px 0 32px; }
      .footer-links { display: flex; flex-wrap: wrap; gap: 12px 16px; margin-top: 14px; }
      .footer-links a { color: var(--navy); text-decoration: none; font-weight: 600; }
      @media (max-width: 900px) {
        .content { grid-template-columns: 1fr; }
        .sidebar { order: 0; }
        .topbar-inner > small { display: none; }
        .hero, .faq, .links { padding: 20px; }
        .cards { padding: 0 20px; }
      }
      :focus-visible { outline: 2px solid #245a82; outline-offset: 4px; }
      .skip-link { position: absolute; top: -100px; left: 16px; background: white; padding: 12px; z-index: 5; }
      .skip-link:focus { top: 8px; }
    </style>
  </head>
  <body>
    <a href="#guide-content" class="skip-link">Skip to guide</a>
    <div class="shell">
      <header class="topbar">
        <div class="topbar-inner">
          <a class="brand" href="/">
            <span class="brand-mark" aria-hidden="true">b.</span>
            <span>${siteName}</span>
          </a>
          <small>Contractor cash planning and bond preparation</small>
        </div>
      </header>

      <main class="content" id="guide-content">
        <div class="stack">
          <section class="hero">
            <p class="eyebrow">${escapeHtml(page.eyebrow)}</p>
            <h1>${escapeHtml(page.heading)}</h1>
            <p class="lede">${escapeHtml(page.intro)}</p>
            <div class="cta-row">
              <a class="btn btn-primary" href="${page.primaryCta.href}">${escapeHtml(page.primaryCta.label)}</a>
              <a class="btn btn-secondary" href="${page.secondaryCta.href}">${escapeHtml(page.secondaryCta.label)}</a>
            </div>
          </section>

          ${renderAdUnit(adSlots.top)}

          <section class="cards">
            ${page.sections.map(([title, body]) => `
              <article class="card">
                <h2>${escapeHtml(title)}</h2>
                <p>${escapeHtml(body)}</p>
              </article>
            `).join('')}
          </section>

          ${renderAdUnit(adSlots.mid)}

          ${page.sources ? `<section class="card"><h2>Sources and methodology</h2><ul>${page.sources.map(([label,url])=>`<li><a href="${escapeHtml(url)}">${escapeHtml(label)}</a></li>`).join('')}</ul><p>Reviewed ${escapeHtml(page.reviewed || 'September 9, 2026')}. Prepared by BondSBA. Examples are illustrative; professional review may be needed.</p></section>` : ''}
          <section class="links">
            <h2>Related guides and tools</h2>
            <p style="margin-bottom: 16px;">Read a related guide or open the tool for your next task.</p>
            <div class="links-grid">
              ${relatedLinks.map((link) => `
                <a class="link-card" href="${link.href}">
                  ${escapeHtml(link.label)}
                  <span>Open the resource</span>
                </a>
              `).join('')}
            </div>
          </section>

          ${renderAdUnit(adSlots.bottom)}

          <section class="faq">
            <h2>Frequently asked questions</h2>
            <div style="margin-top: 14px;">
              ${page.faq.map(([question, answer]) => `
                <div class="faq-item">
                  <h3>${escapeHtml(question)}</h3>
                  <p>${escapeHtml(answer)}</p>
                </div>
              `).join('')}
            </div>
          </section>
        </div>

        <aside class="sidebar">
          ${renderAdUnit(adSlots.sidebar)}
          <section class="sidebar-card">
            <h2>Next step</h2>
            <p style="margin-top: 8px;">Use the tool or worksheet to apply this guide to your own figures.</p>
            <div class="cta-row" style="margin-top: 16px;">
              <a class="btn btn-primary" href="${page.primaryCta.href}">${escapeHtml(page.primaryCta.label)}</a>
            </div>
          </section>
          <section class="sidebar-card">
            <h2>Using these figures</h2>
            <p>Review your inputs and supporting records with your accountant or adviser. These tools do not certify financial statements or grant loan or bond approval.</p>
          </section>
        </aside>
      </main>

      <footer class="footer">
        <div class="footer-inner">
          <p><strong>${siteName}</strong> provides cash planning and WIP review tools for contractors and their advisers.</p>
          <div class="footer-links">
            <a href="/">Home</a>
            <a href="/sba-loan-calculator">SBA Loan Calculator</a>
            <a href="/?view=wip#workspace">WIP check</a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="mailto:${supportEmail}">${supportEmail}</a>
          </div>
        </div>
      </footer>
    </div>
  </body>
</html>`;
}

pages.push({
  slug: 'about',
  reviewed: 'December 20, 2026',
  title: 'About BondSBA: Free Contractor Cash Flow and Bond Prep Tools | BondSBA',
  description: 'BondSBA builds free planning tools for contractors preparing for surety bonding and SBA financing. What the site does, what it does not do, and how to contact us.',
  heading: 'About BondSBA',
  eyebrow: 'Who we are',
  intro: 'BondSBA offers free tools and plain-English guides that help contractors organize their numbers before they talk to a surety, a bank or an SBA lender.',
  primaryCta: { href: '/#workspace', label: 'Open the free cash forecast' },
  secondaryCta: { href: '/surety-submission-checklist', label: 'Read the surety checklist' },
  sections: [
    ['What BondSBA does', 'The site provides a 13-week contractor cash flow forecast with payment-delay stress tests, WIP schedule checks, and a printable bond-prep review packet. Guides explain how sureties and SBA lenders read the same numbers.'],
    ['What BondSBA is not', 'BondSBA is not a surety company, bank, SBA lender or financial adviser, and it does not issue bonds or make credit decisions. Outputs are planning aids. Final bonding and lending decisions belong to the surety or lender reviewing the full file.'],
    ['Your data', 'The free forecast tools run in your browser and your figures stay on your device. See the privacy policy for details on analytics and advertising cookies.'],
    ['How guides are kept current', 'Each guide shows a last-reviewed date. SBA and bonding rules change, so check current SBA.gov guidance and your surety or lender before relying on any figure.'],
    ['Contact', 'Questions, corrections or requests to improve a guide: contactbondsba@gmail.com.'],
  ],
  faq: [
    ['Is BondSBA free?', 'Yes. The cash flow forecast, templates and guides are free and need no signup.'],
    ['Can BondSBA tell me how much bonding I qualify for?', 'No. The capacity guide gives directional rules of thumb. Only a surety can set a bond limit after reviewing your full financials and WIP.'],
    ['Does BondSBA store my financial figures?', 'The free forecast tools keep figures in your browser. They are not uploaded to a server.'],
  ],
});

for (const page of pages) {
  const targetDir = path.join(publicDir, page.slug);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), renderPage(page).replace(/[ \t]+$/gm, ''));
}

console.log(`Generated ${pages.length} static SEO landing pages.`);

const monthIndex = { January: 1, February: 2, March: 3, April: 4, May: 5, June: 6, July: 7, August: 8, September: 9, October: 10, November: 11, December: 12 };
function isoFromReviewed(text) {
  const m = /^([A-Za-z]+) (\d{1,2}), (\d{4})$/.exec(text || '');
  if (!m || !monthIndex[m[1]]) return null;
  return `${m[3]}-${String(monthIndex[m[1]]).padStart(2, '0')}-${String(m[2]).padStart(2, '0')}`;
}
// lastmod only when a page carries a real "reviewed" date; never invent one.
const urls = [{ loc: '/' }, ...pages.map(page => ({ loc: `/${page.slug}`, lastmod: isoFromReviewed(page.reviewed) }))];
fs.writeFileSync(path.join(publicDir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u => `<url><loc>${siteOrigin}${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join("\n")}</urlset>\n`);
