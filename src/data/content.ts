// IPSO Approved Copy & Structured Data Repository
// Directly mapped from IPSO_Website_Content_v1.docx & IPSO Website Strategy

export interface EcosystemStage {
  id: string;
  number: string;
  title: string;
  tagline: string;
  scope: string;
  overview: string;
  activities: string[];
  keyCapabilities: string[];
  deliverables: string[];
  image: string;
}

export interface PriorityItem {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  keyAspects: string[];
  stakeholderRelevance: string;
}

export interface InsightResource {
  id: string;
  title: string;
  category: 'Reports & Publications' | 'Policy Resources' | 'Sector Explainers' | 'Official Updates';
  summary: string;
  publisher: string;
  date: string;
  format: 'PDF Report' | 'Policy Document' | 'Sector Guide' | 'Official Brief';
  readingTime: string;
  verifiedStatus: 'Approved Resource' | 'Consultation Paper' | 'Official Position';
  abstract: string;
  keyPoints: string[];
}

export const BRAND_INFO = {
  name: "IPSO",
  fullName: "Innovative Pharmaceutical Services Organisation",
  tagline: "One industry. A shared voice.",
  brandLine: "INDIAN SCIENCE. GLOBAL IMPACT.",
  footerDescription: "IPSO brings the Indian CRDMO ecosystem together around shared priorities, stronger visibility, and constructive industry dialogue.",
  colors: {
    primaryOrange: "#F26522",
    primaryGreen: "#1E5F2F",
    supportingGreen: "#72B164",
    supportingOrange: "#F58357",
    supportingPeach: "#FBC8B4",
  }
};

// Verified official offices and direct lines extracted from IPSO Brand Guidelines stationery artwork
export const IPSO_OFFICES = {
  secretariat: {
    title: "Secretariat Office",
    facility: "ALT.F Coworking",
    suite: "#347, 3rd Floor",
    landmark: "Opp. Hyderabad Public School (HPS), Begumpet",
    city: "Hyderabad",
    state: "Telangana",
    pin: "500016",
    country: "India",
    fullAddress: "#347, 3rd Floor, ALT.F Coworking, Opp. HPS, Begumpet, Hyderabad – 500016, Telangana, India",
    purpose: "Executive secretariat, general administration, working groups, and stakeholder liaison."
  },
  registered: {
    title: "Registered Office",
    facility: "KSP 9000, Block 7/8, MN Park",
    area: "Synergy Square, Genome Valley",
    cluster: "Kolthur, Shameerpet",
    city: "Hyderabad",
    state: "Telangana",
    pin: "500078",
    country: "India",
    fullAddress: "KSP 9000, Block 7/8, MN Park, Synergy Square, Genome Valley, Kolthur, Shameerpet, Hyderabad – 500078, Telangana, India",
    purpose: "Official registered society office and life sciences ecosystem address."
  },
  contact: {
    email: "director@ipso.in",
    generalEmail: "contact@ipso.in",
    phone: "+91 950 500 6603",
    website: "www.ipso.in",
    hours: "Monday – Friday, 09:30 – 18:00 IST",
    directorName: "Narender Mergu",
    directorTitle: "Director"
  }
};


