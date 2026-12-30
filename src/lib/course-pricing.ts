export type DeliveryMode = "Live Online" | "Live Recorded" | "Offline" | "Online";

export interface PriceEntry {
  price: number;
  originalPrice?: number;
}

export interface PaperDetail {
  code: string;
  fullName: string;
  level: string;
  overview: string;
  examFormat: string;
  keyTopics: string[];
}

export interface ProgramOption {
  id: string;
  label: string;
  shortLabel?: string;
  fullTitle: string;
  category: string;
  description: string;
  isBundle?: boolean;
  paperCodes: string[];
  syllabus: string[];
  durationNote?: string;
  prices: Partial<Record<DeliveryMode, PriceEntry>>;
}

export interface ProgramOptionGroup {
  id: string;
  title: string;
  subtitle?: string;
  options: ProgramOption[];
}

export interface ProgramTestimonial {
  name: string;
  role: string;
  quote: string;
}

export interface CoursePricingConfig {
  slug: string;
  aliases: string[];
  name: string;
  shortName: string;
  badge: string;
  tagline: string;
  iconKey: "gem" | "medal" | "trophy" | "star" | "landmark";
  overview: string;
  deliveryModes: DeliveryMode[];
  deliveryModeLabel: string;
  batchNote: string;
  durationSummary: string;
  highlights: string[];
  syllabusHeadingDefault: string;
  defaultSyllabus: string[];
  optionGroups: ProgramOptionGroup[];
  faqs: { question: string; answer: string }[];
  testimonials: ProgramTestimonial[];
  isTiered?: boolean;
  comparisonNote?: string;
}

