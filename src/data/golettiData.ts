export type TabId = 'home' | 'about' | 'services' | 'portfolio' | 'contact';

export type ServiceCategory =
  | 'All'
  | 'Audit & Assurance'
  | 'Governance & Risk'
  | 'Training & Advisory'
  | 'Specialist Systems';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: Exclude<ServiceCategory, 'All'>;
  spreadIndex: number; // 1-based content spread in the interactive book
  summary: string;
  overview: string;
  deliverables: string[];
  standards: string[];
  targetClients: string;
}

export interface BookSpread {
  id: string;
  label: string;
  chapterTitle: string;
  leftServiceId?: string;
  rightServiceId?: string;
  isTableOfContents?: boolean;
}

export interface CareerRole {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface PortfolioClient {
  id: string;
  name: string;
  region: 'Namibia' | 'Netherlands' | 'South Africa';
  sector:
    | 'Banking & Finance'
    | 'Energy & Resources'
    | 'Public & Education'
    | 'Infrastructure & Corporate';
  engagementType: string;
  context: string;
  scope: string[];
}

export interface CertificationTrack {
  id: 'CISA' | 'CISM' | 'CRISC' | 'AAIA' | 'IAP';
  name: string;
  fullName: string;
  accentHex: string;
  audience: string;
  focusSummary: string;
  domains: string[];
}

export interface Referee {
  name: string;
  role: string;
  department: string;
  organization: string;
}

export const ASSETS = {
  logo: '/assets/aistudio/goletti_logo_36815f46.png',
  portrait: '/assets/aistudio/IMG_0859_9a96dbaa.JPG',
  brochure: '/assets/aistudio/Goletti_Investments__1___1__ef5581fb.png',
};

export const COMPANY_INFO = {
  name: 'Goletti Investments',
  tagline: 'Grow your IS infrastructure with confidence and ensure digital transformation.',
  mandate:
    'We provide independent assurance of information systems and artificial intelligence deployment.',
  founderName: 'Andreas Onesmus',
  founderCredentials: 'CISA, CRISC',
  founderRole: 'Principal · Information Systems Auditor & Advisory Lead',
  phone: '+264 81 677 4741',
  email: 'andreas.onesmus@gmail.com',
  addressLine1: 'Woodpecker Court, Unit 24',
  addressLine2: 'Long Island Street, Windhoek, Namibia',
  domainDisplay: 'www.golettiinvestments.com',
  legalName: 'Goletti Investment CC',
  registrationNo: 'CC/2020/02231',
  dateRegistered: '03 June 2020',
  registrationStatus: 'Registered',
  boStatus: 'BO Compliant',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'is-audit',
    number: '01',
    title: 'Information Systems Audit',
    shortTitle: 'IS Audit',
    category: 'Audit & Assurance',
    spreadIndex: 1,
    summary:
      'Risk-based examination of IT general controls, automated application controls, and critical core infrastructure.',
    overview:
      'Comprehensive evaluation of business-critical systems, databases, interfaces, and IT operations to verify integrity, availability, confidentiality, and alignment with financial audit reliance.',
    deliverables: [
      'Risk-based IS audit planning & scoping (RAIT assessment)',
      'Design, implementation & operating effectiveness testing',
      'IT General Controls (ITGC) & automated application control reviews',
      'Actionable management letters & remediation tracking',
    ],
    standards: ['ISACA ITAF', 'COBIT 2019', 'IIA Standards'],
    targetClients: 'Banks, Pension Funds, Utilities, Listed Groups',
  },
  {
    id: 'cyber-audit',
    number: '02',
    title: 'Cyber Security Audit',
    shortTitle: 'Cyber Security',
    category: 'Audit & Assurance',
    spreadIndex: 1,
    summary:
      'Independent vulnerability review of infrastructure, access controls, policies, and threat-resilience safeguards.',
    overview:
      'Structured review of technical and procedural defenses protecting institutional data, privileged access, network boundaries, and customer-facing digital platforms against emerging threats.',
    deliverables: [
      'Cyber security posture & policy compliance assessment',
      'Privileged access & identity management control testing',
      'Third-party & perimeter vulnerability governance review',
      'Board-ready risk prioritization & hardening roadmap',
    ],
    standards: ['ISO/IEC 27001', 'NIST CSF', 'COBIT 2019'],
    targetClients: 'Financial Services, Telecoms, Enterprise Operations',
  },
  {
    id: 'it-governance',
    number: '03',
    title: 'IT Governance Review',
    shortTitle: 'IT Governance',
    category: 'Governance & Risk',
    spreadIndex: 2,
    summary:
      'Aligning technology investments, oversight committees, policies, and risk appetite with executive strategy.',
    overview:
      'Evaluation of how leadership directs and monitors information technology—ensuring clear accountability, measurable value delivery, regulatory adherence, and disciplined risk escalation.',
    deliverables: [
      'IT steering committee & charter effectiveness review',
      'Policy framework, standards & regulatory alignment audit',
      'Enterprise IT risk register & KRI governance validation',
      'Executive reporting translation for board oversight',
    ],
    standards: ['COBIT 2019', 'King IV Principles', 'ISO 38500'],
    targetClients: 'Boards, Audit Committees, Executive Leadership',
  },
  {
    id: 'internal-audit',
    number: '04',
    title: 'Independent Internal Audit',
    shortTitle: 'Internal Audit',
    category: 'Audit & Assurance',
    spreadIndex: 2,
    summary:
      'Objective assurance and consulting across technology, operations, credit mandates, and financial services controls.',
    overview:
      'Co-sourced or standalone internal audit execution designed to strengthen operational discipline, uncover control loopholes early, and deliver independent reporting to Audit & Risk Committees.',
    deliverables: [
      'Annual risk-based internal audit plan development',
      'Substantive testing & control reviews across branch networks',
      'Reconciliation assessments & credit mandate compliance',
      'Post-audit follow-up to minimize repeat findings',
    ],
    standards: ['IIA Global Standards', 'FSI Internal Control Frameworks'],
    targetClients: 'Holdings, Banking Networks, Public Institutions',
  },
  {
    id: 'it-pm',
    number: '05',
    title: 'IT Project Management',
    shortTitle: 'IT Project Mgmt',
    category: 'Governance & Risk',
    spreadIndex: 3,
    summary:
      'Structured delivery assurance, resource coordination, and milestone governance for system upgrades and transformations.',
    overview:
      'Hands-on planning, vendor coordination, budget oversight, and risk tracking for complex ERP implementations, core platform upgrades, and enterprise digital initiatives.',
    deliverables: [
      'Engagement charters, scope baselines & budget tracking',
      'Resource allocation, timeline & milestone governance',
      'System upgrade readiness & cutover assurance reviews',
      'Stakeholder communication & executive progress reporting',
    ],
    standards: ['PMI Principles', 'COBIT BAI Domain', 'Agile Governance'],
    targetClients: 'Transformation Programs, CIO Offices, System Integrators',
  },
  {
    id: 'ai-assurance',
    number: '06',
    title: 'AI Deployment Assurance',
    shortTitle: 'AI Assurance',
    category: 'Governance & Risk',
    spreadIndex: 3,
    summary:
      'Independent governance and control assurance for responsible artificial intelligence adoption and model oversight.',
    overview:
      'As organizations adopt AI workflows and automated decision systems, Goletti Investments evaluates model governance, data integrity, security boundaries, human oversight, and operational risk.',
    deliverables: [
      'AI readiness, use-case risk & control framework reviews',
      'Data pipeline integrity & access boundary validation',
      'Human-in-the-loop oversight & accountability assessment',
      'Vendor AI compliance & policy alignment reviews',
    ],
    standards: ['ISACA AAIA Principles', 'COBIT 2019', 'ISO/IEC 42001'],
    targetClients: 'Digital-First Enterprises, Regulated Institutions',
  },
  {
    id: 'isaca-prep',
    number: '07',
    title: 'ISACA Certification Prep',
    shortTitle: 'ISACA Prep',
    category: 'Training & Advisory',
    spreadIndex: 4,
    summary:
      'Structured coaching and exam preparation for CISA, CISM, CRISC, and AAIA credentials led by certified practitioners.',
    overview:
      'Practical, exam-focused preparation blending official domain theory with real-world audit, governance, cybersecurity, and risk advisory scenarios drawn from Big Four and banking practice.',
    deliverables: [
      'Guided syllabus coverage for CISA, CISM, CRISC & AAIA',
      'Domain-weighted practice reviews & exam strategy workshops',
      'Real-world case walkthroughs linking controls to exam logic',
      'Cohort mentoring for corporate internal audit & IT teams',
    ],
    standards: ['CISA', 'CISM', 'CRISC', 'AAIA', 'IAP'],
    targetClients: 'Aspiring Auditors, Risk Officers, Corporate Teams',
  },
  {
    id: 'sap-advisory',
    number: '08',
    title: 'SAP & ERP Controls Advisory',
    shortTitle: 'SAP & ERP',
    category: 'Specialist Systems',
    spreadIndex: 4,
    summary:
      'Specialized assurance across SAP Basis, SD, MM, Projects, and HCM configurations, roles, and automated controls.',
    overview:
      'Combining certified SAP fundamentals with multi-sector IT audit experience to review segregation of duties, transport management, master-data controls, and end-to-end ERP integrity.',
    deliverables: [
      'SAP SD, MM, Projects & HCM business process control reviews',
      'SAP Basis security, user access & change control audits',
      'Segregation of Duties (SoD) conflict identification',
      'Pre-implementation & upgrade controls validation',
    ],
    standards: ['SAP Certified Fundamentals', 'ITGC / ITAC Frameworks'],
    targetClients: 'Manufacturing, Mining, Utilities, Large Enterprises',
  },
  {
    id: 'fraud-risk',
    number: '09',
    title: 'Digital Fraud & Forensics',
    shortTitle: 'Fraud & Forensics',
    category: 'Specialist Systems',
    spreadIndex: 5,
    summary:
      'Cards and digital channel fraud risk assessment, transaction monitoring governance, and forensic audit support.',
    overview:
      'Grounded in banking supervision of card and digital payment channels, we assess fraud detection controls, investigate anomalies, and build proactive cardholder and staff risk awareness.',
    deliverables: [
      'Card & digital payment channel risk assessments',
      'Fraud monitoring control design & regulatory reporting reviews',
      'Forensic investigation support & anomaly analysis',
      'Targeted digital fraud awareness training for teams',
    ],
    standards: ['VISA Fraud Principles', 'Banking Regulatory Guidelines'],
    targetClients: 'Banks, Payment Switches, Fintech & Digital Platforms',
  },
  {
    id: 'data-procurement',
    number: '10',
    title: 'Data Analytics & IT Procurement',
    shortTitle: 'Analytics & Procurement',
    category: 'Training & Advisory',
    spreadIndex: 5,
    summary:
      'SQL-driven audit analytics, automated reporting insight, and independent IT equipment procurement advisory.',
    overview:
      'Enhancing assurance precision through structured data interrogation and SQL reporting while helping organizations make defensible, value-aligned technology and hardware procurement decisions.',
    deliverables: [
      'SQL-based data extraction, anomaly testing & audit reporting',
      'Continuous control monitoring metric design',
      'IT equipment specification, vendor evaluation & procurement review',
      'Value-for-money & contract compliance assessments',
    ],
    standards: ['Data Analytics Assurance', 'Procurement Governance'],
    targetClients: 'Operations Teams, Procurement Committees, Finance',
  },
];