// Using authentic images extracted from IPSO Brand Guidelines PDF
export const ECOSYSTEM_STAGES: EcosystemStage[] = [
  {
    id: "research-discovery",
    number: "01",
    title: "Research & Discovery",
    tagline: "From biological target to validated therapeutic lead",
    scope: "Early-stage target validation, medicinal chemistry, computational modelling, and biological screening.",
    overview: "Contract research organisations provide specialised scientific teams and advanced laboratory platforms to interrogate drug targets, design novel chemical entities, optimize lead candidates, and evaluate preliminary pharmacology.",
    activities: [
      "Target biology & assay development",
      "Medicinal and computational chemistry",
      "Hit-to-lead & lead optimization",
      "In-vitro & in-vivo screening assays",
      "Preliminary ADME & DMPK characterization"
    ],
    keyCapabilities: [
      "High-throughput screening platforms",
      "Molecular docking and AI-assisted design",
      "Cellular and molecular assay validation",
      "Structural biology and protein analysis"
    ],
    deliverables: [
      "Optimized lead compound series",
      "In-vitro efficacy and selectivity profiles",
      "Initial pharmacokinetic profiles",
      "Target validation dossiers"
    ],
    image: "/brand-images/brand-img-3.jpg"
  },
  {
    id: "development",
    number: "02",
    title: "Development",
    tagline: "Translating molecules into stable, compliant drug products",
    scope: "Formulation science, process chemistry, analytical method development, and clinical batch supply.",
    overview: "Translational development bridges laboratory discovery and commercial production. Specialist teams evaluate physical stability, develop scalable synthetic routes, validate analytical controls, and produce investigational batches under strict regulatory guidelines.",
    activities: [
      "Formulation screening & pre-formulation studies",
      "Process chemistry & route scouting",
      "Analytical method development & validation",
      "Stability testing under ICH climatic zones",
      "Phase I-III clinical trial material (CTM) manufacturing"
    ],
    keyCapabilities: [
      "Pilot-scale chemical reactors and biocatalysis",
      "Solid-state characterization (polymorphism, crystal forms)",
      "HPLC, LC-MS/MS, and spectroscopic validation",
      "Sterile injectable & solid dosage pilot suites"
    ],
    deliverables: [
      "Robust scalable synthetic manufacturing route",
      "Validated analytical testing protocols",
      "ICH stability data packages",
      "Chemistry, Manufacturing, and Controls (CMC) dossiers"
    ],
    image: "/brand-images/brand-img-1.jpg"
  },
  {
    id: "manufacturing",
    number: "03",
    title: "Commercial Manufacturing",
    tagline: "High-volume, cGMP production for global patient access",
    scope: "Active Pharmaceutical Ingredient (API) synthesis, finished dose formulations, and sterile fill-finish operations.",
    overview: "Commercial manufacturing scales validated processes to supply clinical and commercial drug supplies across international markets. Operating under stringent Good Manufacturing Practice (cGMP), facilities manage batch consistency, supply chain continuity, and global regulatory compliance.",
    activities: [
      "Commercial-scale API and intermediate synthesis",
      "Finished dosage form production (solids, liquids, sterile)",
      "Continuous process verification & batch release",
      "Packaging, serialisation & cold-chain distribution",
      "Regulatory inspections & global health authority filings"
    ],
    keyCapabilities: [
      "Multi-ton automated synthesis reactor suites",
      "High-potency API (HPAPI) containment facilities",
      "Aseptic fill-finish isolator lines",
      "Comprehensive quality control and assurance systems"
    ],
    deliverables: [
      "Commercial-grade Active Pharmaceutical Ingredients",
      "Batch production records & certificates of analysis",
      "Global release documentation for international regulatory bodies",
      "Validated commercial supply chain integrity"
    ],
    image: "/brand-images/brand-img-15.jpg"
  }
];

export const PRIORITIES: PriorityItem[] = [
  {
    id: "policy",
    title: "Policy and Regulatory Dialogue",
    category: "Advocacy & Engagement",
    shortDesc: "Support constructive engagement on the policy and regulatory environment relevant to the sector.",
    fullDesc: "IPSO fosters transparent, evidence-led dialogue between industry participants, regulatory authorities, and government agencies. By highlighting regulatory best practices, harmonisation opportunities, and efficient approval frameworks, IPSO helps enable an environment that fosters speed-to-market without compromising quality.",
    keyAspects: [
      "Constructive engagement on evolving pharmaceutical policies",
      "Alignment with international regulatory standards (ICH, WHO, US FDA, EMA)",
      "Streamlining regulatory pathways for research and clinical development",
      "Transparent dialogue on compliance expectations and audits"
    ],
    stakeholderRelevance: "Ensures regulators and policymakers understand the unique operational realities of CRDMOs compared to traditional retail pharmaceutical formulations."
  },
  {
    id: "talent",
    title: "Talent and Capability",
    category: "Human Capital",
    shortDesc: "Highlight the importance of specialised skills and talent development.",
    fullDesc: "A globally competitive CRDMO ecosystem requires world-class scientific, analytical, quality, and regulatory talent. IPSO brings attention to the critical need for advanced postgraduate training, industry-academia partnerships, and continuous upskilling in cutting-edge domains like bioprocessing, complex chemistry, and data analytics.",
    keyAspects: [
      "Curriculum alignment between universities and modern scientific requirements",
      "Promoting specialized skill development in biologics, peptides, and HPAPIs",
      "Retaining scientific talent and fostering research leadership in India",
      "Quality culture and cGMP compliance training frameworks"
    ],
    stakeholderRelevance: "Helps institutions and educational bodies design programmes that match the real-world technical demands of international pharmaceutical sponsors."
  },
  {
    id: "infrastructure",
    title: "Infrastructure and Investment",
    category: "Foundations & Capital",
    shortDesc: "Recognise the foundations needed for long-term growth.",
    fullDesc: "Modern pharmaceutical services require significant capital investment in advanced laboratory instrumentation, cleanrooms, environmental containment, sustainable green chemistry, and digital laboratory infrastructure. IPSO champions long-term capital formation and foundational infrastructure support.",
    keyAspects: [
      "Encouraging capital investment in next-generation analytical platforms",
      "Advocating for shared testing facilities and bio-incubation zones",
      "Promoting sustainable manufacturing and green chemistry technologies",
      "Fostering resilient digital infrastructure and data integrity systems"
    ],
    stakeholderRelevance: "Draws attention to the infrastructure prerequisites that allow Indian CRDMOs to compete at the highest tier of global biotechnology innovation."
  },
  {
    id: "supply-chain",
    title: "Supply-Chain Resilience",
    category: "Operations & Reliability",
    shortDesc: "Address dependencies and resilience across the wider ecosystem.",
    fullDesc: "Global pharmaceutical innovation demands reliable, unbroken supply chains for key starting materials (KSMs), advanced intermediates, specialised reagents, and single-use technologies. IPSO brings focus to supply chain security, local sourcing capabilities, and robust disaster recovery strategies.",
    keyAspects: [
      "Identifying vulnerability in critical raw materials and solvent supply",
      "Encouraging domestic synthesis of essential chemical precursors",
      "Promoting dual-sourcing and multi-site continuity protocols",
      "Ensuring robust cold-chain and distribution logistics"
    ],
    stakeholderRelevance: "Assures international pharmaceutical sponsors that India's ecosystem is strategically investing in reliability, redundancy, and supply continuity."
  }
];

