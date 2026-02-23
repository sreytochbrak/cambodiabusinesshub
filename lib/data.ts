export interface Customer {
  id: string
  name: string
  email: string
  company: string
  role: string
  phone: string
  avatar: string
}

export interface InboxItem {
  id: string
  type: "sent" | "received" | "update"
  from: { name: string; company: string; avatar: string }
  to: { name: string; company: string; avatar: string }
  purpose: "Collaborate" | "Invest" | "Become Customer" | "Platform Update"
  status: "New" | "Reviewed" | "Responded" | "Pending"
  date: string
  subject: string
  message: string
  role: "customer" | "startup" | "both"
}

export type VerificationStatus = "Pending" | "Approved" | "Rejected"

export interface BusinessSubmission {
  id: string
  businessName: string
  ownerName: string
  ownerEmail: string
  phone: string
  industry: string
  fundingStage: string
  location: string
  tagline: string
  description: string
  website: string
  documents: string[]
  registeredAt: string
  verificationStatus: VerificationStatus
  verifiedAt?: string
  rejectionReason?: string
  logo: string
}

export interface Startup {
  id: string
  name: string
  tagline: string
  description: string
  industry: string
  fundingStage: string
  location: string
  verified: boolean
  logo: string
  services: string[]
  team: {
    name: string
    role: string
    image: string
  }[]
  founded: string
  employees: string
  website: string
}

export const categories = [
  { name: "Technology", icon: "monitor", count: 42 },
  { name: "Food & Beverage", icon: "utensils", count: 28 },
  { name: "Education", icon: "graduation-cap", count: 19 },
  { name: "Finance", icon: "landmark", count: 31 },
  { name: "Retail", icon: "shopping-bag", count: 15 },
  { name: "Healthcare", icon: "heart-pulse", count: 12 },
  { name: "Agriculture", icon: "sprout", count: 22 },
  { name: "Real Estate", icon: "building-2", count: 9 },
]

export const industries = [
  "Technology",
  "Food & Beverage",
  "Education",
  "Finance",
  "Retail",
  "Healthcare",
  "Agriculture",
  "Real Estate",
]

export const fundingStages = [
  "Pre-Seed",
  "Seed",
  "Series A",
  "Series B",
  "Growth",
  "Bootstrapped",
]

