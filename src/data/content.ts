// IPSO Official Approved Content Repository
// Mapped directly from the IPSO Website Content Pack

export interface LeadershipMember {
  name: string;
  role: string;
  company: string;
  image?: string;
  description?: string;
}

export interface FoundingMember {
  id: string;
  name: string;
  category: string;
  description: string;
  headquarters: string;
  website: string;
  logoText?: string;
}

export interface FocusArea {
  id: string;
  title: string;
  summary: string;
  detail: string;
  keyInitiatives: string[];
}

export interface PolicyRepresentation {
  id: string;
  title: string;
  topic: string;
  department: string;
  summary: string;
  status: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  source: string;
  summary: string;
  linkText?: string;
}

export interface MediaArticle {
  id: string;
  outlet: string;
  headline: string;
  date: string;
  link: string;
}

export const BRAND_INFO = {
  name: "IPSO",
  fullName: "Innovative Pharmaceutical Services Organisation",
  tagline: "One industry. A shared voice.",
  brandLine: "INDIAN SCIENCE. GLOBAL IMPACT.",
  registration: "Telangana Societies Registration Act, 2001 (Reg. No. 1138 of 2025)",
  footerDescription: "IPSO is the industry-led national body representing India's Contract Research, Development and Manufacturing (CRDMO) ecosystem.",
  colors: {
    primaryOrange: "#F26522",
    primaryGreen: "#1E5F2F",
    supportingGreen: "#72B164",
    supportingOrange: "#F58357",
    supportingPeach: "#FBC8B4",
  }
};

export const HERO_CONTENT = {
  headline: "The capability is already here.",
  subline: "IPSO is the credible collective voice of India’s Contract Research, Development and Manufacturing (CRDMO) industry — strengthening its contribution to global pharmaceutical research, development and manufacturing.",
  introParagraph: "India’s CRDMO companies are solving harder problems for global pharmaceutical customers than they were a decade ago. IPSO was founded by eleven of the country’s leading CRDMO companies to give that capability a collective voice — engaging Government, regulators and academia to shape the conditions in which the sector grows. Launched at BioAsia 2025 in Hyderabad, IPSO works for a sector the BCG–IPSO report estimates could reach USD 22–25 billion by 2035.",
  buttons: {
    primary: "Explore Membership",
    primaryLink: "/membership",
    secondary: "Our Work on Policy",
    secondaryLink: "/focus-areas"
  }
};