export const INSIGHTS_RESOURCES: InsightResource[] = [
  {
    id: "crdmo-landscape-framework",
    title: "India's CRDMO Ecosystem: Structural Overview and Value Chain Foundations",
    category: "Reports & Publications",
    summary: "An authoritative overview examining the structural capabilities, technological focus areas, and operational landscape of Contract Research, Development and Manufacturing in India.",
    publisher: "IPSO Research & Policy Working Group",
    date: "October 2026",
    format: "PDF Report",
    readingTime: "14 min read",
    verifiedStatus: "Approved Resource",
    abstract: "This paper examines how India's pharmaceutical services sector has evolved from traditional generic active substance synthesis toward complex chemical development, formulation science, and international clinical trial manufacturing.",
    keyPoints: [
      "Evolution of contract research from basic screening to integrated discovery platforms",
      "The role of advanced formulation development in accelerating global IND submissions",
      "Regulatory alignment across major international jurisdictions including US FDA, EMA, and PMDA",
      "Key infrastructural and talent investments needed to sustain global competitiveness"
    ]
  },
  {
    id: "regulatory-dialogue-perspectives",
    title: "Constructive Engagement on Global Regulatory Standards and Compliance",
    category: "Policy Resources",
    summary: "A policy resource outlining recommendations for collaborative regulatory engagement, audit readiness, and quality culture across the pharmaceutical services lifecycle.",
    publisher: "IPSO Regulatory Advisory Committee",
    date: "September 2026",
    format: "Policy Document",
    readingTime: "10 min read",
    verifiedStatus: "Official Position",
    abstract: "A synthesis of industry perspectives on fostering transparent dialogue between regulatory authorities and service providers, emphasizing data governance, continuous manufacturing inspection, and cross-border harmonization.",
    keyPoints: [
      "Framework for proactive quality metric sharing with health authorities",
      "Best practices in electronic record keeping, ALCOA+ principles, and data integrity",
      "Addressing multi-jurisdictional inspection schedules for export-focused facilities",
      "Collaborative training pathways for regulatory reviewers and industry auditors"
    ]
  },
  {
    id: "explaining-crdmo-value-chain",
    title: "Demystifying the CRDMO Value Chain: From Target Identification to Commercial Dose",
    category: "Sector Explainers",
    summary: "An accessible, evidence-led guide designed for policy stakeholders, investors, and students to understand the interconnected phases of pharmaceutical contracting.",
    publisher: "IPSO Educational Initiatives",
    date: "August 2026",
    format: "Sector Guide",
    readingTime: "8 min read",
    verifiedStatus: "Approved Resource",
    abstract: "Clear, plain-language breakdown explaining the distinct roles of CROs, CDMOs, and integrated CRDMOs in supporting innovator biotechnology and pharmaceutical enterprises worldwide.",
    keyPoints: [
      "Clarifying the boundary lines between research discovery, formulation, and commercial scale-up",
      "Why not every service provider offers end-to-end capabilities, and why specialized focus matters",
      "How contract organisations absorb technical and capacity risks for innovator biopharma",
      "The rigorous scientific checks that govern drug release at every single stage"
    ]
  },
  {
    id: "official-mandate-announcement",
    title: "Official Brief: Establishing IPSO as a Collective Voice for India's CRDMOs",
    category: "Official Updates",
    summary: "An official statement detailing the mandate, charter, and foundational priorities of the Innovative Pharmaceutical Services Organisation.",
    publisher: "IPSO Secretariat",
    date: "July 2026",
    format: "Official Brief",
    readingTime: "5 min read",
    verifiedStatus: "Official Position",
    abstract: "Outlines the foundational purpose of IPSO in representing India's contract research, development, and manufacturing organisations on the national and global stage.",
    keyPoints: [
      "Establishing a non-commercial, industry-wide representative platform",
      "Focusing exclusively on ecosystem-wide concerns rather than commercial services",
      "Commitment to evidence-conscious dialogue, factual transparency, and stakeholder consensus",
      "Guiding principles for stakeholder membership and working group participation"
    ]
  }
];

