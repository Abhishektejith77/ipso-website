// IPSO Official Approved Content Repository
// Aligned with IPSO Website Content Pack, latest Hero/About updates, and simplified section structures

export interface LeadershipMember {
  name: string;
  role: string;
  company: string;
  initials: string;
  email?: string;
  image?: string;
}

export interface FoundingMember {
  id: string;
  name: string;
  initials: string;
  logo: string;
  website: string;
  compact?: boolean;
}

export interface InitiativeItem {
  id: string;
  status: string;
  title: string;
  summary: string;
}

export interface FocusArea {
  id: string;
  title: string;
  summary: string;
  issue: string;
  action: string;
  link: string;
}

export interface PolicyRepresentation {
  id: string;
  title: string;
  summary: string;
}

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  summary: string;
}

export interface MediaArticle {
  id: string;
  outlet: string;
  headline: string;
  link: string;
}

export interface MembershipCategoryRow {
  id: string;
  category: string;
  whoFor: string;
  rights: string;
}

export interface CommitteeItem {
  id: string;
  name: string;
  summary: string;
}

export interface EventItem {
  id: string;
  status: 'Upcoming' | 'Past Convening';
  category: string;
  date: string;
  location: string;
  title: string;
  summary: string;
  featured?: boolean;
  link?: string;
}

export const BRAND_INFO = {
  name: "IPSO",
  fullName: "Innovative Pharmaceutical Services Organisation",
  tagline: "One industry. A shared voice.",
  registration: "Registered under the Telangana Societies Registration Act, 2001 (Reg. No. 1138 of 2025)",
  footerDescription:
    "The credible collective voice of India’s Contract Research, Development and Manufacturing (CRDMO) industry.",
};

export const BCG_REPORT_URL =
  "https://web-assets.bcg.com/45/16/f1efbcae4bb7a0a270fbfc9ab496/bcg-ipso-whitepaper-unleashing-the-tiger.pdf";

export const HERO_CONTENT = {
  headline:
    "The institutional voice of Indian CRDMO. Formed to turn proven capability into global standing.",
  subline:
    "IPSO was founded by India's leading CRDMO companies. It works with Government, regulators and academia on policy reform, regulatory clarity and industry-ready talent.",
  introParagraph:
    "India's CRDMO companies are trusted today with harder problems than they were a decade ago. IPSO was launched at BioAsia 2025 in Hyderabad to give that capability a collective voice, in a sector the BCG–IPSO report estimates could reach USD 25 billion by 2035.",
  buttons: {
    primary: "Explore Membership",
    primaryLink: "/membership",
    secondary: "Our Work on Policy",
    secondaryLink: "/focus-areas",
  },
};

export const CURRENT_INITIATIVES: InitiativeItem[] = [
  {
    id: "regulatory-framework",
    status: "In progress",
    title: "CRDMO Regulatory Framework",
    summary:
      "A Working Group of regulatory leaders from member companies, chaired by IPSO Co-President Manni Kantipudi, is preparing a framework that defines the CRDMO sector and proposes practical regulatory reforms for submission to the Government of India.",
  },
  {
    id: "barrier-assessment",
    status: "Under way",
    title: "Regulatory & Policy Barrier Assessment",
    summary:
      "An industry-wide survey of IPSO members to build an evidence-based record of regulatory and policy barriers, authority by authority, across research, development and manufacturing.",
  },
  {
    id: "gov-engagement",
    status: "Ongoing",
    title: "Engagement with Government",
    summary:
      "Working with the Department of Pharmaceuticals and other authorities on recognition of the CRDMO sector, easier import of research materials and faster environmental clearances.",
  },
];