export const BOOK_SPREADS: BookSpread[] = [
  {
    id: 'toc',
    label: 'Index',
    chapterTitle: 'Executive Mandate & Table of Contents',
    isTableOfContents: true,
  },
  {
    id: 'spread-1',
    label: '01–02',
    chapterTitle: 'Core Assurance & Cyber Security',
    leftServiceId: 'is-audit',
    rightServiceId: 'cyber-audit',
  },
  {
    id: 'spread-2',
    label: '03–04',
    chapterTitle: 'Governance & Internal Audit',
    leftServiceId: 'it-governance',
    rightServiceId: 'internal-audit',
  },
  {
    id: 'spread-3',
    label: '05–06',
    chapterTitle: 'Project Delivery & AI Assurance',
    leftServiceId: 'it-pm',
    rightServiceId: 'ai-assurance',
  },
  {
    id: 'spread-4',
    label: '07–08',
    chapterTitle: 'ISACA Prep & SAP Systems',
    leftServiceId: 'isaca-prep',
    rightServiceId: 'sap-advisory',
  },
  {
    id: 'spread-5',
    label: '09–10',
    chapterTitle: 'Digital Fraud & Analytics',
    leftServiceId: 'fraud-risk',
    rightServiceId: 'data-procurement',
  },
];

export const CERTIFICATION_TRACKS: CertificationTrack[] = [
  {
    id: 'CISA',
    name: 'CISA',
    fullName: 'Certified Information Systems Auditor',
    accentHex: '#b91c1c',
    audience: 'IS auditors, assurance professionals, and IT compliance specialists',
    focusSummary:
      'Master audit execution, IT governance, systems acquisition, resilience, and asset protection.',
    domains: [
      'Information Systems Auditing Process',
      'Governance and Management of IT',
      'Information Systems Acquisition, Development & Implementation',
      'Information Systems Operations and Business Resilience',
      'Protection of Information Assets',
    ],
  },
  {
    id: 'CISM',
    name: 'CISM',
    fullName: 'Certified Information Security Manager',
    accentHex: '#15803d',
    audience: 'Information security managers, aspiring CISOs, and security advisors',
    focusSummary:
      'Translate security risk, program design, and incident response into business leadership.',
    domains: [
      'Information Security Governance',
      'Information Security Risk Management',
      'Information Security Program Development & Management',
      'Incident Management',
    ],
  },
  {
    id: 'CRISC',
    name: 'CRISC',
    fullName: 'Certified in Risk and Information Systems Control',
    accentHex: '#b45309',
    audience: 'IT risk professionals, control owners, and enterprise risk leaders',
    focusSummary:
      'Build practical mastery across IT risk identification, control design, monitoring, and reporting.',
    domains: [
      'Governance',
      'IT Risk Assessment',
      'Risk Response and Reporting',
      'Information Technology and Security',
    ],
  },
  {
    id: 'AAIA',
    name: 'AAIA',
    fullName: 'Advanced in AI Audit',
    accentHex: '#be123c',
    audience: 'Experienced auditors overseeing enterprise artificial intelligence adoption',
    focusSummary:
      'Prepare to evaluate AI governance, model risk, data controls, and ethical deployment frameworks.',
    domains: [
      'AI Governance & Risk Management',
      'AI Model Lifecycle & Data Integrity',
      'AI Security, Privacy & Resilience Controls',
      'Assurance Reporting on Automated Decision Systems',
    ],
  },
  {
    id: 'IAP',
    name: 'IAP',
    fullName: 'Internal Audit Practitioner',
    accentHex: '#0f766e',
    audience: 'Emerging internal auditors and cross-functional assurance specialists',
    focusSummary:
      'Foundational readiness aligned with internal audit standards, governance, and risk fundamentals.',
    domains: [
      'Internal Audit Basics & Mandatory Guidance',
      'Governance, Risk Management & Internal Control',
      'Engagement Planning & Fieldwork Execution',
      'Communicating Results & Follow-Up',
    ],
  },
];