export const startups: Startup[] = [
  {
    id: "khmer-tech",
    name: "KhmerTech Solutions",
    tagline: "Building Cambodia's digital future",
    description:
      "KhmerTech Solutions is a leading software development company based in Phnom Penh, specializing in enterprise solutions, mobile applications, and cloud infrastructure for Cambodian businesses transitioning to digital platforms.",
    industry: "Technology",
    fundingStage: "Series A",
    location: "Phnom Penh",
    verified: true,
    logo: "KT",
    services: [
      "Custom Software Development",
      "Cloud Migration",
      "Mobile App Development",
      "IT Consulting",
    ],
    team: [
      { name: "Sok Dara", role: "Founder & CEO", image: "SD" },
      { name: "Chea Maly", role: "Marketing Lead", image: "CM" },
      { name: "Heng Vibol", role: "Sales Director", image: "HV" },
    ],
    founded: "2021",
    employees: "25-50",
    website: "khmertech.com",
  },
  {
    id: "angkor-eats",
    name: "Angkor Eats",
    tagline: "Authentic Cambodian cuisine, delivered fresh",
    description:
      "Angkor Eats is a food-tech startup revolutionizing the Cambodian food delivery market. We connect local restaurants with customers through our innovative platform, supporting local food businesses while providing convenient delivery services.",
    industry: "Food & Beverage",
    fundingStage: "Seed",
    location: "Siem Reap",
    verified: true,
    logo: "AE",
    services: [
      "Food Delivery Platform",
      "Restaurant Management Software",
      "Catering Services",
    ],
    team: [
      { name: "Pich Sokha", role: "Founder & CEO", image: "PS" },
      { name: "Nhem Srey", role: "Marketing Lead", image: "NS" },
      { name: "Kim Vanna", role: "Sales Contact", image: "KV" },
    ],
    founded: "2022",
    employees: "10-25",
    website: "angkoreats.com",
  },
  {
    id: "mekong-learn",
    name: "MekongLearn",
    tagline: "Education for every Cambodian",
    description:
      "MekongLearn is an EdTech platform providing accessible, high-quality online education to Cambodian students. Our platform offers courses in Khmer and English, covering K-12 education, vocational training, and professional development.",
    industry: "Education",
    fundingStage: "Pre-Seed",
    location: "Phnom Penh",
    verified: false,
    logo: "ML",
    services: [
      "Online Learning Platform",
      "Tutoring Services",
      "Corporate Training",
      "Certification Programs",
    ],
    team: [
      { name: "Thy Rachana", role: "Founder & CEO", image: "TR" },
      { name: "Soeur Panha", role: "Marketing Lead", image: "SP" },
      { name: "Lim Bunheng", role: "Sales Contact", image: "LB" },
    ],
    founded: "2023",
    employees: "5-10",
    website: "mekonglearn.com",
  },
  {
    id: "bayon-finance",
    name: "Bayon Finance",
    tagline: "Smart financial solutions for growing businesses",
    description:
      "Bayon Finance provides innovative fintech solutions for Cambodian SMEs, including digital payment processing, micro-lending platforms, and financial management tools designed specifically for the local market.",
    industry: "Finance",
    fundingStage: "Series B",
    location: "Phnom Penh",
    verified: true,
    logo: "BF",
    services: [
      "Digital Payments",
      "SME Lending",
      "Financial Analytics",
      "Payment Gateway Integration",
    ],
    team: [
      { name: "Chan Sopheap", role: "Founder & CEO", image: "CS" },
      { name: "Meas Rotha", role: "Marketing Lead", image: "MR" },
      { name: "Yim Sambo", role: "Sales Director", image: "YS" },
    ],
    founded: "2020",
    employees: "50-100",
    website: "bayonfinance.com",
  },
  {
    id: "green-mekong",
    name: "Green Mekong",
    tagline: "Sustainable agriculture for the future",
    description:
      "Green Mekong is an agritech startup leveraging technology to improve agricultural productivity in Cambodia. We provide smart farming solutions, crop monitoring tools, and connect farmers directly with buyers through our marketplace.",
    industry: "Agriculture",
    fundingStage: "Seed",
    location: "Battambang",
    verified: true,
    logo: "GM",
    services: [
      "Smart Farming Solutions",
      "Crop Monitoring",
      "Farmer Marketplace",
      "Agricultural Consulting",
    ],
    team: [
      { name: "Tep Sarath", role: "Founder & CEO", image: "TS" },
      { name: "Oun Charya", role: "Marketing Lead", image: "OC" },
      { name: "Phan Deth", role: "Sales Contact", image: "PD" },
    ],
    founded: "2022",
    employees: "10-25",
    website: "greenmekong.com",
  },
  {
    id: "phnom-health",
    name: "Phnom Health",
    tagline: "Healthcare access for all Cambodians",
    description:
      "Phnom Health is a healthtech startup building telemedicine and health management platforms. We connect patients with doctors across Cambodia, providing affordable and accessible healthcare through technology.",
    industry: "Healthcare",
    fundingStage: "Growth",
    location: "Phnom Penh",
    verified: true,
    logo: "PH",
    services: [
      "Telemedicine Platform",
      "Health Records Management",
      "Pharmacy Delivery",
      "Health Insurance Tech",
    ],
    team: [
      { name: "Dr. Keo Sothea", role: "Founder & CEO", image: "KS" },
      { name: "Noun Sreymom", role: "Marketing Lead", image: "NR" },
      { name: "Ros Sambath", role: "Sales Director", image: "RS" },
    ],
    founded: "2019",
    employees: "100+",
    website: "phnomhealth.com",
  },
]