export const PAPER_DETAILS: Record<string, PaperDetail> = {
  BT: {
    code: "BT",
    fullName: "Business & Technology",
    level: "Applied Knowledge",
    overview:
      "Introduces how businesses operate efficiently, effectively, and ethically, covering organisational structure, governance, leadership, and the critical role of technology and accounting in modern organisations.",
    examFormat: "2-hour On-Demand Computer Based Exam (CBE) • 100 marks (50% pass)",
    keyTopics: [
      "The business organisation, its stakeholders, and the external environment",
      "Business organisational structure, functions, and corporate governance",
      "Accounting and reporting systems, compliance, control, and technology",
      "Leading and managing individuals and teams",
      "Personal effectiveness and professional ethics in accounting",
    ],
  },
  MA: {
    code: "MA",
    fullName: "Management Accounting",
    level: "Applied Knowledge",
    overview:
      "Builds core skills in gathering, analysing, and presenting cost and financial information to support internal planning, budgeting, forecasting, and short-term decision-making.",
    examFormat: "2-hour On-Demand Computer Based Exam (CBE) • 100 marks (50% pass)",
    keyTopics: [
      "Nature, source, and purpose of management information & data analytics",
      "Cost accounting techniques (materials, labour, overheads, absorption & marginal costing)",
      "Budgeting, forecasting, and standard costing with variance analysis",
      "Performance measurement and management control systems",
    ],
  },
  FA: {
    code: "FA",
    fullName: "Financial Accounting",
    level: "Applied Knowledge",
    overview:
      "Develops foundational knowledge of double-entry bookkeeping, accounting principles, and preparing basic financial statements for sole traders, partnerships, and incorporated entities.",
    examFormat: "2-hour On-Demand Computer Based Exam (CBE) • 100 marks (50% pass)",
    keyTopics: [
      "Context and purpose of financial reporting & qualitative characteristics",
      "Double-entry bookkeeping, ledger accounts, and trial balance",
      "Recording transactions (inventory, depreciation, accruals, provisions, receivables)",
      "Preparing financial statements and basic consolidated statements",
      "Interpretation of financial statements using ratios",
    ],
  },
  LW: {
    code: "LW",
    fullName: "Corporate & Business Law",
    level: "Applied Skills",
    overview:
      "Covers the general legal framework relating to business and specific legal areas affecting corporate operations, governance, insolvency, and fraudulent behaviour.",
    examFormat: "2-hour On-Demand CBE • 100 marks (50% pass)",
    keyTopics: [
      "Essential elements of legal systems and contract law",
      "Law of obligations, agency law, and employment law",
      "Formation and constitution of business organisations & capital financing",
      "Management, administration, corporate governance, and insolvency",
      "Corporate fraudulent and criminal behaviour",
    ],
  },
  PM: {
    code: "PM",
    fullName: "Performance Management",
    level: "Applied Skills",
    overview:
      "Applies management accounting techniques to quantitative and qualitative information for planning, decision-making, performance evaluation, and strategic control.",
    examFormat: "3-hour Session CBE • 100 marks (50% pass)",
    keyTopics: [
      "Specialist cost and management accounting (ABC, target, lifecycle & throughput costing)",
      "Decision-making techniques (CVP, limiting factors, pricing, risk & uncertainty)",
      "Budgeting, quantitative analysis, and advanced variance analysis",
      "Performance measurement systems, divisional performance & transfer pricing",
    ],
  },
  TX: {
    code: "TX",
    fullName: "Taxation",
    level: "Applied Skills",
    overview:
      "Develops practical knowledge and skills relating to the UK tax system as applicable to individuals, single companies, and groups of companies.",
    examFormat: "3-hour Session CBE • 100 marks (50% pass)",
    keyTopics: [
      "UK tax system, compliance obligations, and tax administration",
      "Income tax liabilities, National Insurance contributions, and pensions",
      "Chargeable gains for individuals (Capital Gains Tax)",
      "Inheritance Tax (IHT) fundamentals",
      "Corporation Tax liabilities and Value Added Tax (VAT)",
    ],
  },
  FR: {
    code: "FR",
    fullName: "Financial Reporting",
    level: "Applied Skills",
    overview:
      "Builds deep competence in applying IFRS accounting standards and the conceptual framework to prepare and analyse single-entity and consolidated financial statements.",
    examFormat: "3-hour Session CBE • 100 marks (50% pass)",
    keyTopics: [
      "Conceptual & regulatory framework for financial reporting",
      "Accounting for transactions under IFRS (leases, revenue, tax, financial instruments, PPE)",
      "Preparation of single-entity financial statements and cash flows",
      "Consolidated financial statements (subsidiaries & associates)",
      "Analysis and interpretation of financial statements",
    ],
  },
  AA: {
    code: "AA",
    fullName: "Audit & Assurance",
    level: "Applied Skills",
    overview:
      "Explains the process of carrying out an external assurance engagement and its application under International Standards on Auditing (ISAs) and the professional regulatory framework.",
    examFormat: "3-hour Session CBE • 100 marks (50% pass)",
    keyTopics: [
      "Audit framework, regulation, ethics, and corporate governance",
      "Planning and risk assessment (audit risk, materiality, fraud)",
      "Internal control evaluation and deficiencies",
      "Audit evidence, substantive procedures, and audit sampling",
      "Review, subsequent events, going concern, and audit reporting",
    ],
  },
  FM: {
    code: "FM",
    fullName: "Financial Management",
    level: "Applied Skills",
    overview:
      "Equips candidates with financial manager skills covering investment appraisal, financing decisions, working capital management, business valuation, and risk management.",
    examFormat: "3-hour Session CBE • 100 marks (50% pass)",
    keyTopics: [
      "Financial management function and economic environment",
      "Working capital management (cash, inventory, receivables, payables)",
      "Investment appraisal (NPV, IRR, sensitivity, leasing, replacement)",
      "Sources of finance, cost of capital (WACC), and capital structure",
      "Business valuations and foreign currency / interest rate risk management",
    ],
  },
  SBL: {
    code: "SBL",
    fullName: "Strategic Business Leader",
    level: "Strategic Professional – Essential",
    overview:
      "An integrated case-study exam simulating a real-world business environment, testing strategic leadership, governance, risk, technology, and commercial acumen.",
    examFormat: "3 hrs 15 mins Session CBE (pre-seen case) • 100 marks (80 technical + 20 professional)",
    keyTopics: [
      "Leadership, organisational culture, and professional ethics",
      "Corporate governance, sustainability, and stakeholder reporting",
      "Strategy formulation, strategic analysis, and strategic choice",
      "Risk management, internal control, and audit oversight",
      "Technology, data analytics, innovation, and project/change management",
    ],
  },
  SBR: {
    code: "SBR",
    fullName: "Strategic Business Reporting",
    level: "Strategic Professional – Essential",
    overview:
      "Develops advanced mastery of IFRS Standards, ethical reporting dilemmas, group reporting, and stakeholder communication from a corporate CFO/reporting director perspective.",
    examFormat: "3 hrs 15 mins Session CBE • 100 marks (50% pass)",
    keyTopics: [
      "Fundamental ethical and professional principles in corporate reporting",
      "Advanced IFRS reporting (revenue, financial instruments, pensions, deferred tax, share-based payments)",
      "Complex group financial statements and changes in group structures",
      "Interpretations of financial & non-financial information for stakeholders",
      "Current developments and sustainability/integrated reporting",
    ],
  },
  AFM: {
    code: "AFM",
    fullName: "Advanced Financial Management",
    level: "Strategic Professional – Optional",
    overview:
      "Applies senior-level financial executive judgment to international investment decisions, mergers & acquisitions, treasury risk management, and corporate reconstructions.",
    examFormat: "3 hrs 15 mins Session CBE • 100 marks (80 technical + 20 professional)",
    keyTopics: [
      "Role of senior financial adviser in the multinational organisation",
      "Advanced investment appraisal (APV, real options, international NPV)",
      "Acquisitions, mergers, and corporate valuations",
      "Corporate reconstruction and reorganisation",
      "Advanced treasury and hedging (futures, options, swaps)",
    ],
  },
  AAA: {
    code: "AAA",
    fullName: "Advanced Audit & Assurance",
    level: "Strategic Professional – Optional",
    overview:
      "Prepares future audit partners to analyse, evaluate, and conclude on complex assurance engagements, quality management, professional liability, and audit reporting.",
    examFormat: "3 hrs 15 mins Session CBE • 100 marks (80 technical + 20 professional)",
    keyTopics: [
      "Regulatory environment, money laundering, and professional ethics",
      "Quality management (ISQM 1 & 2) and practice management",
      "Planning and performing group audits & complex risk assessments",
      "Completion, review, and advanced auditor reporting",
      "Other assurance engagements (forensic, due diligence, sustainability)",
    ],
  },
  ATX: {
    code: "ATX",
    fullName: "Advanced Taxation",
    level: "Strategic Professional – Optional",
    overview:
      "Focuses on advising individuals and corporate groups on the tax implications of complex financial decisions, tax planning strategies, and cross-border considerations.",
    examFormat: "3 hrs 15 mins Session CBE • 100 marks (80 technical + 20 professional)",
    keyTopics: [
      "Advanced income tax, overseas aspects, and unincorporated businesses",
      "Inheritance Tax (IHT) and Capital Gains Tax (CGT) planning",
      "Corporation tax for complex groups, acquisitions, and reorganisations",
      "Stamp taxes, trusts, and advanced VAT planning",
      "Communicating tailored, ethical tax advice to clients",
    ],
  },
  CA_ACC: {
    code: "Accounts",
    fullName: "Accounting (CA Foundation Paper 1)",
    level: "CA Foundation",
    overview:
      "Covers theoretical framework, accounting process, bank reconciliations, depreciation, special transactions, partnership, and company accounts.",
    examFormat: "3-hour Subjective Exam • 100 marks (ICAI)",
    keyTopics: [
      "Theoretical framework & accounting process",
      "Bank reconciliation statements, inventories & depreciation",
      "Bills of exchange, rectification of errors & final accounts",
      "Partnership accounts, NPOs & issue of shares/debentures",
    ],
  },
  CA_LAW: {
    code: "Business Laws",
    fullName: "Business Laws (CA Foundation Paper 2)",
    level: "CA Foundation",
    overview:
      "Develops clarity on Indian regulatory and commercial statutes including contract law, sale of goods, partnership, LLP, companies act, and negotiable instruments.",
    examFormat: "3-hour Subjective Exam • 100 marks (ICAI)",
    keyTopics: [
      "Indian Regulatory Framework & Indian Contract Act, 1872",
      "Sale of Goods Act, 1930 & Indian Partnership Act, 1932",
      "Limited Liability Partnership Act, 2008",
      "Companies Act, 2013 & Negotiable Instruments Act, 1881",
    ],
  },
  CA_QA: {
    code: "Quant. Aptitude",
    fullName: "Quantitative Aptitude (CA Foundation Paper 3)",
    level: "CA Foundation",
    overview:
      "Builds analytical speed and accuracy across Business Mathematics, Logical Reasoning, and Business Statistics.",
    examFormat: "2-hour Objective (MCQ) Exam • 100 marks (ICAI)",
    keyTopics: [
      "Ratio, proportion, indices, logarithms, equations & time value of money",
      "Permutations, combinations, sequence/series, calculus & matrices",
      "Logical reasoning (number series, coding, direction, blood relations)",
      "Statistical descriptions, probability, correlation, regression & index numbers",
    ],
  },
  CA_ECON: {
    code: "Economics",
    fullName: "Business Economics (CA Foundation Paper 4)",
    level: "CA Foundation",
    overview:
      "Connects microeconomic theory, market structures, macroeconomics, national income, public finance, and the Indian economy.",
    examFormat: "2-hour Objective (MCQ) Exam • 100 marks (ICAI)",
    keyTopics: [
      "Theory of demand, supply, production, and cost",
      "Price determination across market structures & business cycles",
      "National income determination, public finance & monetary policy",
      "International trade and overview of the Indian economy",
    ],
  },
};