export const CAREER_TIMELINE: CareerRole[] = [
  {
    id: 'gipf',
    period: '2025 – Present',
    role: 'Information Systems Auditor',
    organization: 'GIPF',
    location: 'Namibia',
    summary:
      'Leading risk-based information systems audits, system assessments, forensic support, and controls advisory within the pension fund’s internal audit function.',
    highlights: [
      'Plan and execute risk-based IS audits aligned with the annual internal audit plan.',
      'Develop comprehensive audit approaches alongside the Manager Internal Audit.',
      'Conduct IS systems assessments, upgrade reviews, and forensic investigation support.',
      'Advise on internal controls, risk management processes, and audit scheduling priorities.',
    ],
  },
  {
    id: 'standard-bank',
    period: '2024 – 2025',
    role: 'Tech & Ops Audit Manager',
    organization: 'Standard Bank Namibia',
    location: 'Namibia',
    summary:
      'Delivered independent, objective assurance and consulting across banking IT infrastructure, operational controls, regulatory compliance, and security governance.',
    highlights: [
      'Examined IT infrastructures, policies, and operations to surface vulnerabilities and threats.',
      'Prioritized IT risk assessments and mitigation strategies protecting critical banking assets.',
      'Evaluated internal controls safeguarding customer data and preventing unauthorized access.',
      'Served on the SBN IT Management Committee, translating technical risk for executives.',
    ],
  },
  {
    id: 'bank-windhoek-mas',
    period: '2023 – 2024',
    role: 'Management Assurance Auditor',
    organization: 'Bank Windhoek Holdings',
    location: 'Namibia (National Branches)',
    summary:
      'Planned, executed, and supervised assurance reviews across banking operations and regional branches.',
    highlights: [
      'Drafted engagement letters, scoped resource needs, and led audit planning.',
      'Reviewed credit mandates, reconciliation assessments, staff records, and RCA reports.',
      'Executed substantive and control testing across Nkurenkuru, Ondangwa, Oshakati, Eenhana, Omuthiya, Rehoboth, Mariental, and Uutapi branches.',
      'Compiled detailed management reports and discussed remediation actions directly with leaders.',
    ],
  },
  {
    id: 'bank-windhoek-fraud',
    period: '2021 – 2023',
    role: 'Supervisor, Cards & Digital Channels Fraud and Risk Management',
    organization: 'Bank Windhoek Holdings (Capricorn Group)',
    location: 'Namibia',
    summary:
      'Oversaw proactive and reactive digital channel transaction monitoring, fraud investigation, and payment risk education across the group.',
    highlights: [
      'Monitored digital channel transactions and assessed risks across new and existing products.',
      'Investigated emerging card and digital payment fraud trends, regulations, and technologies.',
      'Reported fraud metrics periodically to management and regulators, reviewing disputed claims.',
      'Delivered fraud-awareness training for staff and safe payment education for cardholders.',
    ],
  },
  {
    id: 'isaca-board',
    period: '2019 – 2021',
    role: 'Secretary of the Board',
    organization: 'ISACA Windhoek Chapter',
    location: 'Namibia',
    summary:
      'Supported board governance, chapter strategy, compliance with bylaws, and membership growth.',
    highlights: [
      'Recorded official board meeting minutes and oversaw conference and event administration.',
      'Coordinated chapter strategy while ensuring board actions complied with legal bylaws.',
      'Actively expanded chapter membership and member engagement across the profession.',
    ],
  },
  {
    id: 'deloitte-mgr',
    period: '2019 – 2021',
    role: 'IT Audit Manager – Risk Advisory',
    organization: 'Deloitte Namibia, South Africa & Netherlands',
    location: 'Multi-Region',
    summary:
      'Managed cross-border IT audit engagements, advisory proposals, budgets, and control assurance teams serving blue-chip banks, corporates, and public institutions.',
    highlights: [
      'Prepared IT audit and advisory proposals, realistic budgets, and resource plans.',
      'Tested IT General Controls and Automated Controls across complex enterprise environments.',
      'Led engagements spanning Namibia, South Africa (Cartrack), and the Netherlands (KLM, MUFG Bank, Wavin, VolkerWessels, and more).',
      'Aligned control deficiencies and remediation timelines with management and financial audit teams.',
    ],
  },
  {
    id: 'deloitte-snr',
    period: '2017 – 2019',
    role: 'Senior IT Auditor – Risk Advisory',
    organization: 'Deloitte Namibia',
    location: 'Namibia',
    summary:
      'Led audit fieldwork, RAIT risk planning, deficiency reporting, and junior team coaching under firm quality standards.',
    highlights: [
      'Conducted process walkthroughs to identify key applications and risks arising from IT.',
      'Executed design and operating effectiveness testing for ITGC and automated controls.',
      'Supervised, coached, and reviewed workpapers prepared by junior audit team members.',
      'Authored management letters and coordinated control reliance with financial auditors.',
    ],
  },
];