export const ABOUT_CONTENT = {
  opening: "IPSO — the Innovative Pharmaceutical Services Organisation — is an industry-led, not-for-profit association and the national body representing India’s Contract Research, Development and Manufacturing Organisation (CRDMO) ecosystem. Founded by eleven of India’s leading CRDMO companies and launched at BioAsia 2025 in Hyderabad, IPSO is a platform for policy advocacy, sector competitiveness, innovation, talent development and global engagement — working in partnership with Government, industry, academia and ecosystem stakeholders.",
  registrationDetail: "IPSO is registered under the Telangana Societies Registration Act, 2001 (Reg. No. 1138 of 2025), with its registered office at Genome Valley, Shameerpet, Hyderabad.",
  
  objectives: [
    {
      title: "Develop the CRDMO Sector",
      text: "To develop the CRDMO sector in India — addressing industry issues and working with Government, regulators, academia and other bodies to shape enabling law and governance, as a united body."
    },
    {
      title: "Shared Foundation for Common Concerns",
      text: "To provide a foundation for members to work together, under mutual consent, on common industry concerns such as strengthening the local support ecosystem for efficient, effective operations."
    },
    {
      title: "Policy & Regulatory Collaboration",
      text: "To work with Government and regulatory bodies to solve common policy, regulatory and legal challenges in the CRDMO industry, consistent with each member’s mission and ethical standards."
    },
    {
      title: "Academia–Industry Partnerships",
      text: "To nurture academia–industry collaboration in India, supporting members in developing improved solutioning capabilities."
    }
  ],

  story: [
    "Indian CRDMO has reached the point where capability is established. The question now is how far that capability can travel.",
    "Across laboratories, development programmes and manufacturing plants, Indian companies are solving harder problems for global pharmaceutical customers than they were a decade ago. The sector has built scientific depth, and the operating maturity to be trusted with work that gets repeated. What is available next is larger — higher-value work, deeper innovation partnerships, and a more consequential place in global pharmaceutical development.",
    "But the strength of a sector is also decided by the conditions around it. This is where IPSO comes in: a credible voice of its own for Indian CRDMO, formed by companies that understand the science, the investment and the operating realities, and able to take those realities into the rooms where the sector’s future is decided. A voice with consequence."
  ],

  purpose: "To provide a credible collective voice for India’s CRDMO industry and strengthen its contribution to global pharmaceutical research, development and manufacturing.",
  vision: "A globally trusted, innovation-led Indian CRDMO industry, with the potential to reach $22–25 billion by 2035 and emerge as a national strength in science, advanced manufacturing and economic growth.",
  mission: "To represent India’s CRDMO industry, shape enabling policy, advance scientific and operational excellence, build industry-ready talent, and foster collaboration across industry, Government and academia.",

  values: [
    {
      title: "Earned authority",
      desc: "Positions grounded in operating experience."
    },
    {
      title: "Innovation with value",
      desc: "Innovation that strengthens customer outcomes and competitiveness."
    },
    {
      title: "Shared responsibility",
      desc: "Collective strength for the whole sector, not any single member."
    },
    {
      title: "Responsible growth",
      desc: "Greener, resource-conscious practice."
    }
  ],

  governance: "IPSO is governed by a two-tier structure under its Bye-Laws: an Executive Committee, drawn from the Core Members, which sets direction, approves budgets and admissions and meets at least quarterly; and a General Body working through chapter-wise working groups. The association operates under a Memorandum and Rules registered with the Registrar of Societies, supported by governance policies — including a Code of Conduct, and competition-law compliance — that protect its not-for-profit, public-interest character.",

  ecosystem: "India’s CRDMO sector — Contract Research, Development and Manufacturing — provides discovery, development, analytical and manufacturing services to pharmaceutical and biotech companies worldwide. India holds an estimated 2–3% of a global CRDMO market worth USD 140–145 billion. The BCG–IPSO report sees the Indian CRDMO sector’s potential to grow from around USD 3–3.5 billion today to USD 22–25 billion by 2035 — growth of roughly 15% a year — supported by scientific depth, cost competitiveness and a maturing innovation base. Realising that potential calls for investment, talent, supply-chain strength and enabling policy — the agenda IPSO exists to advance."
};

export const LEADERSHIP: LeadershipMember[] = [
  {
    name: "Manni Kantipudi",
    role: "Co-President",
    company: "Aragen Life Sciences",
    description: "Executive leadership guiding sector strategy and academic-industry alignment."
  },
  {
    name: "Siddharth Mittal",
    role: "Co-President",
    company: "Syngene International",
    description: "Leading policy dialogue and global positioning for Indian CRDMO capabilities."
  },
  {
    name: "Vamshi Maddipatla",
    role: "Secretary",
    company: "Laxai Life Sciences",
    description: "Overseeing institutional collaboration and member governance."
  },
  {
    name: "Sivaramakrishna Chittor",
    role: "Treasurer",
    company: "Sai Life Sciences",
    description: "Managing association resources, budgeting, and statutory compliance."
  },
  {
    name: "Mergu Narender",
    role: "Director, Secretariat",
    company: "IPSO",
    description: "Leading day-to-day operations, committee coordination, and stakeholder liaison."
  }
];