const SYLLABUS_KNOWLEDGE = [
  "Business & Technology (BT)",
  "Financial Accounting (FA)",
  "Management Accounting (MA)",
];

const SYLLABUS_SKILLS = [
  "Performance Management (PM)",
  "Taxation (TX)",
  "Financial Reporting (FR)",
  "Audit & Assurance (AA)",
  "Financial Management (FM)",
  "Corporate & Business Law (LW)",
];

const SYLLABUS_KNOWLEDGE_AND_SKILLS = [
  "Business & Technology (BT)",
  "Financial Accounting (FA)",
  "Management Accounting (MA)",
  "Corporate & Business Law (LW)",
  "Performance Management (PM)",
  "Taxation (TX)",
  "Financial Reporting (FR)",
  "Audit & Assurance (AA)",
  "Financial Management (FM)",
  "Strategic Business Leader (SBL)",
  "Strategic Business Reporting (SBR)",
  "Optional Papers (AFM / AAA / ATX)",
];

export const COURSE_PRICING_CONFIGS: CoursePricingConfig[] = [
  {
    slug: "gems",
    aliases: ["gems", "gems-evening"],
    name: "GEMS (EVENING) - Global",
    shortName: "GEMS",
    badge: "Evening Live Online",
    tagline: "Admissions open for GEMS online (Global) Evening Batch November 2026!",
    iconKey: "gem",
    overview:
      "GEMS is a specialized live online program for students joining ACCA after school (especially after X/XI and XII) who want to balance school studies or college with ACCA. Designed with 5-day, 2-hour evening classes from 5:00 PM – 7:00 PM IST (MWF for subject learning and Thu/Fri for revision sessions and tests). First four exams run over 4 months and other exams over 6 months (120+ hours).",
    deliveryModes: ["Live Online", "Live Recorded"],
    deliveryModeLabel: "Online Only (Evening Model)",
    batchNote: "Admissions open for GEMS online (Global) Evening Batch November 2026!",
    durationSummary: "4–6 months/paper • 120+ hrs",
    highlights: [
      "Fixed evening schedule: IST 5:00 PM – 7:00 PM (Mon–Fri)",
      "Balances school & college timings effortlessly",
      "120+ hours of faculty guidance & corporate insights per paper",
      "Recorded backup access for revision anytime",
    ],
    syllabusHeadingDefault: "Complete Syllabus",
    defaultSyllabus: SYLLABUS_KNOWLEDGE_AND_SKILLS,
    isTiered: true,
    comparisonNote: "Mon–Wed–Fri concept mastery • Thu–Fri revision sessions & tests",
    optionGroups: [
      {
        id: "gems-levels",
        title: "Program Level",
        options: [
          {
            id: "knowledge",
            label: "Knowledge",
            fullTitle: "GEMS — Applied Knowledge Level",
            category: "ACCA Knowledge",
            description:
              "Foundational ACCA level ideal for students starting after Class X, XI, or XII. Covers the 3 core Knowledge papers with 4 months per exam in live evening classes or self-paced recordings.",
            paperCodes: ["BT", "FA", "MA"],
            syllabus: SYLLABUS_KNOWLEDGE,
            durationNote: "4 months per paper • Evening Model",
            prices: {
              "Live Online": { price: 100000 },
              "Live Recorded": { price: 75000 },
            },
          },
          {
            id: "skills",
            label: "Skills",
            fullTitle: "GEMS — Applied Skills Level",
            category: "ACCA Skills",
            description:
              "Builds technical finance, taxation, audit, reporting, law, and financial management expertise across all 6 Applied Skills papers with structured revision tests.",
            paperCodes: ["PM", "TX", "FR", "AA", "FM", "LW"],
            syllabus: SYLLABUS_SKILLS,
            durationNote: "6 months per paper • 120+ hrs",
            prices: {
              "Live Online": { price: 200000 },
              "Live Recorded": { price: 150000 },
            },
          },
          {
            id: "knowledge-skills",
            label: "Knowledge + Skills",
            fullTitle: "GEMS — Knowledge + Skills Bundle (Complete Track)",
            category: "ACCA Bundle",
            isBundle: true,
            description:
              "Comprehensive bundled track covering Applied Knowledge, Applied Skills, and guidance across Strategic Professional papers (SBL, SBR & Optional Papers) at significant savings.",
            paperCodes: ["BT", "FA", "MA", "LW", "PM", "TX", "FR", "AA", "FM", "SBL", "SBR"],
            syllabus: SYLLABUS_KNOWLEDGE_AND_SKILLS,
            durationNote: "Full Evening Track • Best Value Bundle",
            prices: {
              "Live Online": { price: 250000, originalPrice: 300000 },
              "Live Recorded": { price: 200000, originalPrice: 225000 },
            },
          },
        ],
      },
    ],
    faqs: [
      {
        question: "What if I miss a class?",
        answer: "Recorded lectures and backup sessions are available.",
      },
      {
        question: "Is it suitable for school/college students?",
        answer:
          "Yes — programs are designed to complement academic schedules and evening study plans (5:00 PM – 7:00 PM IST).",
      },
      {
        question: "Will I get placement support?",
        answer:
          "Yes — placement support depends on the program you enrol in (Placement Guarantee / Assistance).",
      },
    ],
    testimonials: [],
  },
  {
    slug: "elite",
    aliases: ["elite", "elite-morning"],
    name: "ELITE (MORNING) - Dehradun",
    shortName: "ELITE",
    badge: "Morning Flagship • Dehradun",
    tagline: "New ACCA Batch commenced in Dehradun from 20th October 2026",
    iconKey: "medal",
    overview:
      "ELITE is a specialized full-time morning program for students joining ACCA after school (especially after X/XI and XII). Held Monday to Friday mornings to complete ACCA within 3 years, with residential and day boarding facilities at Dehradun. First four exams run over 4 months and other exams over 6 months with 160+ hours of corporate-insight mentoring per paper.",
    deliveryModes: ["Offline", "Online"],
    deliveryModeLabel: "Offline and Online (Morning Model)",
    batchNote:
      "Register your seat for 2026–2027 • New ACCA Batch commenced in Dehradun from 20th October 2026",
    durationSummary: "3-year track • 160+ hrs/paper",
    highlights: [
      "Complete ACCA within 3 years with fixed Mon–Fri morning hours",
      "Residential & day boarding facility available at Dehradun",
      "100% Placement Guarantee upon completion",
      "160+ hours of corporate-insight mentoring per paper",
    ],
    syllabusHeadingDefault: "Complete Syllabus",
    defaultSyllabus: SYLLABUS_KNOWLEDGE_AND_SKILLS,
    isTiered: true,
    comparisonNote: "Full-time morning model • Residential & day boarding at Dehradun",
    optionGroups: [
      {
        id: "elite-levels",
        title: "Program Level",
        options: [
          {
            id: "knowledge",
            label: "Knowledge",
            fullTitle: "ELITE Dehradun — Applied Knowledge Level",
            category: "ACCA Knowledge",
            description:
              "Full-time morning foundation covering BT, FA, and MA with intensive concept building, daily practice, and mentor supervision at Dehradun campus or live online.",
            paperCodes: ["BT", "FA", "MA"],
            syllabus: SYLLABUS_KNOWLEDGE,
            durationNote: "4 months per paper • Mon–Fri Morning",
            prices: {
              Offline: { price: 150000 },
              Online: { price: 100000 },
            },
          },
          {
            id: "skills",
            label: "Skills",
            fullTitle: "ELITE Dehradun — Applied Skills Level",
            category: "ACCA Skills",
            description:
              "In-depth full-time preparation across all 6 Applied Skills papers (PM, TX, FR, AA, FM, LW) spending 160+ hours per exam with mock tests and corporate case discussions.",
            paperCodes: ["PM", "TX", "FR", "AA", "FM", "LW"],
            syllabus: SYLLABUS_SKILLS,
            durationNote: "6 months per paper • 160+ hrs",
            prices: {
              Offline: { price: 250000 },
              Online: { price: 200000 },
            },
          },
          {
            id: "knowledge-skills",
            label: "Knowledge + Skills",
            fullTitle: "ELITE Dehradun — Knowledge + Skills Bundle",
            category: "ACCA Bundle",
            isBundle: true,
            description:
              "Our flagship 3-year structured morning track covering Applied Knowledge, Applied Skills, and Strategic Professional papers with 100% placement guarantee.",
            paperCodes: ["BT", "FA", "MA", "LW", "PM", "TX", "FR", "AA", "FM", "SBL", "SBR"],
            syllabus: SYLLABUS_KNOWLEDGE_AND_SKILLS,
            durationNote: "Complete 3-Year Track • Save ₹50,000",
            prices: {
              Offline: { price: 350000, originalPrice: 400000 },
              Online: { price: 250000, originalPrice: 300000 },
            },
          },
        ],
      },
    ],
    faqs: [
      {
        question: "What if I miss a class?",
        answer: "Recorded lectures and backup sessions are available.",
      },
      {
        question: "Is residential facility available?",
        answer:
          "Yes — we offer residential and day boarding facility at Dehradun.",
      },
      {
        question: "Will I get placement support?",
        answer: "Yes — 100% Placement Guarantee upon completion.",
      },
    ],
    testimonials: [
      {
        name: "Keitumetse Sathikge",
        role: "Accounts Supervisor, South African Reserve Bank",
        quote:
          "Amit is exceptional at presenting complex concepts in a simple and practical manner. One is left without doubt.",
      },
      {
        name: "Sunny Sethi, FCA",
        role: "Audit Supervisor at Citrin Cooperman",
        quote:
          "Amit teaches with clarity and rational logic. His amicable behaviour and dedication made learning IFRS feel easy and enjoyable.",
      },
    ],
  },
  {
    slug: "champion",
    aliases: ["champion", "champion-morning"],
    name: "CHAMPION (MORNING) - Chandigarh",
    shortName: "CHAMPION",
    badge: "Exam-Focused • Chandigarh",
    tagline: "Admissions open for ACCA Batch for Chandigarh - 18th November 2026",
    iconKey: "trophy",
    overview:
      "Champion is an exam-focused program for students joining ACCA after XII and B.Com willing to focus full time on ACCA. Held Monday to Friday mornings with day boarding facility at Chandigarh. Each exam runs over 3 months spending 80+ intensive hours, with access to all opted courses until done on a one-time tuition fee.",
    deliveryModes: ["Offline", "Online"],
    deliveryModeLabel: "Offline + Online (Morning Model)",
    batchNote: "Admissions open for ACCA Batch for Chandigarh - 18th November 2026",
    durationSummary: "3 months/paper • 80+ hrs",
    highlights: [
      "One-time fee with access to opted courses until cleared",
      "Day boarding facility at Chandigarh campus",
      "Exam-focused fast-track approach (3 months per paper)",
      "Hybrid offline + live online morning flexibility",
    ],
    syllabusHeadingDefault: "Complete Syllabus",
    defaultSyllabus: SYLLABUS_KNOWLEDGE_AND_SKILLS,
    isTiered: true,
    comparisonNote: "Mon–Fri morning hours • Day boarding at Chandigarh • Access until cleared",
    optionGroups: [
      {
        id: "champion-levels",
        title: "Program Level",
        options: [
          {
            id: "knowledge",
            label: "Knowledge",
            fullTitle: "CHAMPION Chandigarh — Applied Knowledge Level",
            category: "ACCA Knowledge",
            description:
              "Fast-track morning preparation covering Business & Technology, Financial Accounting, and Management Accounting in focused 3-month exam cycles.",
            paperCodes: ["BT", "FA", "MA"],
            syllabus: SYLLABUS_KNOWLEDGE,
            durationNote: "3 months per paper • Access until cleared",
            prices: {
              Offline: { price: 100000 },
              Online: { price: 75000 },
            },
          },
          {
            id: "skills",
            label: "Skills",
            fullTitle: "CHAMPION Chandigarh — Applied Skills Level",
            category: "ACCA Skills",
            description:
              "Exam-first intensive coaching for all 6 Applied Skills papers (PM, TX, FR, AA, FM, LW) with mock exams and examiner insights.",
            paperCodes: ["PM", "TX", "FR", "AA", "FM", "LW"],
            syllabus: SYLLABUS_SKILLS,
            durationNote: "3 months per paper • 80+ hrs",
            prices: {
              Offline: { price: 200000 },
              Online: { price: 150000 },
            },
          },
          {
            id: "knowledge-skills",
            label: "Knowledge + Skills",
            fullTitle: "CHAMPION Chandigarh — Knowledge + Skills Bundle",
            category: "ACCA Bundle",
            isBundle: true,
            description:
              "Complete fast-track package covering Applied Knowledge, Applied Skills, and Strategic Professional roadmap with access until you pass.",
            paperCodes: ["BT", "FA", "MA", "LW", "PM", "TX", "FR", "AA", "FM", "SBL", "SBR"],
            syllabus: SYLLABUS_KNOWLEDGE_AND_SKILLS,
            durationNote: "Complete Fast-Track • Best Value Bundle",
            prices: {
              Offline: { price: 250000, originalPrice: 300000 },
              Online: { price: 200000, originalPrice: 225000 },
            },
          },
        ],
      },
    ],
    faqs: [
      {
        question: "What if I miss a class?",
        answer: "Recorded lectures and backup sessions are available.",
      },
      {
        question: "Is it suitable for college students?",
        answer:
          "Yes — Champion is made for students who want a focused, exam-first approach while balancing any ongoing studies.",
      },
    ],
    testimonials: [
      {
        name: "Tuan Gazzali",
        role: "Strategic Level ACCA | DipIFR",
        quote:
          "I got lost in my studies but Amit sir's lectures and exam tips really supported me. I passed on the first attempt.",
      },
    ],
  },
  {
    slug: "explorer",
    aliases: ["explorer", "explorer-weekend"],
    name: "EXPLORER (WEEKEND & WEEKDAYS)",
    shortName: "EXPLORER",
    badge: "Paper-Wise Flexible",
    tagline:
      "Weekdays and weekends paper-wise classes beginning at ADGA through Explorer batches from December 2026",
    iconKey: "star",
    overview:
      "Explorer is a paper-wise offering for ACCA students already pursuing ACCA who want flexible weekend (Sat–Sun) or weekday (Mon–Fri) classes. Taught by subject-matter specialists with 4 months LMS access per opted paper across March, June, September, and December exam cycles.",
    deliveryModes: ["Live Online", "Live Recorded", "Offline"],
    deliveryModeLabel: "Online Model • Offline Model (Chandigarh)",
    batchNote: "Opt anytime during the year with 4 months access • Batch starting December 2026",
    durationSummary: "3 months/paper • 4 months access",
    highlights: [
      "Enroll in individual papers or discounted level bundles",
      "Weekends (Sat–Sun) & Weekdays (Mon–Fri) at Chandigarh & Online",
      "Skills: 60 hrs/subject • Professional: 80 hrs/subject",
      "4 months LMS access per paper across Mar/Jun/Sep/Dec cycles",
    ],
    syllabusHeadingDefault: "Complete Paper-Wise Syllabus",
    defaultSyllabus: [
      "Knowledge (Live Recorded): BT, MA, FA",
      "Skills: PM, TX, FR, AA, FM",
      "Professional – Essential: SBL, SBR",
      "Professional – Optional: AFM, AAA, ATX",
    ],
    isTiered: false,
    comparisonNote:
      "Weekends: 10 weekends (Sat–Sun) • Weekdays: 10 weeks (Mon–Fri) • Eligibility: ACCA students, B.Com, CA Inter/Final & CAs",
    optionGroups: [
      {
        id: "explorer-knowledge",
        title: "Knowledge",
        subtitle: "(Live Recorded)",
        options: [
          {
            id: "bt",
            label: "BT",
            fullTitle: "BT — Business & Technology",
            category: "Applied Knowledge",
            description: PAPER_DETAILS.BT.overview,
            paperCodes: ["BT"],
            syllabus: PAPER_DETAILS.BT.keyTopics,
            durationNote: "Live Recorded • 4 months access",
            prices: {
              "Live Recorded": { price: 8000 },
            },
          },
          {
            id: "ma",
            label: "MA",
            fullTitle: "MA — Management Accounting",
            category: "Applied Knowledge",
            description: PAPER_DETAILS.MA.overview,
            paperCodes: ["MA"],
            syllabus: PAPER_DETAILS.MA.keyTopics,
            durationNote: "Live Recorded • 4 months access",
            prices: {
              "Live Recorded": { price: 10000 },
            },
          },
          {
            id: "fa",
            label: "FA",
            fullTitle: "FA — Financial Accounting",
            category: "Applied Knowledge",
            description: PAPER_DETAILS.FA.overview,
            paperCodes: ["FA"],
            syllabus: PAPER_DETAILS.FA.keyTopics,
            durationNote: "Live Recorded • 4 months access",
            prices: {
              "Live Recorded": { price: 10000 },
            },
          },
          {
            id: "knowledge-bundle",
            label: "Knowledge Bundle (BT + MA + FA)",
            fullTitle: "Knowledge Level Bundle (BT + MA + FA)",
            category: "Applied Knowledge Bundle",
            isBundle: true,
            description:
              "All 3 Applied Knowledge papers bundled together in Live Recorded format with 4 months access — save ₹3,000 compared to buying individually.",
            paperCodes: ["BT", "MA", "FA"],
            syllabus: SYLLABUS_KNOWLEDGE,
            durationNote: "Live Recorded • Bundle Discount",
            prices: {
              "Live Recorded": { price: 25000, originalPrice: 28000 },
            },
          },
        ],
      },
      {
        id: "explorer-skills",
        title: "Skills",
        options: [
          {
            id: "pm",
            label: "PM",
            fullTitle: "PM — Performance Management",
            category: "Applied Skills",
            description: PAPER_DETAILS.PM.overview,
            paperCodes: ["PM"],
            syllabus: PAPER_DETAILS.PM.keyTopics,
            durationNote: "60 hrs • 10 weeks / weekends",
            prices: {
              "Live Online": { price: 12500 },
              "Live Recorded": { price: 10000 },
              Offline: { price: 15000 },
            },
          },
          {
            id: "tx",
            label: "TX",
            fullTitle: "TX — Taxation",
            category: "Applied Skills",
            description: PAPER_DETAILS.TX.overview,
            paperCodes: ["TX"],
            syllabus: PAPER_DETAILS.TX.keyTopics,
            durationNote: "60 hrs • 10 weeks / weekends",
            prices: {
              "Live Online": { price: 12500 },
              "Live Recorded": { price: 10000 },
              Offline: { price: 15000 },
            },
          },
          {
            id: "fr",
            label: "FR",
            fullTitle: "FR — Financial Reporting",
            category: "Applied Skills",
            description: PAPER_DETAILS.FR.overview,
            paperCodes: ["FR"],
            syllabus: PAPER_DETAILS.FR.keyTopics,
            durationNote: "60 hrs • 10 weeks / weekends",
            prices: {
              "Live Online": { price: 12500 },
              "Live Recorded": { price: 10000 },
              Offline: { price: 15000 },
            },
          },
          {
            id: "aa",
            label: "AA",
            fullTitle: "AA — Audit & Assurance",
            category: "Applied Skills",
            description: PAPER_DETAILS.AA.overview,
            paperCodes: ["AA"],
            syllabus: PAPER_DETAILS.AA.keyTopics,
            durationNote: "60 hrs • 10 weeks / weekends",
            prices: {
              "Live Online": { price: 12500 },
              "Live Recorded": { price: 10000 },
              Offline: { price: 15000 },
            },
          },
          {
            id: "fm",
            label: "FM",
            fullTitle: "FM — Financial Management",
            category: "Applied Skills",
            description: PAPER_DETAILS.FM.overview,
            paperCodes: ["FM"],
            syllabus: PAPER_DETAILS.FM.keyTopics,
            durationNote: "60 hrs • 10 weeks / weekends",
            prices: {
              "Live Online": { price: 12500 },
              "Live Recorded": { price: 10000 },
              Offline: { price: 15000 },
            },
          },
          {
            id: "skills-bundle",
            label: "Skills (PM + TX + FR + AA + FM)",
            fullTitle: "Skills Level Bundle (PM + TX + FR + AA + FM)",
            category: "Applied Skills Bundle",
            isBundle: true,
            description:
              "All 5 Explorer Applied Skills papers together with major bundle savings across Live Online, Live Recorded, or Offline Chandigarh classes.",
            paperCodes: ["PM", "TX", "FR", "AA", "FM"],
            syllabus: [
              "Performance Management (PM)",
              "Taxation (TX)",
              "Financial Reporting (FR)",
              "Audit & Assurance (AA)",
              "Financial Management (FM)",
            ],
            durationNote: "5 Papers • Bundle Savings up to ₹10,000",
            prices: {
              "Live Online": { price: 55000, originalPrice: 62500 },
              "Live Recorded": { price: 45000, originalPrice: 50000 },
              Offline: { price: 65000, originalPrice: 75000 },
            },
          },
        ],
      },
      {
        id: "explorer-professional-essential",
        title: "Professional – Essential",
        options: [
          {
            id: "sbl",
            label: "SBL",
            fullTitle: "SBL — Strategic Business Leader",
            category: "Strategic Professional – Essential",
            description: PAPER_DETAILS.SBL.overview,
            paperCodes: ["SBL"],
            syllabus: PAPER_DETAILS.SBL.keyTopics,
            durationNote: "80 hrs • 10 weeks / weekends",
            prices: {
              "Live Online": { price: 15000 },
              "Live Recorded": { price: 12500 },
              Offline: { price: 17500 },
            },
          },
          {
            id: "sbr",
            label: "SBR",
            fullTitle: "SBR — Strategic Business Reporting",
            category: "Strategic Professional – Essential",
            description: PAPER_DETAILS.SBR.overview,
            paperCodes: ["SBR"],
            syllabus: PAPER_DETAILS.SBR.keyTopics,
            durationNote: "80 hrs • 10 weeks / weekends",
            prices: {
              "Live Online": { price: 15000 },
              "Live Recorded": { price: 12500 },
              Offline: { price: 17500 },
            },
          },
          {
            id: "professional-bundle",
            label: "Professional (SBL + SBR)",
            fullTitle: "Professional Essential Bundle (SBL + SBR)",
            category: "Strategic Professional Bundle",
            isBundle: true,
            description:
              "Both mandatory Strategic Professional Essential papers together at discounted bundle pricing across all delivery modes.",
            paperCodes: ["SBL", "SBR"],
            syllabus: [
              "Strategic Business Leader (SBL)",
              "Strategic Business Reporting (SBR)",
            ],
            durationNote: "2 Essential Papers • Save up to ₹7,500",
            prices: {
              "Live Online": { price: 25000, originalPrice: 30000 },
              "Live Recorded": { price: 22500, originalPrice: 25000 },
              Offline: { price: 27500, originalPrice: 35000 },
            },
          },
        ],
      },
      {
        id: "explorer-professional-optional",
        title: "Professional – Optional",
        subtitle: "(Choose from the optional papers)",
        options: [
          {
            id: "afm",
            label: "AFM",
            fullTitle: "AFM — Advanced Financial Management",
            category: "Strategic Professional – Optional",
            description: PAPER_DETAILS.AFM.overview,
            paperCodes: ["AFM"],
            syllabus: PAPER_DETAILS.AFM.keyTopics,
            durationNote: "80 hrs • 10 weeks / weekends",
            prices: {
              "Live Online": { price: 15000 },
              "Live Recorded": { price: 12500 },
              Offline: { price: 17500 },
            },
          },
          {
            id: "aaa",
            label: "AAA",
            fullTitle: "AAA — Advanced Audit & Assurance",
            category: "Strategic Professional – Optional",
            description: PAPER_DETAILS.AAA.overview,
            paperCodes: ["AAA"],
            syllabus: PAPER_DETAILS.AAA.keyTopics,
            durationNote: "80 hrs • 10 weeks / weekends",
            prices: {
              "Live Online": { price: 15000 },
              "Live Recorded": { price: 12500 },
              Offline: { price: 17500 },
            },
          },
          {
            id: "atx",
            label: "ATX",
            fullTitle: "ATX — Advanced Taxation",
            category: "Strategic Professional – Optional",
            description: PAPER_DETAILS.ATX.overview,
            paperCodes: ["ATX"],
            syllabus: PAPER_DETAILS.ATX.keyTopics,
            durationNote: "80 hrs • 10 weeks / weekends",
            prices: {
              "Live Online": { price: 15000 },
              "Live Recorded": { price: 12500 },
              Offline: { price: 17500 },
            },
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Can I enroll in a single paper?",
        answer:
          "Yes — Explorer lets you choose individual papers or discounted level bundles.",
      },
      {
        question: "How long do I have access?",
        answer: "You receive 4 months of course & LMS access per paper opted.",
      },
      {
        question: "What modes are available for Knowledge papers?",
        answer:
          "Applied Knowledge papers (BT, MA, FA) and the Knowledge Bundle are offered in Live Recorded mode.",
      },
    ],
    testimonials: [],
  },
  {
    slug: "ca-foundation",
    aliases: ["ca-foundation"],
    name: "CA Foundation",
    shortName: "CA Foundation",
    badge: "Online Batch • ICAI",
    tagline: "CA Foundation – April 2026 Online Batch",
    iconKey: "landmark",
    overview:
      "Comprehensive CA Foundation live online preparation covering Accounting, Business Laws, Quantitative Aptitude, and Economics. Structured 2-hour sessions designed for first-time CA Foundation students with strong conceptual clarity and practice.",
    deliveryModes: ["Online"],
    deliveryModeLabel: "Online",
    batchNote: "April 2026 Online Batch • 2 Hours per Session",
    durationSummary: "2 hrs/session • 4 Papers",
    highlights: [
      "All 4 ICAI CA Foundation papers covered",
      "Structured MWF & TTS weekly timetable (Sunday OFF for revision)",
      "Concept + practice sessions led by experienced CA faculty",
      "Taught by CA Preity Nagi & CA Shruti Suneja",
    ],
    syllabusHeadingDefault: "Complete CA Foundation Syllabus",
    defaultSyllabus: [
      "Accounting (Paper 1)",
      "Business Laws (Paper 2)",
      "Quantitative Aptitude (Paper 3)",
      "Business Economics (Paper 4)",
    ],
    isTiered: false,
    optionGroups: [
      {
        id: "ca-foundation-full",
        title: "Full Batch",
        options: [
          {
            id: "ca-foundation-all",
            label: "Complete CA Foundation (4 Papers)",
            fullTitle: "CA Foundation — April 2026 Online Batch (All 4 Papers)",
            category: "CA Foundation",
            isBundle: true,
            description:
              "Complete live online coaching for all 4 ICAI CA Foundation papers: Accounting, Business Laws, Quantitative Aptitude, and Business Economics.",
            paperCodes: ["CA_ACC", "CA_LAW", "CA_QA", "CA_ECON"],
            syllabus: [
              "Accounting (MWF 05:00 – 07:00 PM)",
              "Business Laws (MWF 07:00 – 09:00 PM)",
              "Quantitative Aptitude (TTS 05:00 – 07:00 PM)",
              "Business Economics (TTS 07:00 – 09:00 PM)",
            ],
            durationNote: "2 hrs/session • Mon–Sat",
            prices: {
              Online: { price: 25000 },
            },
          },
        ],
      },
    ],
    faqs: [
      {
        question: "What is the session duration?",
        answer: "Each live online session is 2 hours long.",
      },
      {
        question: "Which papers are included in ₹25,000?",
        answer:
          "All 4 papers: Accounting, Business Laws, Quantitative Aptitude, and Economics.",
      },
    ],
    testimonials: [],
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function getCoursePricingConfig(slug?: string | null): CoursePricingConfig | null {
  if (!slug) return null;
  const normalized = slug.toLowerCase().trim();
  return (
    COURSE_PRICING_CONFIGS.find(
      (cfg) =>
        cfg.slug === normalized ||
        cfg.aliases.includes(normalized) ||
        normalized.startsWith(cfg.slug)
    ) ?? null
  );
}

export function getConfigPriceBounds(config: CoursePricingConfig): {
  min: number;
  max: number;
} {
  let min = Infinity;
  let max = 0;
  for (const group of config.optionGroups) {
    for (const opt of group.options) {
      for (const entry of Object.values(opt.prices)) {
        if (!entry) continue;
        if (entry.price < min) min = entry.price;
        if (entry.price > max) max = entry.price;
      }
    }
  }
  return {
    min: Number.isFinite(min) ? min : 0,
    max,
  };
}

export function getPriceRangeLabel(slug?: string | null): string | null {
  const cfg = getCoursePricingConfig(slug);
  if (!cfg) return null;
  const { min, max } = getConfigPriceBounds(cfg);
  if (min === 0 && max === 0) return null;
  if (min === max) return formatINR(min);
  return `${formatINR(min)} – ${formatINR(max)}`;
}

export function getSavings(entry?: PriceEntry | null): number {
  if (!entry || !entry.originalPrice || entry.originalPrice <= entry.price) return 0;
  return entry.originalPrice - entry.price;
}

export function getAllOptions(config: CoursePricingConfig): ProgramOption[] {
  return config.optionGroups.flatMap((g) => g.options);
}