export const ABOUT_CONTENT = {
  pageLead:
    "An industry-led, not-for-profit association representing India’s Contract Research, Development and Manufacturing ecosystem.",
  opening: [
    "IPSO, the Innovative Pharmaceutical Services Organisation, is the national body for India's contract research, development and manufacturing sector. Eleven of the country's leading CRDMO companies founded it as an industry-led, not-for-profit association, and it was launched at BioAsia 2025 in Hyderabad.",
    "Indian CRDMO companies are trusted with some of the most valuable science in global drug development. The capability is already here. IPSO exists to build the institutional strength around it, through policy advocacy, talent and capability development, global representation and the conditions that allow the sector to compete and innovate. This work proceeds in partnership with Government, industry and academia.",
  ],
  facts: [
    { label: "Registered under", value: "Telangana Societies Registration Act, 2001" },
    { label: "Registration number", value: "1138 of 2025" },
    { label: "Registered office", value: "Genome Valley, Shameerpet, Hyderabad" },
    { label: "Founding members", value: "Eleven CRDMO companies" },
  ],
  storyHeadline:
    "Indian CRDMO has reached the point where capability is established. The question now is how far that capability can travel.",
  story: [
    "Across laboratories, development programmes and manufacturing plants, Indian companies are solving harder problems for global pharmaceutical customers than they were a decade ago. The sector has built scientific depth, and the operating maturity to be trusted with work that gets repeated.",
    "But the strength of a sector is also decided by the conditions around it. IPSO was formed by companies that understand the science, the investment and the operating realities, to take those realities into the rooms where the sector’s future is decided.",
  ],
  purpose:
    "To provide a credible collective voice for India’s CRDMO industry and strengthen its contribution to global pharmaceutical research, development and manufacturing.",
  vision:
    "A globally trusted, innovation-led Indian CRDMO industry, with the potential to reach USD 22–25 billion by 2035 and emerge as a national strength in science, advanced manufacturing and economic growth.",
  mission:
    "To represent India’s CRDMO industry, shape enabling policy, advance scientific and operational excellence, build industry-ready talent, and foster collaboration across industry, Government and academia.",
  values: [
    { title: "Earned authority", detail: "Positions grounded in operating experience." },
    { title: "Innovation with value", detail: "Innovation that strengthens customer outcomes and competitiveness." },
    { title: "Shared responsibility", detail: "Collective strength for the whole sector, not any single member." },
    { title: "Responsible growth", detail: "Greener, resource-conscious practice." },
  ],
  governance: [
    "IPSO is registered under the Telangana Societies Registration Act, 2001 (Reg. No. 1138 of 2025) and operates under its Memorandum of Association and Bye-Laws. It is governed by an Executive Committee drawn from its Core Members, which sets the association’s direction, approves its budget, policy positions and admission of new members, and meets regularly.",
    "IPSO’s governance policies — including a Code of Conduct, a Conflict of Interest Policy and competition-law safeguards — protect its not-for-profit, public-interest character and ensure neutrality among members.",
  ],
  governanceFacts: [
    { label: "Executive Committee", value: "One representative from each Core Member" },
    { label: "Office-bearers", value: "Two Co-Presidents, Secretary, Treasurer" },
    { label: "Committees", value: "Member-led committees and working groups" },
    { label: "Secretariat", value: "Full-time, led by the Director" },
  ],
  ecosystem: [
    "India’s CRDMO sector provides discovery, development, analytical and manufacturing services to pharmaceutical and biotech companies worldwide. India holds an estimated 2–3% of a global CRDMO market worth USD 140–145 billion.",
    "The BCG–IPSO report sees the sector’s potential to grow from around USD 3–3.5 billion today to USD 22–25 billion by 2035, supported by scientific depth, cost competitiveness and a maturing innovation base. Realising that potential calls for investment, talent, supply-chain strength and enabling policy — the agenda IPSO exists to advance.",
  ],
  ecosystemMetrics: [
    { value: "USD 140–145 bn", label: "Global CRDMO market", accent: "green" },
    { value: "2–3%", label: "India’s estimated share today", accent: "green" },
    { value: "~15%", label: "Potential annual growth to 2035", accent: "green" },
    { value: "USD 22–25 bn", label: "Potential sector size by 2035", accent: "orange" },
  ],
};

export const LEADERSHIP: LeadershipMember[] = [
  {
    name: "Manni Kantipudi",
    role: "Co-President",
    company: "Aragen Life Sciences",
    initials: "MK",
  },
  {
    name: "Siddharth Mittal",
    role: "Co-President",
    company: "Syngene International",
    initials: "SM",
  },
  {
    name: "Vamshi Maddipatla",
    role: "Secretary",
    company: "Laxai Life Sciences",
    initials: "VM",
  },
  {
    name: "Sivaramakrishna Chittor",
    role: "Treasurer",
    company: "Sai Life Sciences",
    initials: "SC",
  },
];

export const SECRETARIAT: LeadershipMember[] = [
  {
    name: "Narender Mergu",
    role: "Director",
    company: "IPSO Secretariat",
    initials: "NM",
    email: "director@ipso.in",
  },
];