export const testimonials = [
  {
    name: "Sok Channary",
    role: "CEO, SiemReap Ventures",
    content:
      "The Cambodian Business Hub helped us find the perfect technology partner for our expansion. The verified profiles gave us confidence in every connection.",
    image: "SC",
  },
  {
    name: "Thong Vannak",
    role: "Angel Investor",
    content:
      "As an investor, this platform streamlined my deal flow. I discovered three promising startups that aligned perfectly with my investment thesis.",
    image: "TV",
  },
  {
    name: "Leng Sophea",
    role: "Founder, EduCambodia",
    content:
      "Within weeks of listing our startup, we received multiple collaboration requests. The structured approach to connections saves so much time.",
    image: "LS",
  },
]

export const customerProfile: Customer = {
  id: "cust-001",
  name: "Channary Lim",
  email: "customer@demo.com",
  company: "SiemReap Ventures",
  role: "Investment Manager",
  phone: "+855 12 345 678",
  avatar: "CL",
}

export const inboxItems: InboxItem[] = [
  {
    id: "inbox-1",
    type: "received",
    from: { name: "Sok Dara", company: "KhmerTech Solutions", avatar: "SD" },
    to: { name: "Channary Lim", company: "SiemReap Ventures", avatar: "CL" },
    purpose: "Collaborate",
    status: "New",
    date: "2026-02-18",
    subject: "Partnership Opportunity - Cloud Infrastructure",
    message:
      "Thank you for your interest in KhmerTech Solutions. We would love to discuss how our cloud infrastructure services can support SiemReap Ventures' portfolio companies. Are you available for a call this week?",
    role: "customer",
  },
  {
    id: "inbox-2",
    type: "sent",
    from: { name: "Channary Lim", company: "SiemReap Ventures", avatar: "CL" },
    to: { name: "Pich Sokha", company: "Angkor Eats", avatar: "PS" },
    purpose: "Invest",
    status: "Pending",
    date: "2026-02-17",
    subject: "Investment Discussion - Series A",
    message:
      "We are very interested in Angkor Eats' growth trajectory and would like to explore potential investment opportunities. Our fund focuses on food-tech startups in the ASEAN region.",
    role: "customer",
  },
  {
    id: "inbox-3",
    type: "sent",
    from: { name: "Channary Lim", company: "SiemReap Ventures", avatar: "CL" },
    to: { name: "Dr. Keo Sothea", company: "Phnom Health", avatar: "KS" },
    purpose: "Become Customer",
    status: "Responded",
    date: "2026-02-15",
    subject: "Corporate Health Platform Inquiry",
    message:
      "We are looking for a telemedicine solution for our team members across Cambodia. Could you share more details about your corporate health plans?",
    role: "customer",
  },
  {
    id: "inbox-4",
    type: "received",
    from: { name: "Channary Lim", company: "SiemReap Ventures", avatar: "CL" },
    to: { name: "Sok Dara", company: "KhmerTech Solutions", avatar: "SD" },
    purpose: "Invest",
    status: "New",
    date: "2026-02-18",
    subject: "Investment Inquiry from SiemReap Ventures",
    message:
      "We are impressed by KhmerTech Solutions' growth and would like to discuss investment opportunities for your next funding round.",
    role: "startup",
  },
  {
    id: "inbox-5",
    type: "received",
    from: { name: "Thong Vannak", company: "Angel Investor", avatar: "TV" },
    to: { name: "Sok Dara", company: "KhmerTech Solutions", avatar: "SD" },
    purpose: "Collaborate",
    status: "Reviewed",
    date: "2026-02-16",
    subject: "Strategic Partnership Proposal",
    message:
      "I have been following KhmerTech Solutions and believe there is a strong synergy between your tech solutions and several of my portfolio companies. Let's connect.",
    role: "startup",
  },
  {
    id: "inbox-6",
    type: "sent",
    from: { name: "Sok Dara", company: "KhmerTech Solutions", avatar: "SD" },
    to: { name: "Meas Rotha", company: "Bayon Finance", avatar: "MR" },
    purpose: "Collaborate",
    status: "Responded",
    date: "2026-02-14",
    subject: "API Integration Partnership",
    message:
      "We would like to propose integrating our payment gateway solution with your financial analytics platform. This could benefit both our customer bases.",
    role: "startup",
  },
  {
    id: "inbox-7",
    type: "update",
    from: { name: "CBH Team", company: "Cambodian Business Hub", avatar: "CB" },
    to: { name: "All Users", company: "", avatar: "" },
    purpose: "Platform Update",
    status: "New",
    date: "2026-02-19",
    subject: "New Feature: Enhanced Messaging System",
    message:
      "We are excited to announce our new messaging system! You can now track all your sent requests, receive real-time updates, and manage responses all in one place.",
    role: "both",
  },
  {
    id: "inbox-8",
    type: "update",
    from: { name: "CBH Team", company: "Cambodian Business Hub", avatar: "CB" },
    to: { name: "All Users", company: "", avatar: "" },
    purpose: "Platform Update",
    status: "Reviewed",
    date: "2026-02-12",
    subject: "Your Profile Verification is Complete",
    message:
      "Congratulations! Your profile has been verified. Verified profiles receive 3x more connection requests on average.",
    role: "both",
  },
]

