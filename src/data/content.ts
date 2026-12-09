// IPSO Official Approved Content Repository
// Strictly aligned to the IPSO Website Content Pack and https://ipso.in/#membership

export interface LeadershipMember {
  name: string;
  role: string;
  company: string;
  image?: string;
}

export interface FoundingMember {
  id: string;
  name: string;
}

export interface FocusArea {
  id: string;
  title: string;
  summary: string;
}

export interface PolicyRepresentation {
  id: string;
  title: string;
  summary: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
}

export interface MediaArticle {
  id: string;
  outlet: string;
  headline: string;
  link: string;
}

export const BRAND_INFO = {
  name: "IPSO",
  fullName: "Innovative Pharmaceutical Services Organisation",
  tagline: "One industry. A shared voice.",
  registration: "Telangana Societies Registration Act, 2001 (Reg. No. 1138 of 2025)",
  footerDescription: "IPSO is the credible collective voice of India’s Contract Research, Development and Manufacturing (CRDMO) industry — strengthening its contribution to global pharmaceutical research, development and manufacturing.",
};

export const BCG_REPORT_URL =
  "https://web-assets.bcg.com/45/16/f1efbcae4bb7a0a270fbfc9ab496/bcg-ipso-whitepaper-unleashing-the-tiger.pdf";

export const HERO_CONTENT = {
  headline: "The institutional voice of Indian CRDMO. Formed to turn proven capability into global standing.",
  subline: "IPSO was founded by India's leading CRDMO companies. It works with Government, regulators and academia on policy reform, regulatory clarity and industry-ready talent.",
  introParagraph: "India's CRDMO companies are trusted today with harder problems than they were a decade ago. IPSO was launched at BioAsia 2025 in Hyderabad to give that capability a collective voice, in a sector the BCG–IPSO report estimates could reach USD 25 billion by 2035.",
  buttons: {
    primary: "Explore Membership",
    primaryLink: "/membership",
    secondary: "Our Work on Policy",
    secondaryLink: "/focus-areas"
  }
};

export const ABOUT_CONTENT = {
  opening: [
    "IPSO, the Innovative Pharmaceutical Services Organisation, is the national body for India's contract research, development and manufacturing sector. Eleven of the country's leading CRDMO companies founded it as an industry-led, not-for-profit association, and it was launched at BioAsia 2025 in Hyderabad.",
    "Indian CRDMO companies are trusted with some of the most valuable science in global drug development. The capability is already here. IPSO exists to build the institutional strength around it, through policy advocacy, talent and capability development, global representation and the conditions that allow the sector to compete and innovate. This work proceeds in partnership with Government, industry and academia."
  ],
  registrationDetail: "IPSO is registered under the Telangana Societies Registration Act, 2001 (Reg. No. 1138 of 2025), with its registered office at Genome Valley, Shameerpet, Hyderabad.",

  objectives: [
    "To develop the CRDMO sector in India — addressing industry issues and working with Government, regulators, academia and other bodies to shape enabling law and governance, as a united body.",
    "To provide a foundation for members to work together, under mutual consent, on common industry concerns such as strengthening the local support ecosystem for efficient, effective operations.",
    "To work with Government and regulatory bodies to solve common policy, regulatory and legal challenges in the CRDMO industry, consistent with each member’s mission and ethical standards.",
    "To nurture academia–industry collaboration in India, supporting members in developing improved solutioning capabilities."
  ],

  story: [
    "Indian CRDMO has reached the point where capability is established. The question now is how far that capability can travel.",
    "Across laboratories, development programmes and manufacturing plants, Indian companies are solving harder problems for global pharmaceutical customers than they were a decade ago. The sector has built scientific depth, and the operating maturity to be trusted with work that gets repeated. What is available next is larger — higher-value work, deeper innovation partnerships, and a more consequential place in global pharmaceutical development.",
    "But the strength of a sector is also decided by the conditions around it. This is where IPSO comes in: a credible voice of its own for Indian CRDMO, formed by companies that understand the science, the investment and the operating realities, and able to take those realities into the rooms where the sector’s future is decided. A voice with consequence."
  ],

  purpose: "To provide a credible collective voice for India’s CRDMO industry and strengthen its contribution to global pharmaceutical research, development and manufacturing.",
  vision: "A globally trusted, innovation-led Indian CRDMO industry, with the potential to reach $22–25 billion by 2035 and emerge as a national strength in science, advanced manufacturing and economic growth.",
  mission: "To represent India’s CRDMO industry, shape enabling policy, advance scientific and operational excellence, build industry-ready talent, and foster collaboration across industry, Government and academia.",

  governance: "IPSO is governed by a two-tier structure under its Bye-Laws: an Executive Committee, drawn from the Core Members, which sets direction, approves budgets and admissions and meets at least quarterly; and a General Body working through chapter-wise working groups. The association operates under a Memorandum and Rules registered with the Registrar of Societies, supported by governance policies — including a Code of Conduct, and competition-law compliance — that protect its not-for-profit, public-interest character.",

  ecosystem: "India’s CRDMO sector — Contract Research, Development and Manufacturing — provides discovery, development, analytical and manufacturing services to pharmaceutical and biotech companies worldwide. India holds an estimated 2–3% of a global CRDMO market worth USD 140–145 billion. The BCG–IPSO report sees the Indian CRDMO sector’s potential to grow from around USD 3–3.5 billion today to USD 22–25 billion by 2035 — growth of roughly 15% a year — supported by scientific depth, cost competitiveness and a maturing innovation base. Realising that potential calls for investment, talent, supply-chain strength and enabling policy — the agenda IPSO exists to advance."
};

