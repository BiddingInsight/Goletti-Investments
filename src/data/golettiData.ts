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

export interface ReferenceLetter {
  id: string;
  category: 'Audit & Advisory' | 'Engineering & Academic';
  organization: string;
  location: string;
  date: string;
  documentType: string;
  signatory: string;
  signatoryRole: string;
  summary: string;
  highlights: string[];
  fileNote?: string;
}

export const ASSETS = {
  logo: '/assets/aistudio/goletti_logo_36815f46.png',
  portrait: '/assets/aistudio/IMG_0859_9a96dbaa.JPG',
  brochure: '/assets/aistudio/Goletti_Investments__1___1__ef5581fb.png',
};

export const MAGAZINE_IMAGES = {
  serverAudit: '/src/assets/images/mag_server_audit_1797834650729.jpg',
  cyberShield: '/src/assets/images/mag_cyber_shield_1797834651888.jpg',
  aiGovernance: '/src/assets/images/mag_ai_governance_1797834650654.jpg',
  boardroomTech: '/src/assets/images/mag_boardroom_tech_1797834652846.jpg',
  sapAnalytics: '/src/assets/images/mag_sap_analytics_1797834651803.jpg',
  digitalFraud: '/src/assets/images/mag_digital_fraud_1797834652328.jpg',
};

export const SERVICE_VISUALS: Record<
  string,
  { src: string; figure: string; caption: string; alt: string }
> = {
  'is-audit': {
    src: MAGAZINE_IMAGES.serverAudit,
    figure: 'FIG. 01',
    caption: 'Core data-center infrastructure & ITGC control architecture.',
    alt: 'Enterprise data center server corridor lit in cerulean blue and gold',
  },
  'cyber-audit': {
    src: MAGAZINE_IMAGES.cyberShield,
    figure: 'FIG. 02',
    caption: 'Perimeter defense & network topology monitoring review.',
    alt: 'Cybersecurity workstation displaying network node topology',
  },
  'it-governance': {
    src: MAGAZINE_IMAGES.boardroomTech,
    figure: 'FIG. 03',
    caption: 'Aligning executive oversight, charters, and IT strategy.',
    alt: 'Sunlit modern glass boardroom with laptops for IT governance',
  },
  'internal-audit': {
    src: MAGAZINE_IMAGES.sapAnalytics,
    figure: 'FIG. 04',
    caption: 'Independent testing, reporting, and remediation discipline.',
    alt: 'Minimalist executive desk with laptop analytics and brass pen',
  },
  'it-pm': {
    src: MAGAZINE_IMAGES.boardroomTech,
    figure: 'FIG. 05',
    caption: 'Structured delivery governance across system upgrades.',
    alt: 'Executive strategy boardroom overlooking modern skyline',
  },
  'ai-assurance': {
    src: MAGAZINE_IMAGES.aiGovernance,
    figure: 'FIG. 06',
    caption: 'Independent controls governing enterprise AI deployment.',
    alt: 'Translucent sky-blue glass microchip on gold circuit pathways',
  },
  'isaca-prep': {
    src: MAGAZINE_IMAGES.sapAnalytics,
    figure: 'FIG. 07',
    caption: 'Practitioner-led mastery across CISA, CISM, CRISC & AAIA.',
    alt: 'Clean laptop workstation and glasses on crisp white marble desk',
  },
  'sap-advisory': {
    src: MAGAZINE_IMAGES.serverAudit,
    figure: 'FIG. 08',
    caption: 'SAP Basis, SD, MM, Projects & HCM automated control reviews.',
    alt: 'Modern enterprise server infrastructure for ERP hosting',
  },
  'fraud-risk': {
    src: MAGAZINE_IMAGES.digitalFraud,
    figure: 'FIG. 09',
    caption: 'High-speed payment channel monitoring & forensic signals.',
    alt: 'Optical fiber strands and gold processor pins illuminated in blue and gold',
  },
  'data-procurement': {
    src: MAGAZINE_IMAGES.digitalFraud,
    figure: 'FIG. 10',
    caption: 'SQL interrogation, reporting integrity & hardware evaluation.',
    alt: 'Precision gold microchip pins and sky-blue fiber optics',
  },
};