export const FOUNDING_MEMBERS: FoundingMember[] = [
  {
    id: "syngene",
    name: "Syngene International",
    category: "Founding Core Member",
    description: "Integrated scientific services covering discovery biology, chemistry, and large-scale manufacturing.",
    headquarters: "Bengaluru, Karnataka",
    website: "https://www.syngeneintl.com"
  },
  {
    id: "aragen",
    name: "Aragen Life Sciences",
    category: "Founding Core Member",
    description: "End-to-end R&D and manufacturing services from drug discovery to commercial supply.",
    headquarters: "Hyderabad, Telangana",
    website: "https://www.aragen.com"
  },
  {
    id: "sai",
    name: "Sai Life Sciences",
    category: "Founding Core Member",
    description: "Full-service CDMO partnering with global innovator pharma and biotech companies across NCE development.",
    headquarters: "Hyderabad, Telangana",
    website: "https://www.sailife.com"
  },
  {
    id: "laxai",
    name: "Laxai Life Sciences",
    category: "Founding Core Member",
    description: "Integrated contract research and development partner in medicinal chemistry and preclinical research.",
    headquarters: "Hyderabad, Telangana",
    website: "https://www.laxai.com"
  },
  {
    id: "aurigene",
    name: "Aurigene Pharmaceutical Services",
    category: "Founding Core Member",
    description: "Therapeutic discovery and cGMP manufacturing partner for small molecules and biologics.",
    headquarters: "Bengaluru / Hyderabad",
    website: "https://www.aurigeneservices.com"
  },
  {
    id: "anthem",
    name: "Anthem Biosciences",
    category: "Founding Core Member",
    description: "Contract research and innovation services organization with extensive fermentation and chemistry platforms.",
    headquarters: "Bengaluru, Karnataka",
    website: "https://www.anthembio.com"
  },
  {
    id: "jubilant",
    name: "Jubilant Biosys",
    category: "Founding Core Member",
    description: "Specialized integrated drug discovery and development services provider for global partners.",
    headquarters: "Bengaluru / Noida",
    website: "https://www.jubilantbiosys.com"
  },
  {
    id: "piramal",
    name: "Piramal Pharma Solutions",
    category: "Founding Core Member",
    description: "Patient-centric contract development and manufacturing organization with global network integration.",
    headquarters: "Mumbai, Maharashtra",
    website: "https://www.piramalpharmasolutions.com"
  },
  {
    id: "tcg",
    name: "TCG Lifesciences",
    category: "Founding Core Member",
    description: "Contract research services across chemistry, biology, and integrated drug discovery programmes.",
    headquarters: "Kolkata, West Bengal",
    website: "https://www.tcgls.com"
  },
  {
    id: "neuland",
    name: "Neuland Laboratories",
    category: "Founding Core Member",
    description: "Specialist pure-play CDMO providing complex API synthesis, route scouting, and commercial cGMP scale.",
    headquarters: "Hyderabad, Telangana",
    website: "https://www.neulandlabs.com"
  },
  {
    id: "o2h",
    name: "O2H Discovery",
    category: "Founding Core Member",
    description: "Collaborative medicinal chemistry, screening biology, and computational drug design services.",
    headquarters: "Ahmedabad, Gujarat",
    website: "https://www.o2h.com"
  }
];

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: "policy-advocacy",
    title: "Policy & Advocacy",
    summary: "Shaping policy and regulation that enable innovation, investment and growth — bringing the industry’s operating experience to Government and regulators.",
    detail: "IPSO serves as a consultative bridge between member organisations, Union ministries, and regulatory agencies. We formulate pragmatic policy briefs grounded in day-to-day laboratory and facility operations to remove structural bottlenecks.",
    keyInitiatives: [
      "Facilitated import mechanisms for specialized research inputs & precious metals",
      "Sanitary import licensing routes for biological reference materials",
      "Mass-balance / load-based environmental consents for CRDMO facilities",
      "Working towards a recognized national CRDMO definition and regulatory sandbox"
    ]
  },
  {
    id: "sector-competitiveness",
    title: "Sector Competitiveness",
    summary: "Advancing quality, technology, operational excellence and ease of doing science across India’s CRDMO capability.",
    detail: "Supporting members to expand scientific solutioning, adopt advanced automation and green chemistry principles, and navigate international regulatory compliance regimes seamlessly.",
    keyInitiatives: [
      "Benchmarking quality systems against US FDA, EMA, and PMDA expectations",
      "Process analytical technology (PAT) and continuous manufacturing adoption",
      "Resource-efficient and green solvent chemistry adoption across pilot suites",
      "Enhancing the turnaround speed and regulatory predictability of clinical batch releases"
    ]
  },
  {
    id: "talent-capability",
    title: "Talent & Capability Building",
    summary: "Deepening the talent base through industry–academia collaboration, skilling and knowledge sharing.",
    detail: "Addressing the growing demand for specialized scientific talent in medicinal chemistry, bioprocess engineering, and regulatory analytical sciences through curriculum modernization and joint fellowships.",
    keyInitiatives: [
      "Industry-aligned curriculum modules with premier research universities and institutes",
      "Specialized training pipelines in bio-analytics, process safety, and cell biology",
      "Sponsoring doctoral and postgraduate industry-immersion research fellowships",
      "Cross-sector knowledge forums to share best-in-class laboratory safety practices"
    ]
  },
  {
    id: "ecosystem-collaboration",
    title: "Ecosystem Collaboration",
    summary: "Strengthening the local support base — supply chain, infrastructure and suppliers — through shared industry action.",
    detail: "Collaborating with local reagent manufacturers, equipment vendors, analytical standard suppliers, and cold-chain logistics providers to build resilience and reduce dependency on overseas lead-times.",
    keyInitiatives: [
      "Domestic capability development for specialized reagents and key starting materials (KSMs)",
      "Cluster-level shared analytical infrastructure and specialized testing facilities",
      "Cold-chain logistics standardization for clinical trial materials and biologics",
      "Working group dialogues to harmonize local vendor quality qualification"
    ]
  },
  {
    id: "global-engagement",
    title: "Global Engagement",
    summary: "Positioning India as the world’s most trusted destination for pharmaceutical research, development and manufacturing.",
    detail: "Representing the Indian CRDMO sector at global pharmaceutical assemblies, reinforcing its adherence to intellectual property protection, data integrity, and ethical clinical science.",
    keyInitiatives: [
      "Unified Indian delegation presence at global forums (BioAsia, BIO International, CPHI)",
      "Championing India’s data integrity and rigorous IP protection track record",
      "Publishing international benchmarking reports with global strategic knowledge partners",
      "Fostering strategic bilateral innovation partnerships with international biotech clusters"
    ]
  }
];