export const FOUNDING_MEMBERS: FoundingMember[] = [
  {
    id: "anthem",
    name: "Anthem Biosciences",
    initials: "AB",
    logo: "/member-logos/anthem.png",
    website: "https://www.anthembio.com",
  },
  {
    id: "aragen",
    name: "Aragen Life Sciences",
    initials: "AL",
    logo: "/member-logos/aragen.svg",
    website: "https://www.aragen.com",
  },
  {
    id: "aurigene",
    name: "Aurigene Pharmaceutical Services",
    initials: "AP",
    logo: "/member-logos/aurigene.png",
    website: "https://www.aurigeneservices.com",
  },
  {
    id: "jubilant",
    name: "Jubilant Biosys",
    initials: "JB",
    logo: "/member-logos/jubilant.png",
    website: "https://www.jubilantbiosys.com",
  },
  {
    id: "laxai",
    name: "Laxai Life Sciences",
    initials: "LL",
    logo: "/member-logos/laxai.png",
    website: "https://www.laxai.com",
  },
  {
    id: "neuland",
    name: "Neuland Laboratories",
    initials: "NL",
    logo: "/member-logos/neuland.svg",
    website: "https://www.neulandlabs.com",
  },
  {
    id: "o2h",
    name: "o2h discovery",
    initials: "o2h",
    logo: "/member-logos/o2h.svg",
    website: "https://o2hdiscovery.co",
  },
  {
    id: "piramal",
    name: "Piramal Pharma Solutions",
    initials: "PP",
    logo: "/member-logos/piramal.svg",
    website: "https://www.piramalpharmasolutions.com",
  },
  {
    id: "sai",
    name: "Sai Life Sciences",
    initials: "SL",
    logo: "/member-logos/sai.png",
    website: "https://www.sailife.com",
    compact: true,
  },
  {
    id: "syngene",
    name: "Syngene International",
    initials: "SI",
    logo: "/member-logos/syngene.svg",
    website: "https://www.syngeneintl.com",
  },
  {
    id: "tcg",
    name: "TCG Lifesciences",
    initials: "TL",
    logo: "/member-logos/tcg.png",
    website: "https://www.tcgls.com",
  },
];

export const FOCUS_AREAS: FocusArea[] = [
  {
    id: "policy-advocacy",
    title: "Policy & Advocacy",
    summary:
      "Shaping policy and regulation that enable innovation, investment and growth.",
    issue:
      "CRDMOs are regulated under rules written for companies that make and sell their own products, which do not fit a service business handling many client molecules.",
    action:
      "The Working Group on the CRDMO Regulatory Framework, the member-wide Barrier Assessment, and engagement with the Department of Pharmaceuticals.",
    link: "/insights#policy",
  },
  {
    id: "sector-competitiveness",
    title: "Sector Competitiveness",
    summary:
      "Advancing quality, technology, operational excellence and ease of doing science.",
    issue:
      "Global customers compare India with other destinations on speed, quality and cost of doing science.",
    action:
      "Benchmarking the sector through the BCG–IPSO report and taking members’ operating priorities to Government.",
    link: "/insights#publications",
  },
  {
    id: "talent-capability",
    title: "Talent & Capability Building",
    summary:
      "Deepening the talent base through industry–academia collaboration and skilling.",
    issue:
      "Growth to 2035 depends on a much larger pool of industry-ready scientists and engineers.",
    action:
      "The HR Committee brings members together on skilling and links with academia.",
    link: "/membership#committees",
  },
  {
    id: "ecosystem-collaboration",
    title: "Ecosystem Collaboration",
    summary:
      "Strengthening the local support base: supply chain, infrastructure and suppliers.",
    issue:
      "Research and process materials, equipment and services often have to be imported, with slow approvals.",
    action:
      "The Supply Chain Committee and engagement on simpler import routes for research materials.",
    link: "/insights#policy",
  },
  {
    id: "global-engagement",
    title: "Global Engagement",
    summary:
      "Positioning India as a trusted destination for pharmaceutical research, development and manufacturing.",
    issue:
      "The sector’s capability is not yet matched by its visibility with global customers and partners.",
    action:
      "Presenting the collective case for Indian CRDMO at national and international forums, starting with BioAsia.",
    link: "/insights#news",
  },
];

export const POLICY_REPRESENTATIONS: PolicyRepresentation[] = [
  {
    id: "rep-crdmo-framework",
    title: "CRDMO regulatory framework",
    summary:
      "Recognition and a clear definition of the CRDMO sector, with regulation suited to research, development and manufacturing services.",
  },
  {
    id: "rep-imports",
    title: "Import of research and process materials",
    summary:
      "Simpler, faster import routes for materials used in CRDMO research and manufacturing.",
  },
  {
    id: "rep-environmental-clearances",
    title: "Environmental clearances",
    summary:
      "Consent approaches that fit multi-product CRDMO facilities rather than single-product plants.",
  },
  {
    id: "rep-ease-of-science",
    title: "Ease of doing science",
    summary:
      "Reducing the number and sequence of approvals that slow down research timelines.",
  },
];