export const businessSubmissions: BusinessSubmission[] = [
  {
    id: "sub-001",
    businessName: "KhmerTech Solutions",
    ownerName: "Sok Dara",
    ownerEmail: "dara@khmertech.com",
    phone: "+855 12 999 001",
    industry: "Technology",
    fundingStage: "Series A",
    location: "Phnom Penh",
    tagline: "Building Cambodia's digital future",
    description: "KhmerTech Solutions is a leading software development company based in Phnom Penh, specializing in enterprise solutions, mobile applications, and cloud infrastructure.",
    website: "khmertech.com",
    documents: ["business_registration.pdf", "founder_id.pdf"],
    registeredAt: "2026-01-15",
    verificationStatus: "Approved",
    verifiedAt: "2026-01-18",
    logo: "KT",
  },
  {
    id: "sub-002",
    businessName: "Angkor Eats",
    ownerName: "Pich Sokha",
    ownerEmail: "sokha@angkoreats.com",
    phone: "+855 12 999 002",
    industry: "Food & Beverage",
    fundingStage: "Seed",
    location: "Siem Reap",
    tagline: "Authentic Cambodian cuisine, delivered fresh",
    description: "Angkor Eats is a food-tech startup revolutionizing the Cambodian food delivery market, connecting local restaurants with customers.",
    website: "angkoreats.com",
    documents: ["business_registration.pdf", "founder_id.pdf"],
    registeredAt: "2026-01-20",
    verificationStatus: "Approved",
    verifiedAt: "2026-01-23",
    logo: "AE",
  },
  {
    id: "sub-003",
    businessName: "MekongLearn",
    ownerName: "Thy Rachana",
    ownerEmail: "rachana@mekonglearn.com",
    phone: "+855 12 999 003",
    industry: "Education",
    fundingStage: "Pre-Seed",
    location: "Phnom Penh",
    tagline: "Education for every Cambodian",
    description: "MekongLearn is an EdTech platform providing accessible, high-quality online education to Cambodian students in Khmer and English.",
    website: "mekonglearn.com",
    documents: ["business_registration.pdf"],
    registeredAt: "2026-02-01",
    verificationStatus: "Pending",
    logo: "ML",
  },
  {
    id: "sub-004",
    businessName: "Bayon Finance",
    ownerName: "Chan Sopheap",
    ownerEmail: "sopheap@bayonfinance.com",
    phone: "+855 12 999 004",
    industry: "Finance",
    fundingStage: "Series B",
    location: "Phnom Penh",
    tagline: "Smart financial solutions for growing businesses",
    description: "Bayon Finance provides innovative fintech solutions for Cambodian SMEs, including digital payment processing and micro-lending platforms.",
    website: "bayonfinance.com",
    documents: ["business_registration.pdf", "founder_id.pdf", "financial_statement.pdf"],
    registeredAt: "2026-01-10",
    verificationStatus: "Approved",
    verifiedAt: "2026-01-12",
    logo: "BF",
  },
  {
    id: "sub-005",
    businessName: "Green Mekong",
    ownerName: "Tep Sarath",
    ownerEmail: "sarath@greenmekong.com",
    phone: "+855 12 999 005",
    industry: "Agriculture",
    fundingStage: "Seed",
    location: "Battambang",
    tagline: "Sustainable agriculture for the future",
    description: "Green Mekong is an agritech startup leveraging technology to improve agricultural productivity in Cambodia with smart farming solutions.",
    website: "greenmekong.com",
    documents: ["business_registration.pdf", "founder_id.pdf"],
    registeredAt: "2026-01-25",
    verificationStatus: "Approved",
    verifiedAt: "2026-01-28",
    logo: "GM",
  },
  {
    id: "sub-006",
    businessName: "Phnom Health",
    ownerName: "Dr. Keo Sothea",
    ownerEmail: "sothea@phnomhealth.com",
    phone: "+855 12 999 006",
    industry: "Healthcare",
    fundingStage: "Growth",
    location: "Phnom Penh",
    tagline: "Healthcare access for all Cambodians",
    description: "Phnom Health is a healthtech startup building telemedicine and health management platforms, connecting patients with doctors across Cambodia.",
    website: "phnomhealth.com",
    documents: ["business_registration.pdf", "founder_id.pdf", "medical_license.pdf"],
    registeredAt: "2026-01-05",
    verificationStatus: "Approved",
    verifiedAt: "2026-01-08",
    logo: "PH",
  },
  {
    id: "sub-007",
    businessName: "CamboTrade Express",
    ownerName: "Mao Vicheka",
    ownerEmail: "vicheka@cambotrade.com",
    phone: "+855 12 999 007",
    industry: "Retail",
    fundingStage: "Pre-Seed",
    location: "Phnom Penh",
    tagline: "Cross-border e-commerce made simple",
    description: "CamboTrade Express connects Cambodian artisans and local businesses with international buyers through a streamlined e-commerce platform.",
    website: "cambotrade.com",
    documents: ["business_registration.pdf"],
    registeredAt: "2026-02-10",
    verificationStatus: "Pending",
    logo: "CT",
  },
  {
    id: "sub-008",
    businessName: "Tonle Digital",
    ownerName: "Kem Bopha",
    ownerEmail: "bopha@tonledigital.com",
    phone: "+855 12 999 008",
    industry: "Technology",
    fundingStage: "Seed",
    location: "Siem Reap",
    tagline: "Digital marketing for Cambodian brands",
    description: "Tonle Digital is a full-service digital marketing agency helping Cambodian businesses grow their online presence through social media, SEO, and content marketing.",
    website: "tonledigital.com",
    documents: ["business_registration.pdf", "founder_id.pdf"],
    registeredAt: "2026-02-14",
    verificationStatus: "Pending",
    logo: "TD",
  },
  {
    id: "sub-009",
    businessName: "Preah Vihear Eco Tours",
    ownerName: "Sar Nimith",
    ownerEmail: "nimith@pvecotours.com",
    phone: "+855 12 999 009",
    industry: "Real Estate",
    fundingStage: "Bootstrapped",
    location: "Preah Vihear",
    tagline: "Eco-tourism experiences in Cambodia's heartland",
    description: "Preah Vihear Eco Tours offers sustainable tourism experiences, connecting travelers with local communities and natural heritage sites in northern Cambodia.",
    website: "pvecotours.com",
    documents: ["business_registration.pdf"],
    registeredAt: "2026-02-05",
    verificationStatus: "Rejected",
    rejectionReason: "Incomplete business registration document. Please resubmit with a valid Ministry of Commerce registration certificate.",
    logo: "PV",
  },
  {
    id: "sub-010",
    businessName: "Khmer Solar Power",
    ownerName: "Chhem Rattana",
    ownerEmail: "rattana@khmersolar.com",
    phone: "+855 12 999 010",
    industry: "Technology",
    fundingStage: "Seed",
    location: "Phnom Penh",
    tagline: "Affordable solar energy for Cambodia",
    description: "Khmer Solar Power provides affordable solar panel installation and energy management solutions for homes and businesses across Cambodia.",
    website: "khmersolar.com",
    documents: ["business_registration.pdf", "founder_id.pdf"],
    registeredAt: "2026-02-16",
    verificationStatus: "Pending",
    logo: "KS",
  },
]