export const POLICY_REPRESENTATIONS: PolicyRepresentation[] = [
  {
    id: "rep-precious-metals",
    title: "Import policy — precious metals",
    topic: "Precious Metals Import Facilitation (CTH 2843)",
    department: "Department of Pharmaceuticals & DGFT",
    summary: "Representation via the Department of Pharmaceuticals on import of precious metals (CTH 2843) used in CRDMO processes; DGFT engagement towards a facilitated import mechanism for the sector.",
    status: "Active Inter-Ministerial Consultation"
  },
  {
    id: "rep-sanitary-materials",
    title: "Import policy — sanitary materials",
    topic: "Sanitary Research Materials Licensing",
    department: "Department of Animal Husbandry & Dairying",
    summary: "Engagement with the Department of Animal Husbandry on sanitary imports of animal-derived research materials, towards a workable licensing route.",
    status: "Technical Working Group Formulation"
  },
  {
    id: "rep-environmental-clearances",
    title: "Environmental clearances",
    topic: "Mass-Balance & Load-Based Consent Regime",
    department: "Pollution Control Authorities & DoP",
    summary: "Representation to pollution-control authorities for load / mass-balance-based consent for CRDMO facilities, rather than product-specific consent (building on IPSO’s 31 Aug 2026 submission to the DoP).",
    status: "Formal Representation Submitted"
  },
  {
    id: "rep-crdmo-framework",
    title: "CRDMO regulatory framework",
    topic: "National Recognition & Regulatory Sandbox",
    department: "Union Ministry of Chemicals & Fertilizers",
    summary: "Working with Government towards recognition and a clear definition of the CRDMO sector, including a proposed regulatory sandbox.",
    status: "Policy Draft Discussion"
  }
];

export const NEWS_UPDATES: NewsItem[] = [
  {
    id: "news-1",
    title: "IPSO launched at BioAsia 2025, Hyderabad",
    date: "February 2025",
    source: "BioAsia Hyderabad",
    summary: "Eleven of India’s leading CRDMO companies came together to form IPSO, the national body for the sector, alongside the release of the BCG–IPSO report on the sector’s USD 22–25 billion potential by 2035.",
    linkText: "Read Launch Overview"
  },
  {
    id: "news-2",
    title: "IPSO engages Government on CRDMO import and supply-chain regulation",
    date: "2025–2026",
    source: "Department of Pharmaceuticals",
    summary: "IPSO has been contributing industry inputs to the Department of Pharmaceuticals on licensing processes affecting research and manufacturing imports.",
    linkText: "View Policy Representation"
  }
];