export const EDUCATION = [
  {
    institution: 'Namibia University of Science & Technology (NUST)',
    degree: 'Master of Business Informatics (Candidate)',
    period: '2022 – 2026',
    level: 'NQF Level 9',
  },
  {
    institution: 'Namibia University of Science & Technology (NUST)',
    degree: 'Honours Degree, Web Informatics',
    period: '2017',
    level: 'NQF Level 8',
  },
  {
    institution: 'Polytechnic of Namibia',
    degree: 'B.Tech in Software Engineering',
    period: '2015',
    level: 'NQF Level 7',
  },
];

export const CREDENTIALS_LIST = [
  { title: 'CISA', detail: 'Certified Information Systems Auditor' },
  { title: 'CRISC', detail: 'Certified in Risk & Information Systems Control' },
  { title: 'COBIT 2019', detail: 'Foundation Certification' },
  { title: 'SAP Fundamentals', detail: 'ES Fundamentals of SAP, Certified (2017)' },
  { title: 'Cyber Security', detail: 'Cyber Security Certificate' },
  { title: 'VISA Fraud', detail: 'Introduction to Fraud Certification' },
  { title: 'IIA Member', detail: 'Institute of Internal Auditors' },
  { title: 'CIA (Pending)', detail: 'Certified Internal Auditor Candidate' },
];