export const COMPANY_INFO = {
  name: 'Goletti Investments',
  tagline: 'Grow your IS infrastructure with confidence and ensure digital transformation.',
  mandate:
    'We provide independent assurance of information systems and artificial intelligence deployment.',
  founderName: 'Andreas German S Onesmus',
  founderCredentials: 'CISA, IAP',
  founderRole: 'Principal · Information Systems Auditor & Advisory Lead',
  phone: '+264 81 677 4741',
  email: 'andreas.onesmus@gmail.com',
  companyEmail: 'goletti.investments@gmail.com',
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
      'Supervised and coached team members, cleared review notes, and prepared executive client deliverables.',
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
  {
    id: 'deloitte-auditor',
    period: '2016 – 2017',
    role: 'IT Auditor – Risk Advisory',
    organization: 'Deloitte Namibia',
    location: 'Namibia',
    summary:
      'Executed external financial statement IT audits, Cyber business continuity advisory, and PCI DSS / IT governance reviews across diverse platforms and industries.',
    highlights: [
      'Tested general IT and application/automated controls across SAP, Windows, Unix, Oracle DB, MS SQL, and Dynamics AX.',
      'Supported Cyber practice advisory engagements helping clients establish business continuity and resilience programs.',
      'Delivered multi-sector audits spanning financial services, telecommunications, consumer, energy, and public institutions.',
      'Conducted PCI DSS compliance and IT governance effectiveness reviews.',
    ],
  },
  {
    id: 'lex-sap',
    period: '2014 – 2016',
    role: 'Applications Developer / SAP Specialist',
    organization: 'LEX IT Consultant',
    location: 'Namibia',
    summary:
      'Combined SAP Basis administration, module user training, UAT support, and desktop/web software debugging while collaborating with external auditors on new SAP deployments.',
    highlights: [
      'Managed SAP Basis administration: ERP installation, updates, upgrades, and ongoing system maintenance.',
      'Administered user accounts, authorization roles, and profiles while handling change requests and error debugging.',
      'Trained end users across SAP Sales & Distribution (SD), Project Systems (PS), and Customer Service modules.',
      'Assisted external auditors (KPMG) with testing and auditing of the new SAP implementation.',
      'Debugged and tested desktop and web applications as a junior software developer.',
    ],
  },
  {
    id: 'silnam-intern',
    period: '2014',
    role: 'Junior Software Intern',
    organization: 'SILNAM IT Solutions',
    location: 'Namibia',
    summary:
      'Foundational internship developing Oracle APEX enterprise systems, testing national public-sector portals, authoring user manuals, and researching modern portal architectures.',
    highlights: [
      'Developed components on the SILNAM SILTRACK System (Oracle APEX database application platform).',
      'Tested public-sector applications including BIPA, NBC Online Inquiry System, Deeds Kiosk (Ministry of Lands & Resettlement), Tender Registration System (Ministry of Finance), and Social Security Web Portal.',
      'Built operational reports for Namibia Airports Company and MVA Fund using Oracle Reports Builder.',
      'Documented system requirements, test scripts, and user manuals; researched Oracle WebCenter Portal and Liferay Portal.',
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
  {
    title: 'CRISC',
    detail: 'Certified in Risk & Information Systems Control (exam retake pending)',
  },
  {
    title: 'CISM',
    detail: 'Certified Information Security Manager (exam retake pending)',
  },
  {
    title: 'Internal Audit Practitioner',
    detail: 'Internal Audit Practitioner (IAP)',
  },
  { title: 'COBIT 2019', detail: 'Foundation Certification' },
  { title: 'SAP Fundamentals', detail: 'ES Fundamentals of SAP, Certified (2017)' },
  { title: 'Cyber Security', detail: 'Cyber Security Certificate' },
  { title: 'VISA Fraud', detail: 'Introduction to Fraud Certification' },
  { title: 'CIA (Pending)', detail: 'Certified Internal Auditor Candidate' },
];

export const MEMBERSHIPS_LIST = [
  {
    title: 'ISACA',
    detail: 'Member · Past Secretary of the Board, Windhoek Chapter (2019–2021)',
  },
  {
    title: 'IIA',
    detail: 'Institute of Internal Auditors Member',
  },
  {
    title: 'SBN IT Management Committee (former)',
    detail: 'Former Committee Member, Standard Bank Namibia',
  },
];

export const TECHNOLOGY_PLATFORMS = [
  'SAP (SD, MM, PS, HCM, CS & Basis)',
  'Oracle DB & Oracle APEX',
  'Oracle Reports Builder',
  'MS SQL & SQL Reporting',
  'Microsoft Dynamics AX',
  'Windows & Unix Systems',
  'Oracle WebCenter & Liferay Portal',
];

export const AUDIT_FRAMEWORKS_GROUPS = [
  {
    label: 'ISACA',
    items: ['COBIT 2019', 'ITAF', 'Risk IT', 'Val IT', 'DTEF (Digital Trust)'],
  },
  {
    label: 'IIA',
    items: [
      'Global Internal Audit Standards',
      'IPPF',
      'Three Lines Model',
      'GTAG Guides',
    ],
  },
  {
    label: 'NIST',
    items: [
      'NIST CSF 2.0',
      'NIST SP 800-53',
      'NIST SP 800-37 (RMF)',
      'NIST AI RMF',
    ],
  },
  {
    label: 'Other Audit & Governance',
    items: [
      'ISO/IEC 27001 & 27002',
      'ISO/IEC 38500',
      'ISO/IEC 42001',
      'ISO 22301 (BCM)',
      'ISO 31000',
      'COSO IC & ERM',
      'King IV',
      'PCI DSS',
      'ITIL 4',
      'SOC 1 / SOC 2 (ISAE 3402)',
      'ISA 315 (ITGC)',
      'CIS Controls',
      'OWASP Top 10',
    ],
  },
];

export const INTERESTS = [
  'Technology & Innovation',
  'Risk Management',
  'Marathon & Motorsports',
  'Data Analysis via SQL & Reporting',
  'Training & Transferring Knowledge',
  'AI Developments & Industry',
  'Learning',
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

export const REFERENCE_LETTERS: ReferenceLetter[] = [
  {
    id: 'deloitte-namibia-2020',
    category: 'Audit & Advisory',
    organization: 'Deloitte & Touche',
    location: 'Windhoek, Namibia',
    date: '12 May 2020',
    documentType: 'Reference Letter',
    signatory: 'Melanie Harrison',
    signatoryRole: 'Director · Risk Advisory',
    summary:
      'Confirms Andreas joined Risk Advisory on 1 June 2016 as an IT Audit Consultant, completed his three-year training contract in May 2019, passed CISA in September 2018, and progressed to Supervisor IT Audit leading client engagements.',
    highlights: [
      'Notes international secondments to Deloitte Netherlands (4 months, Junior Manager, 2018) and Deloitte South Africa (3 months, Supervisor/Assistant Manager, 2020).',
      'Cites engagements across Namibia, the Netherlands, and South Africa spanning banking, energy, aviation, telecoms, mining, and public institutions.',
      'Commends diligence, high-quality delivery, fast learning, applied CISA/COBIT/CRISC knowledge, enthusiasm, and poise under demanding consulting conditions.',
    ],
  },
  {
    id: 'deloitte-audit-quality-2019',
    category: 'Audit & Advisory',
    organization: 'Deloitte & Touche',
    location: 'Windhoek, Namibia',
    date: '28 May 2019',
    documentType: 'Letter of Commendation & Recognition',
    signatory: 'Ramsay Mc Donald',
    signatoryRole: 'Business Unit Leader for Audit',
    summary:
      'Formal recognition issued on behalf of the partners and managers of Deloitte Namibia acknowledging Andreas’s personal commitment to audit quality and the example set for the Namibian practice.',
    highlights: [
      'Nominated for working smarter—creating efficient, effective ways to resolve complex audit matters and helping teams embrace enhancements.',
      'Commended for going the extra step to support colleagues’ growth and persisting until the team succeeds.',
    ],
  },
  {
    id: 'deloitte-nl-ref',
    category: 'Audit & Advisory',
    organization: 'Deloitte Risk Advisory B.V.',
    location: 'Netherlands',
    date: 'Oct 2018 – Jan 2019',
    documentType: 'Reference Letter',
    signatory: 'S.C. Alberga',
    signatoryRole: 'Director',
    summary:
      'Confirms Andreas (Mr. A.G.S. Onesmus) served with Deloitte Risk Advisory B.V. in the Netherlands as a Junior Manager from 1 October 2018 through 31 January 2019.',
    highlights: [
      'Highlights strong professional qualifications, high motivation, and career ambition.',
      'States his technical abilities and practical thoroughness were highly valued by both Deloitte leadership and clients.',
      'Expresses confidence that his experience and capabilities position him for a successful career.',
    ],
  },
  {
    id: 'deloitte-nl-cert',
    category: 'Audit & Advisory',
    organization: 'Deloitte Risk Advisory B.V.',
    location: 'Rotterdam, Netherlands',
    date: '31 January 2019',
    documentType: 'Certificate of Service',
    signatory: 'S.C. Alberga',
    signatoryRole: 'Director',
    summary:
      'Formal HR cover letter issued from Deloitte Rotterdam (Ref. 31422780/HR RS) at the close of Andreas’s Amsterdam assignment, certifying his completed period of service.',
    highlights: [
      'Officially closes the 1 October 2018 – 31 January 2019 Netherlands secondment.',
      'Accompanied the formal service certificate issued for his completed tenure.',
    ],
  },
  {
    id: 'lexconsult-2015',
    category: 'Engineering & Academic',
    organization: 'LexConsult (Pty) Ltd',
    location: 'Windhoek, Namibia',
    date: '22 July 2015',
    documentType: 'Reference Letter',
    signatory: 'Wonder Mushonga (pp.)',
    signatoryRole: 'Group General Manager',
    summary:
      'Recommends Andreas as an outstanding programmer and corporate webmaster who readily took on responsibility and mastered new technologies with eagerness.',
    highlights: [
      'Praises his blend of strong technical ability, warm personality, and coaching skills when supporting clients and building new applications.',
      'Highlights teamwork, self-motivation, ability to work with minimal supervision, and consistent compliments from managers on professionalism and patience.',
      'Endorses him warmly for scholarships and advanced academic opportunities.',
    ],
    fileNote: 'Includes both original stamped copy and police-certified copy (23 Feb 2016) on file.',
  },
  {
    id: 'gt-science-2011',
    category: 'Engineering & Academic',
    organization: 'Gabriel Taapopi Secondary School',
    location: 'Oshakati, Namibia',
    date: '22 September 2011',
    documentType: 'Academic Testimonial',
    signatory: 'S. Stefanus',
    signatoryRole: 'HOD Science · Mathematics Teacher',
    summary:
      'Testifies to Andreas’s Grade 12 studies (2010–2011), describing him as an intelligent, hardworking, and committed learner across mathematics and all subjects.',
    highlights: [
      'Backed by consistently strong academic performance across disciplines.',
      'Notes maturity, responsibility, and the integrity to acknowledge mistakes and act to correct them.',
      'Unreservedly recommends him for further study, bursaries, or study loans.',
    ],
  },
  {
    id: 'gt-principal-2011',
    category: 'Engineering & Academic',
    organization: 'Gabriel Taapopi Secondary School',
    location: 'Oshakati, Namibia',
    date: '08 September 2011',
    documentType: 'Principal’s Recommendation',
    signatory: 'Sakaria N.N. Eelu',
    signatoryRole: 'Principal',
    summary:
      'Character endorsement confirming Andreas as a serious, high-achieving, and well-mannered student who demonstrated determination and active involvement in school life.',
    highlights: [
      'Notes strong engagement in both academic pursuits and extracurricular activities.',
      'Expresses conviction in his potential to excel in any setting and recommends him for scholarships or career opportunities.',
    ],
    fileNote: 'Two official stamped copies on file (dated 08 Sep 2011; stamped 15 Sep & 28 Sep 2011).',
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
  // Early Career & Public-Sector Systems Experience (2014–2016)
  {
    id: 'bipa',
    name: 'BIPA',
    region: 'Namibia',
    sector: 'Public & Education',
    engagementType: 'Application Testing & Support',
    context: 'Public-sector systems testing engagement delivered during foundational software development work at SILNAM IT Solutions (2014).',
    scope: ['System & Application Testing', 'Requirements Documentation', 'User Manual Preparation'],
  },
  {
    id: 'nbc',
    name: 'NBC',
    region: 'Namibia',
    sector: 'Infrastructure & Corporate',
    engagementType: 'Online Inquiry System Testing',
    context: 'Testing and quality assurance for the Namibian Broadcasting Corporation online inquiry application (2014).',
    scope: ['Functional & Application Testing', 'Defect Tracking & Documentation', 'End-User Readiness Support'],
  },
  {
    id: 'ministry-lands',
    name: 'Ministry of Lands & Resettlement',
    region: 'Namibia',
    sector: 'Public & Education',
    engagementType: 'Deeds Kiosk Application Testing',
    context: 'Quality testing and documentation for the public Deeds Kiosk system serving land registration workflows (2014).',
    scope: ['Kiosk Application Testing', 'Process & Requirement Notes', 'User Documentation'],
  },
  {
    id: 'ministry-finance',
    name: 'Ministry of Finance',
    region: 'Namibia',
    sector: 'Public & Education',
    engagementType: 'Tender Registration System',
    context: 'Application testing and verification for the national tender registration system at SILNAM IT Solutions (2014).',
    scope: ['System Workflow Testing', 'Validation & Defect Checks', 'User Guide Documentation'],
  },
  {
    id: 'ssc',
    name: 'Social Security Commission',
    region: 'Namibia',
    sector: 'Public & Education',
    engagementType: 'Public Web Portal Testing',
    context: 'Web portal testing supporting accessible digital social security services (2014).',
    scope: ['Web Portal Testing', 'Usability & Error Verification', 'Technical Research Support'],
  },
  {
    id: 'nac',
    name: 'Namibia Airports Company',
    region: 'Namibia',
    sector: 'Infrastructure & Corporate',
    engagementType: 'Oracle Reporting Solutions',
    context: 'Custom operational reporting developed using Oracle Reports Builder (2014).',
    scope: ['Oracle Reports Builder Design', 'Database Query Reporting', 'Requirements Alignment'],
  },
  {
    id: 'mva-fund',
    name: 'MVA Fund',
    region: 'Namibia',
    sector: 'Public & Education',
    engagementType: 'Oracle Reporting Solutions',
    context: 'Structured management reporting built in Oracle Reports Builder for Motor Vehicle Accident Fund workflows (2014).',
    scope: ['Report Development & Testing', 'Data Accuracy Checks', 'User Documentation'],
  },
  {
    id: 'kpmg-sap-collab',
    name: 'KPMG (SAP Audit Collaboration)',
    region: 'Namibia',
    sector: 'Banking & Finance',
    engagementType: 'New SAP System Testing Support',
    context: 'Supported external KPMG auditors with testing, access verification, and audit walkthroughs for a newly deployed SAP ERP environment (2014–2016).',
    scope: ['SAP Implementation Audit Support', 'Roles & Access Testing', 'ERP Change & Basis Documentation'],
  },
];