export const MEDIA_COVERAGE: MediaArticle[] = [
  {
    id: "media-1",
    outlet: "Contract Pharma",
    headline: "India’s Top 11 Leading CRDMOs Join Forces to Launch IPSO",
    date: "2025",
    link: "https://www.contractpharma.com"
  },
  {
    id: "media-2",
    outlet: "BioSpectrum India",
    headline: "Eleven CRDMOs collaborate to form dedicated industry body IPSO",
    date: "2025",
    link: "https://www.biospectrumindia.com"
  },
  {
    id: "media-3",
    outlet: "Business Standard",
    headline: "India’s CRDMO sector looks to touch $25 bn by 2035",
    date: "2025",
    link: "https://www.business-standard.com"
  },
  {
    id: "media-4",
    outlet: "BioPharm International",
    headline: "India CRDMO Sector Could Grow to $25 Billion by 2035",
    date: "2025",
    link: "https://www.biopharminternational.com"
  },
  {
    id: "media-5",
    outlet: "Aragen Life Sciences",
    headline: "Industry Leaders Drive CRDMO Reform, Unite Under IPSO",
    date: "2025",
    link: "https://www.aragen.com"
  },
  {
    id: "media-6",
    outlet: "BioSpectrum Interview",
    headline: "IPSO expects the govt to help set up infrastructure dedicated to the Indian CRDMO industry",
    date: "2025",
    link: "https://www.biospectrumindia.com"
  }
];

export const COMMITTEES = [
  {
    name: "Policy & Regulatory Committee",
    purpose: "Engaging Government, DGFT, DoP, and state regulators to shape enabling policy and streamlined compliance regimes."
  },
  {
    name: "Supply Chain & Ecosystem Committee",
    purpose: "Strengthening domestic sourcing, supply-chain resilience, critical reagent availability, and local supplier standards."
  },
  {
    name: "HR & Talent Development Committee",
    purpose: "Partnering with universities, NIPERs, and research councils to build industry-ready talent in medicinal and process sciences."
  }
];

export const MEMBERSHIP_CATEGORIES = [
  {
    id: "core",
    title: "Core Membership",
    subtitle: "For Operating CRDMO Entities",
    criteria: "Open to organizations with established discovery, development, or manufacturing facilities in India actively providing services to global or domestic pharmaceutical and biotech innovator companies.",
    benefits: [
      "Representation in Executive Committee direction and strategic voting",
      "Direct participation in member-led policy and regulatory delegations",
      "Inclusion in national capability benchmarking and the official Member Directory",
      "Access to working group datasets, consensus submissions, and policy alerts"
    ]
  },
  {
    id: "associate",
    title: "Associate & Ecosystem Membership",
    subtitle: "For Ecosystem Partners & Providers",
    criteria: "Open to technology providers, laboratory reagent and equipment suppliers, supply-chain enablers, academic research bodies, and life-sciences ecosystem stakeholders.",
    benefits: [
      "Participation in supply-chain and ecosystem collaboration committee working groups",
      "Collaborative platforms with leading Indian CRDMO decision-makers",
      "Engagement in industry-academia talent frameworks and technical workshops",
      "Official directory recognition as an accredited IPSO ecosystem partner"
    ]
  }
];

export const IPSO_OFFICES = {
  secretariat: {
    title: "Secretariat Office (Correspondence & Visiting)",
    badge: "Day-to-day Correspondence",
    facility: "ALT.F Coworking",
    suite: "#347, 3rd Floor",
    landmark: "Opp. Hyderabad Public School (HPS)",
    street: "1-10-176, Mayur Marg, Begumpet",
    city: "Hyderabad",
    state: "Telangana",
    pin: "500016",
    country: "India",
    fullAddress: "#347, 3rd Floor, ALT.F Coworking, 1-10-176, Opp. Hyderabad Public School, Mayur Marg, Begumpet, Hyderabad – 500016, Telangana, India",
    purpose: "Executive secretariat, general administration, working groups, and day-to-day stakeholder liaison."
  },
  registered: {
    title: "Registered Office",
    badge: "Official Registered Society",
    facility: "KSP 9000, Block 7 & 8, MN Park",
    area: "Synergy Square 2, Genome Valley",
    cluster: "Kolthur, Shameerpet, Medchal District",
    city: "Hyderabad",
    state: "Telangana",
    pin: "500078",
    country: "India",
    fullAddress: "KSP 9000, Block 7 & 8, MN Park, Synergy Square 2, Genome Valley, Kolthur, Shameerpet, Medchal District, Hyderabad – 500078, Telangana, India",
    purpose: "Official registered society office under the Telangana Societies Registration Act, 2001 (Reg. No. 1138 of 2025)."
  },
  contact: {
    email: "director@ipso.in",
    generalEmail: "contact@ipso.in",
    responseTarget: "We aim to respond within three working days.",
    website: "www.ipso.in",
    directorName: "Mergu Narender",
    directorTitle: "Director, Secretariat"
  }
};

// Backward compatibility exports
export type Ipsomember = FoundingMember;
export const IPSO_MEMBERS = FOUNDING_MEMBERS;