export const MANDATE_PILLARS = [
  {
    id: "representation",
    title: "Collective Representation",
    summary: "Bring common industry priorities into focus.",
    detail: "Articulating shared priorities that affect the entire ecosystem—including policy, infrastructure, and international perception—without favoring any individual enterprise.",
    icon: "Users"
  },
  {
    id: "visibility",
    title: "Sector Visibility",
    summary: "Help domestic and international stakeholders better understand the ecosystem.",
    detail: "Communicating the scientific breadth, technological depth, and rigorous quality standards of India's CRDMO sector to global biopharma sponsors, academic partners, and institutions.",
    icon: "Globe"
  },
  {
    id: "dialogue",
    title: "Evidence and Dialogue",
    summary: "Make approved information, perspectives, and policy resources accessible.",
    detail: "Publishing grounded sector research, facilitating structured forums, and supporting evidence-based policymaking that strengthens the long-term resilience of the ecosystem.",
    icon: "FileText"
  }
];

export interface Ipsomember {
  id: string;
  slotNumber: string;
  title: string;
  roleSpecialization: string;
  scopeDescription: string;
  image: string;
  verificationBadge: string;
  capabilities: string[];
  representativeName?: string;
  designation?: string;
  organizationName?: string;
  location?: string;
}

// DEMO / PLACEHOLDER DATA:
// The profiles below are entirely fictional personas and organisations created solely for UI demonstration
// of the IPSO Members showcase. They do not represent real individuals, real member companies, or actual affiliations.
// DEMO / PLACEHOLDER DATA:
// The profiles below are entirely fictional personas and organisations created solely for UI demonstration
// of the IPSO Members showcase. They do not represent real individuals, real member companies, or actual affiliations.
export const IPSO_MEMBERS: Ipsomember[] = [
  {
    id: "member-01",
    slotNumber: "01",
    title: "Charter Member 01",
    representativeName: "Dr. K. S. Ramanathan",
    designation: "VP, Discovery Chemistry",
    organizationName: "Veda Discovery Labs",
    location: "Genome Valley, Hyderabad",
    roleSpecialization: "Discovery Chemistry & Target Biology",
    scopeDescription: "Target interrogation, high-throughput screening platforms, and computational medicinal chemistry.",
    image: "/members/portrait-01.jpg",
    verificationBadge: "Charter Member Slot",
    capabilities: ["Medicinal Chemistry", "Hit-to-Lead", "Assay Development"]
  },
  {
    id: "member-02",
    slotNumber: "02",
    title: "Charter Member 02",
    representativeName: "Dr. Priyamvada Sundaram",
    designation: "Director of Bioprocess",
    organizationName: "Astra Biopharma Solutions",
    location: "Electronic City, Bengaluru",
    roleSpecialization: "Pre-Formulation & Formulation Science",
    scopeDescription: "Translational formulation screening, physicochemical profiling, and clinical batch preparation.",
    image: "/members/portrait-02.jpg",
    verificationBadge: "Charter Member Slot",
    capabilities: ["Pre-Formulation", "ICH Stability", "Phase I-III Batches"]
  },
  {
    id: "member-03",
    slotNumber: "03",
    title: "Charter Member 03",
    representativeName: "Dr. Madhavan Nambiar",
    designation: "Chief Scientific Officer",
    organizationName: "Kaveri Synthetic Technologies",
    location: "TIDEL Park, Chennai",
    roleSpecialization: "Process Chemistry & Route Scouting",
    scopeDescription: "Non-infringing synthetic route optimization, process safety metrics, and hazard evaluation.",
    image: "/members/portrait-03.jpg",
    verificationBadge: "Charter Member Slot",
    capabilities: ["Route Scouting", "Kilo-Lab Scale", "Hazard Evaluation"]
  },
  {
    id: "member-04",
    slotNumber: "04",
    title: "Charter Member 04",
    representativeName: "Dr. Revathi Raghavan",
    designation: "Head of Analytical Sciences",
    organizationName: "Sahyadri BioSciences",
    location: "Pharma City, Visakhapatnam",
    roleSpecialization: "Analytical Validation & Quality Control",
    scopeDescription: "Chromatographic development, impurity profiling, and global pharmacopeial release testing.",
    image: "/members/portrait-04.jpg",
    verificationBadge: "Charter Member Slot",
    capabilities: ["Method Validation", "Impurity Profiling", "ICH Release"]
  },
  {
    id: "member-05",
    slotNumber: "05",
    title: "Charter Member 05",
    representativeName: "R. Jayaprakash",
    designation: "VP, Commercial API Operations",
    organizationName: "Deccan Advanced Synthetics",
    location: "Cherlapally, Hyderabad",
    roleSpecialization: "Commercial API Synthesis & High Containment",
    scopeDescription: "Multi-ton commercial synthesis under rigorous cGMP containment and global regulatory standards.",
    image: "/members/portrait-05.jpg",
    verificationBadge: "Charter Member Slot",
    capabilities: ["Commercial Scale-Up", "High Containment", "Global cGMP"]
  },
  {
    id: "member-06",
    slotNumber: "06",
    title: "Charter Member 06",
    representativeName: "Dr. Shanthi Natarajan",
    designation: "Director of Regulatory CMC",
    organizationName: "Coromandel Therapeutics",
    location: "OMR Tech Corridor, Chennai",
    roleSpecialization: "Regulatory Affairs & CMC Governance",
    scopeDescription: "Global health authority dossier compilation, CTD preparation, and inspection management.",
    image: "/members/portrait-06.jpg",
    verificationBadge: "Charter Member Slot",
    capabilities: ["eCTD Dossiers", "Audit Preparation", "Global Filings"]
  },
  {
    id: "member-07",
    slotNumber: "07",
    title: "Charter Member 07",
    representativeName: "Dr. Karthik Seshadri",
    designation: "Lead, Microbial Fermentation",
    organizationName: "Nilgiri Biologics",
    location: "Biotech Park, Bengaluru",
    roleSpecialization: "Biologics & Complex Modalities",
    scopeDescription: "Upstream cell culture, downstream purification, and characterization for recombinant proteins.",
    image: "/members/portrait-07.jpg",
    verificationBadge: "Charter Member Slot",
    capabilities: ["Mammalian Culture", "Downstream Purification", "Protein Analytics"]
  },
  {
    id: "member-08",
    slotNumber: "08",
    title: "Charter Member 08",
    representativeName: "Dr. Meenakshi Venkatraman",
    designation: "Head of Peptide Synthesis",
    organizationName: "Chola Peptide Innovations",
    location: "BioNEST, Hyderabad",
    roleSpecialization: "Peptides & Oligonucleotides",
    scopeDescription: "Solid-phase chemical synthesis and high-resolution purification of therapeutic oligomers.",
    image: "/members/portrait-08.jpg",
    verificationBadge: "Charter Member Slot",
    capabilities: ["Solid-Phase Synthesis", "Oligo Cleavage", "Preparative HPLC"]
  },
  {
    id: "member-09",
    slotNumber: "09",
    title: "Charter Member 09",
    representativeName: "Dr. Anand Chandrasekhar",
    designation: "Director, Bioanalytical PK/PD",
    organizationName: "Malabar Bioanalytics",
    location: "KINFRA Biotech Park, Kochi",
    roleSpecialization: "Bioanalytical PK/PD & Safety Assays",
    scopeDescription: "Bioanalytical ligand-binding and LC-MS/MS assays to support clinical pharmacokinetic endpoints.",
    image: "/members/portrait-09.jpg",
    verificationBadge: "Charter Member Slot",
    capabilities: ["LC-MS/MS Assays", "PK/PD Profiling", "Immunogenicity"]
  },
  {
    id: "member-10",
    slotNumber: "10",
    title: "Charter Member 10",
    representativeName: "Gayathri Krishnamurthy",
    designation: "Chief Quality & Compliance Officer",
    organizationName: "Southern Pharma Alliance",
    location: "HITEC City, Hyderabad",
    roleSpecialization: "Finished Dosage Commercial Packaging & Supply",
    scopeDescription: "High-speed commercial packaging, serialization, cold-chain logistics, and global distribution.",
    image: "/members/portrait-10.jpg",
    verificationBadge: "Charter Member Slot",
    capabilities: ["Serialization", "Cold-Chain Logistics", "Global Distribution"]
  }
];