export const LEADERSHIP: LeadershipMember[] = [
  {
    name: "Manni Kantipudi",
    role: "Co-President",
    company: "Aragen Life Sciences"
  },
  {
    name: "Siddharth Mittal",
    role: "Co-President",
    company: "Syngene International"
  },
  {
    name: "Vamshi Maddipatla",
    role: "Secretary",
    company: "Laxai Life Sciences"
  },
  {
    name: "Sivaramakrishna Chittor",
    role: "Treasurer",
    company: "Sai Life Sciences"
  }
];

export const SECRETARIAT: LeadershipMember[] = [
  {
    name: "Mergu Narender",
    role: "Director, Secretariat",
    company: "IPSO"
  }
];

export const FOUNDING_MEMBERS: FoundingMember[] = [
  { id: "syngene", name: "Syngene International" },
  { id: "aragen", name: "Aragen Life Sciences" },
  { id: "sai", name: "Sai Life Sciences" },
  { id: "laxai", name: "Laxai Life Sciences" },
  { id: "aurigene", name: "Aurigene" },
  { id: "anthem", name: "Anthem Biosciences" },
  { id: "jubilant", name: "Jubilant Biosys" },
  { id: "piramal", name: "Piramal Pharma Solutions" },
  { id: "tcg", name: "TCG Lifesciences" },
  { id: "neuland", name: "Neuland Laboratories" },
  { id: "o2h", name: "O2H Discovery" }
];

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: "policy-advocacy",
    title: "Policy & Advocacy",
    summary: "Shaping policy and regulation that enable innovation, investment and growth — bringing the industry’s operating experience to Government and regulators."
  },
  {
    id: "sector-competitiveness",
    title: "Sector Competitiveness",
    summary: "Advancing quality, technology, operational excellence and ease of doing science across India’s CRDMO capability."
  },
  {
    id: "talent-capability",
    title: "Talent & Capability Building",
    summary: "Deepening the talent base through industry–academia collaboration, skilling and knowledge sharing."
  },
  {
    id: "ecosystem-collaboration",
    title: "Ecosystem Collaboration",
    summary: "Strengthening the local support base — supply chain, infrastructure and suppliers — through shared industry action."
  },
  {
    id: "global-engagement",
    title: "Global Engagement",
    summary: "Positioning India as the world’s most trusted destination for pharmaceutical research, development and manufacturing."
  }
];

export const POLICY_REPRESENTATIONS: PolicyRepresentation[] = [
  {
    id: "rep-precious-metals",
    title: "Import policy — precious metals",
    summary: "Representation via the Department of Pharmaceuticals on import of precious metals (CTH 2843) used in CRDMO processes; DGFT engagement towards a facilitated import mechanism for the sector."
  },
  {
    id: "rep-sanitary-materials",
    title: "Import policy — sanitary materials",
    summary: "Engagement with the Department of Animal Husbandry on sanitary imports of animal-derived research materials, towards a workable licensing route."
  },
  {
    id: "rep-environmental-clearances",
    title: "Environmental clearances",
    summary: "Representation to pollution-control authorities for load / mass-balance-based consent for CRDMO facilities, rather than product-specific consent (building on IPSO’s 31 Aug 2026 submission to the DoP)."
  },
  {
    id: "rep-crdmo-framework",
    title: "CRDMO regulatory framework",
    summary: "Working with Government towards recognition and a clear definition of the CRDMO sector, including a proposed regulatory sandbox."
  }
];

export const NEWS_UPDATES: NewsItem[] = [
  {
    id: "news-1",
    title: "IPSO launched at BioAsia 2025, Hyderabad.",
    summary: "Eleven of India’s leading CRDMO companies came together to form IPSO, the national body for the sector, alongside the release of the BCG–IPSO report on the sector’s USD 22–25 billion potential by 2035."
  },
  {
    id: "news-2",
    title: "IPSO engages Government on CRDMO import and supply-chain regulation.",
    summary: "IPSO has been contributing industry inputs to the Department of Pharmaceuticals on licensing processes affecting research and manufacturing imports."
  }
];