export const NEWS_UPDATES: NewsItem[] = [
  {
    id: "news-launch",
    date: "February 2025",
    title: "IPSO launched at BioAsia 2025, Hyderabad",
    summary:
      "Eleven of India’s leading CRDMO companies came together to form IPSO, the national body for the sector.",
  },
  {
    id: "news-report",
    date: "February 2025",
    title: "BCG–IPSO report sets out a USD 22–25 billion opportunity",
    summary:
      "“Unleashing the Tiger”, released at the launch, sets out the sector’s potential by 2035 and the conditions needed to reach it.",
  },
  {
    id: "news-gov",
    date: "2026",
    title: "IPSO engages Government on CRDMO import and supply-chain regulation",
    summary:
      "IPSO has been contributing industry inputs to the Department of Pharmaceuticals on licensing processes that affect research and manufacturing imports.",
  },
];

export const MEDIA_COVERAGE: MediaArticle[] = [
  {
    id: "media-1",
    outlet: "Contract Pharma",
    headline: "India’s Top 11 Leading CRDMOs Join Forces to Launch IPSO",
    link: "https://www.contractpharma.com/breaking-news/indias-top-11-leading-crdmos-join-forces-to-launch-ipso/",
  },
  {
    id: "media-2",
    outlet: "BioSpectrum India",
    headline: "Eleven CRDMOs collaborate to form dedicated industry body IPSO",
    link: "https://www.biospectrumindia.com/news/16/25735/eleven-crdmos-collaborate-to-form-dedicated-industry-body-ipso.html",
  },
  {
    id: "media-3",
    outlet: "Business Standard",
    headline: "India’s CRDMO sector looks to touch $25 bn by 2035",
    link: "https://www.business-standard.com/industry/news/india-s-crdmo-sector-looks-to-expand-looks-to-touch-25-bn-by-2035-report-125022500655_1.html",
  },
  {
    id: "media-4",
    outlet: "BioPharm International",
    headline: "India CRDMO Sector Could Grow to $25 Billion by 2035",
    link: "https://www.biopharminternational.com/view/india-crdmo-sector-could-grow-25-billion-2035-report",
  },
  {
    id: "media-5",
    outlet: "Aragen Life Sciences",
    headline: "Industry Leaders Drive CRDMO Reform, Unite Under IPSO",
    link: "https://www.aragen.com/news/industry-leaders-drive-crdmo-reform-unite-under-ipso-for-a-transformational-leap/",
  },
  {
    id: "media-6",
    outlet: "BioSpectrum (interview)",
    headline:
      "IPSO expects the govt to help set up infrastructure dedicated to the Indian CRDMO industry",
    link: "https://www.magzter.com/stories/business/Bio-Spectrum/IPSO-EXPECTS-THE-GOVT-TO-HELP-SET-UP-INFRASTRUCTURE-DEDICATED-TO-THE-INDIAN-CRDMO-INDUSTRY",
  },
];

export const COMMITTEES: CommitteeItem[] = [
  {
    id: "hr",
    name: "HR Committee",
    summary: "Talent, skilling and industry–academia links for the sector.",
  },
  {
    id: "supply-chain",
    name: "Supply Chain Committee",
    summary: "Imports, materials and the local supplier base.",
  },
  {
    id: "government",
    name: "Government Committee",
    summary: "Coordinating the sector’s engagement with Government.",
  },
  {
    id: "regulatory-wg",
    name: "Working Group on the CRDMO Regulatory Framework",
    summary: "Regulatory leaders from member companies, chaired by Manni Kantipudi.",
  },
];