export const REFEREES: Referee[] = [
  {
    name: 'Mrs. Katrina Iipito',
    role: 'Manager, IT Audit',
    department: 'Risk Advisory',
    organization: 'Deloitte & Touche',
  },
  {
    name: 'Brown Kawana',
    role: 'Manager, Data Analytics',
    department: 'Risk Advisory',
    organization: 'Deloitte & Touche',
  },
  {
    name: 'Mrs. Rosy Titus',
    role: 'Manager, MAS',
    department: 'Management Assurance Services',
    organization: 'Bank Windhoek',
  },
  {
    name: 'Mr. Phillip Phillipus',
    role: 'Manager, Forensics',
    department: 'Forensics Department',
    organization: 'Bank Windhoek',
  },
  {
    name: 'Ms. Paulina Iiyambo',
    role: 'Senior Tech & Ops Manager',
    department: 'Technology & Operations',
    organization: 'Standard Bank Namibia',
  },
];

export const PORTFOLIO_CLIENTS: PortfolioClient[] = [
  // Namibia - Banking & Finance
  {
    id: 'bank-of-namibia',
    name: 'Bank of Namibia',
    region: 'Namibia',
    sector: 'Banking & Finance',
    engagementType: 'IT Risk Advisory & Assurance',
    context: 'Central banking environment requiring rigorous IT governance, controls integrity, and regulatory discipline.',
    scope: ['IT General Controls Testing', 'Automated Controls Review', 'Risk Advisory Reporting'],
  },
  {
    id: 'firstrand',
    name: 'FirstRand Namibia',
    region: 'Namibia',
    sector: 'Banking & Finance',
    engagementType: 'Financial Services IT Audit',
    context: 'Multi-entity banking group engagement supporting financial audit reliance and core systems assurance.',
    scope: ['ITGC & Application Controls', 'RAIT Scoping & Planning', 'Control Deficiency Remediation'],
  },
  {
    id: 'nedbank',
    name: 'Nedbank Namibia',
    region: 'Namibia',
    sector: 'Banking & Finance',
    engagementType: 'IT Audit & Control Testing',
    context: 'Assurance over core banking technology platforms, user access governance, and change controls.',
    scope: ['Operating Effectiveness Testing', 'Financial Audit Coordination', 'Management Letter Reporting'],
  },
  {
    id: 'standard-bank',
    name: 'Standard Bank Namibia',
    region: 'Namibia',
    sector: 'Banking & Finance',
    engagementType: 'Tech & Ops Audit Leadership',
    context: 'Direct leadership experience managing independent technology and operations assurance and IT committee input.',
    scope: ['IT Infrastructure & Policy Reviews', 'Cyber Vulnerability Risk Assessment', 'Executive Stakeholder Reporting'],
  },
  {
    id: 'bank-windhoek',
    name: 'Bank Windhoek Holdings',
    region: 'Namibia',
    sector: 'Banking & Finance',
    engagementType: 'Management Assurance & Digital Fraud',
    context: 'National branch assurance reviews and Capricorn Group card & digital channel fraud risk supervision.',
    scope: ['Branch Control & Credit Mandate Testing', 'Digital Channel Fraud Monitoring', 'Regulatory Risk Reporting'],
  },
  {
    id: 'gipf',
    name: 'GIPF',
    region: 'Namibia',
    sector: 'Banking & Finance',
    engagementType: 'Information Systems Audit',
    context: 'Government Institutions Pension Fund assurance encompassing risk-based IS audits and upgrade assessments.',
    scope: ['Annual IS Audit Planning', 'IS Systems Assessments & Upgrades', 'Forensic & Controls Advisory'],
  },
  {
    id: 'namclear',
    name: 'Namclear',
    region: 'Namibia',
    sector: 'Banking & Finance',
    engagementType: 'Payment Infrastructure Assurance',
    context: 'National clearing and settlement system environment demanding high availability and strict access controls.',
    scope: ['IT General Controls Review', 'Automated Process Assurance', 'Control Documentation & Follow-Up'],
  },
  // Namibia - Energy & Resources
  {
    id: 'nampower',
    name: 'NamPower',
    region: 'Namibia',
    sector: 'Energy & Resources',
    engagementType: 'Enterprise IT Audit',
    context: 'National power utility engagement evaluating core ERP and enterprise technology control environments.',
    scope: ['Enterprise Application Controls', 'Risk Arising from IT (RAIT)', 'Deficiency Mitigation Planning'],
  },
  {
    id: 'de-beers',
    name: 'De Beers Marine',
    region: 'Namibia',
    sector: 'Energy & Resources',
    engagementType: 'Risk Advisory & IT Assurance',
    context: 'Complex industrial and marine mining operations supported by integrated corporate systems.',
    scope: ['ITGC Design & Testing', 'Change & Access Governance', 'Audit Quality Documentation'],
  },
  {
    id: 'ndc',
    name: 'Namibia Diamond Corporation',
    region: 'Namibia',
    sector: 'Energy & Resources',
    engagementType: 'Information Systems Controls',
    context: 'Resource-sector assurance verifying systems integrity supporting financial and operational reporting.',
    scope: ['IT Controls Evaluation', 'Automated Controls Testing', 'Management Remediation Alignment'],
  },
  // Namibia - Public & Education
  {
    id: 'nta',
    name: 'Namibia Training Authority',
    region: 'Namibia',
    sector: 'Public & Education',
    engagementType: 'IT Governance & Audit',
    context: 'National vocational education regulator requiring reliable systems governance and compliance controls.',
    scope: ['Process & Application Mapping', 'IT General Controls Review', 'Audit Findings Reporting'],
  },
  {
    id: 'unam',
    name: 'UNAM',
    region: 'Namibia',
    sector: 'Public & Education',
    engagementType: 'University IS Assurance',
    context: 'University of Namibia engagement assessing academic and administrative information systems controls.',
    scope: ['System Controls Testing', 'Access & Change Management', 'Executive Assurance Letters'],
  },
  // Namibia - Infrastructure & Corporate
  {
    id: 'telecom',
    name: 'Telecom Namibia',
    region: 'Namibia',
    sector: 'Infrastructure & Corporate',
    engagementType: 'Telecommunications IT Audit',
    context: 'National telecommunications carrier requiring assurance over interconnected billing and operational IT.',
    scope: ['Core Infrastructure Controls', 'Automated Interface Testing', 'Risk Prioritization & Follow-Up'],
  },
  {
    id: 'ol-group',
    name: 'Ohlthaver & List Group',
    region: 'Namibia',
    sector: 'Infrastructure & Corporate',
    engagementType: 'Diversified Group IT Audit',
    context: 'Multi-industry Namibian conglomerate operating enterprise ERP and operational platforms.',
    scope: ['Group ITGC Reviews', 'Business Process IT Alignment', 'Financial Audit Reliance Support'],
  },
  {
    id: 'wecke-voigts',
    name: 'Wecke & Voigts Group',
    region: 'Namibia',
    sector: 'Infrastructure & Corporate',
    engagementType: 'Commercial Systems Assurance',
    context: 'Established diversified group supported by retail, commercial, and financial technology environments.',
    scope: ['Application Control Testing', 'IT Risk Identification', 'Remediation Action Tracking'],
  },
  // Netherlands
  {
    id: 'klm',
    name: 'KLM',
    region: 'Netherlands',
    sector: 'Infrastructure & Corporate',
    engagementType: 'International IT Audit Engagement',
    context: 'Deloitte Netherlands cross-border risk advisory engagement within global aviation operations.',
    scope: ['IT General Controls Testing', 'International Quality Standards', 'Financial Audit Coordination'],
  },
  {
    id: 'mufg',
    name: 'MUFG Bank',
    region: 'Netherlands',
    sector: 'Banking & Finance',
    engagementType: 'Global Banking IT Assurance',
    context: 'European financial services engagement testing design and effectiveness of regulated IT controls.',
    scope: ['Automated Controls Verification', 'ITGC Compliance Review', 'Structured Workpaper Documentation'],
  },
  {
    id: 'bdr-thermea',
    name: 'BDR Thermea Group B.V.',
    region: 'Netherlands',
    sector: 'Energy & Resources',
    engagementType: 'Enterprise Risk Advisory',
    context: 'Cross-border engagement supporting European thermal technology and manufacturing operations.',
    scope: ['Key Application Scoping', 'IT Risk & Controls Testing', 'Deficiency Reporting'],
  },
  {
    id: 'volkerwessels',
    name: 'VolkerWessels',
    region: 'Netherlands',
    sector: 'Infrastructure & Corporate',
    engagementType: 'Construction & Infrastructure IT Audit',
    context: 'Major European construction and infrastructure group engagement executed with Deloitte Netherlands.',
    scope: ['Process & System Control Testing', 'Quality Control Documentation', 'Management Alignment'],
  },
  {
    id: 'intergamma',
    name: 'Intergamma',
    region: 'Netherlands',
    sector: 'Infrastructure & Corporate',
    engagementType: 'Retail Systems Assurance',
    context: 'Dutch retail organization engagement focused on IT controls underpinning financial reporting.',
    scope: ['ITGC & Automated Testing', 'Access Control Assessment', 'Remediation Follow-Up'],
  },
  {
    id: 'wavin',
    name: 'Wavin',
    region: 'Netherlands',
    sector: 'Infrastructure & Corporate',
    engagementType: 'Manufacturing IT Controls',
    context: 'European industrial solutions provider audited against international risk advisory standards.',
    scope: ['Enterprise Control Evaluation', 'Audit Planning & Execution', 'Reporting to Audit Teams'],
  },
  {
    id: 'cims-nl',
    name: 'CIMS NL',
    region: 'Netherlands',
    sector: 'Infrastructure & Corporate',
    engagementType: 'Cross-Border Risk Advisory',
    context: 'Netherlands advisory engagement delivering objective systems control assessment and documentation.',
    scope: ['RAIT Risk Assessment', 'Design & Operating Testing', 'Control Assurance Reporting'],
  },
  // South Africa
  {
    id: 'cartrack',
    name: 'Cartrack',
    region: 'South Africa',
    sector: 'Infrastructure & Corporate',
    engagementType: 'Technology & Mobility IT Audit',
    context: 'Deloitte South Africa risk advisory engagement assessing controls within a high-scale telematics business.',
    scope: ['Core Platform Control Review', 'Automated Control Assurance', 'Deficiency Remediation Guidance'],
  },
];