export const MEDIA_COVERAGE: MediaArticle[] = [
  {
    id: "media-1",
    outlet: "Contract Pharma",
    headline: "India’s Top 11 Leading CRDMOs Join Forces to Launch IPSO",
    link: "https://www.contractpharma.com/breaking-news/indias-top-11-leading-crdmos-join-forces-to-launch-ipso/"
  },
  {
    id: "media-2",
    outlet: "BioSpectrum India",
    headline: "Eleven CRDMOs collaborate to form dedicated industry body IPSO",
    link: "https://www.biospectrumindia.com/news/16/25735/eleven-crdmos-collaborate-to-form-dedicated-industry-body-ipso.html"
  },
  {
    id: "media-3",
    outlet: "Business Standard",
    headline: "India’s CRDMO sector looks to touch $25 bn by 2035",
    link: "https://www.business-standard.com/industry/news/india-s-crdmo-sector-looks-to-expand-looks-to-touch-25-bn-by-2035-report-125022500655_1.html"
  },
  {
    id: "media-4",
    outlet: "BioPharm International",
    headline: "India CRDMO Sector Could Grow to $25 Billion by 2035",
    link: "https://www.biopharminternational.com/view/india-crdmo-sector-could-grow-25-billion-2035-report"
  },
  {
    id: "media-5",
    outlet: "Aragen Life Sciences",
    headline: "Industry Leaders Drive CRDMO Reform, Unite Under IPSO",
    link: "https://www.aragen.com/news/industry-leaders-drive-crdmo-reform-unite-under-ipso-for-a-transformational-leap/"
  },
  {
    id: "media-6",
    outlet: "BioSpectrum Interview",
    headline: "IPSO expects the govt to help set up infrastructure dedicated to the Indian CRDMO industry",
    link: "https://www.magzter.com/stories/business/Bio-Spectrum/IPSO-EXPECTS-THE-GOVT-TO-HELP-SET-UP-INFRASTRUCTURE-DEDICATED-TO-THE-INDIAN-CRDMO-INDUSTRY"
  }
];

export const COMMITTEES = [
  "Policy",
  "Supply Chain",
  "HR & Talent"
];

export const MEMBERSHIP_CONTENT = {
  intro: "IPSO is a collective-good body, not a commercial service provider. Members join to shape the sector’s operating environment together — a stronger voice in policy, a more enabling ecosystem, and a deeper talent base. Membership is open to organisations working in the CRDMO sector that support IPSO’s objectives, and is offered under two categories.",
  categoriesIntro: "IPSO brings together India’s Contract Research, Development and Manufacturing (CRDMO) companies on a common platform to strengthen the industry through collective representation, collaboration and knowledge sharing. Membership is offered under two categories.",
  steps: [
    "1. Express interest using the form below.",
    "2. The Secretariat confirms the category you qualify for and sends Form A with the evidence checklist.",
    "3. You submit the application with supporting documents.",
    "4. The membership is confirmed on approval by the Core Members and both Co-Presidents.",
    "5. Membership takes effect on payment and signed onboarding declarations."
  ],
  membersIntro: "IPSO was founded by eleven of India’s leading CRDMO companies.",
  committeesIntro: "IPSO’s work is carried out through member-led committees, each focused on a part of the sector’s agenda — for example policy and advocacy, supply chain, and talent and capability. Members contribute their expertise through the committees relevant to them."
};

export const MEMBERSHIP_CATEGORIES = [
  {
    id: "core",
    title: "Core Membership",
    eligibility: "Indian CRDMO and CDMO companies that meet the eligibility criteria under the IPSO Bye-Laws.",
    benefits: [
      "Participate in IPSO governance",
      "Exercise voting rights",
      "Be eligible to hold office",
      "Shape industry priorities through committees and working groups",
      "Contribute to policy advocacy and industry representation"
    ]
  },
  {
    id: "associate",
    title: "Associate Membership",
    eligibility: "Organisations working in the CRDMO sector that support IPSO’s objectives but do not meet the Core Membership criteria.",
    benefits: [
      "Participate in IPSO activities and initiatives",
      "Engage in committees and working groups",
      "Access industry knowledge and networking opportunities",
      "Collaborate with member companies",
      "Gain visibility within the IPSO ecosystem"
    ],
    note: "Associate Members drawn from the CRDMO industry are entitled to voting rights, as provided under the IPSO Bye-Laws."
  }
];

export const IPSO_OFFICES = {
  secretariat: {
    title: "Secretariat Office (correspondence)",
    address: "#347, 3rd Floor, ALT.F Coworking, 1-10-176, Opp. Hyderabad Public School, Mayur Marg, Begumpet, Hyderabad 500016, Telangana"
  },
  registered: {
    title: "Registered Office",
    address: "KSP 9000, Block 7 & 8, MN Park, Synergy Square 2, Genome Valley, Kolthur, Shameerpet, Medchal District, Hyderabad 500078, Telangana"
  },
  contact: {
    intro: "Get in touch with the IPSO Secretariat — for membership, partnership, Government or media enquiries.",
    email: "director@ipso.in",
    responseTarget: "We aim to respond within three working days."
  }
};

// Backward compatibility exports
export type Ipsomember = FoundingMember;
export const IPSO_MEMBERS = FOUNDING_MEMBERS;