export const MEMBERSHIP_CONTENT = {
  intro:
    "IPSO is a collective-good body, not a commercial service provider. Members join to shape the sector’s operating environment together: a stronger voice in policy, a more enabling ecosystem and a deeper talent base.",
  coreEligibility: [
    "At least 50% of annual revenue from CRDMO operations, or a minimum ₹100 crore CRDMO turnover in the preceding year",
    "Owned and controlled within India",
    "A public or private company registered and operating in India",
    "Disclosure of the motivation for joining",
  ],
  admissionNote:
    "Admission is by a vote of existing Core Members (51% or more), with the final approval of both Co-Presidents.",
  documentsNote:
    "Fees and the full application process are set out in the Membership & Fee Schedule (Edition 2026–27).",
  steps: [
    { title: "Express interest", detail: "Use the short form below." },
    {
      title: "Confirm category",
      detail: "The Secretariat confirms your category and sends Form A with the evidence checklist.",
    },
    { title: "Apply", detail: "Submit Form A with supporting documents." },
    { title: "Approval", detail: "By the Core Members and both Co-Presidents." },
    {
      title: "Welcome",
      detail: "Membership starts on payment and signed onboarding declarations.",
    },
  ],
  membersIntro: "IPSO was founded by eleven of India’s leading CRDMO companies.",
  committeesIntro:
    "IPSO’s work is carried out through member-led committees. Members contribute through the committees relevant to them.",
};

export const MEMBERSHIP_CATEGORY_ROWS: MembershipCategoryRow[] = [
  {
    id: "core",
    category: "Core Member",
    whoFor:
      "CRDMO companies that meet the financial and Indian-ownership criteria. The eleven founders are Core Members.",
    rights: "Full voting rights; eligible for the Executive Committee",
  },
  {
    id: "associate",
    category: "Associate Member",
    whoFor:
      "CRDMO-sector organisations that support IPSO’s objectives but do not meet the Core criteria",
    rights:
      "Voting rights where drawn from the CRDMO industry; not eligible for the Executive Committee",
  },
];

export const IPSO_OFFICES = {
  secretariat: {
    title: "Secretariat office",
    address:
      "#347, 3rd Floor, ALT.F Coworking, 1-10-176, Opp. Hyderabad Public School, Mayur Marg, Begumpet, Hyderabad 500016, Telangana",
  },
  registered: {
    title: "Registered office",
    address:
      "KSP 9000, Block 7 & 8, MN Park, Synergy Square 2, Genome Valley, Kolthur, Shameerpet, Medchal District, Hyderabad 500078, Telangana",
  },
  contact: {
    intro:
      "Get in touch with the IPSO Secretariat for membership, partnership, Government or media enquiries.",
    email: "director@ipso.in",
    responseTarget: "We aim to respond within three working days.",
  },
};

export const EVENTS_LIST: EventItem[] = [
  {
    id: "annual-crdmo-dialogue",
    status: "Upcoming",
    category: "Policy & Regulatory",
    date: "May 2026",
    location: "New Delhi",
    title: "IPSO Annual CRDMO Policy & Regulatory Dialogue",
    summary:
      "Senior leadership convening bringing together member CEOs, the Department of Pharmaceuticals, and regulatory heads to review the CRDMO Regulatory Framework and multi-product clearance pathways.",
    featured: true,
  },
  {
    id: "regulatory-sandbox-workshop",
    status: "Upcoming",
    category: "Regulatory Working Group",
    date: "June 2026",
    location: "Hyderabad",
    title: "CRDMO Regulatory Framework & Sandbox Workshop",
    summary:
      "Technical working group session chaired with regulatory leaders across founding members to consolidate evidence from the Barrier Assessment across discovery, development, and GMP manufacturing.",
  },
  {
    id: "supply-chain-import-forum",
    status: "Upcoming",
    category: "Supply Chain Committee",
    date: "July 2026",
    location: "Bengaluru",
    title: "Research Material & Precious Metal Import Facilitation Forum",
    summary:
      "Operational roundtable on CTH 2843 import mechanisms, animal-derived research material licensing, and resilient local supplier networks for Indian CRDMO operations.",
  },
  {
    id: "talent-academia-conclave",
    status: "Upcoming",
    category: "HR & Talent Committee",
    date: "August 2026",
    location: "Hyderabad",
    title: "Industry–Academia CRDMO Talent & Skilling Conclave",
    summary:
      "Collaborative forum uniting HR leaders from IPSO member companies with premier chemistry, biotechnology, and process engineering institutions on industry-ready curricula.",
  },
  {
    id: "bioasia-2025-launch",
    status: "Past Convening",
    category: "Sector Launch",
    date: "February 2025",
    location: "BioAsia · Hyderabad",
    title: "Official Launch of IPSO & BCG–IPSO Report Release",
    summary:
      "Eleven of India’s leading CRDMO companies launched IPSO at BioAsia 2025 alongside the BCG–IPSO white paper “Unleashing the Tiger: The Indian CRDMO Sector”.",
    link: "/insights#news-launch",
  },
];
