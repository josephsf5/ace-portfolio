import type { HelixProject } from "@/components/ui/helix-ribbon-hero"

export interface DuoMember {
  id: string
  name: string
  handle: string
  role: string
  focus: string
  bio: string
  avatar: string
  accent: string
  skills: string[]
  links: {
    github: string
    x: string
    linkedin: string
  }
}

export interface DeliveredProject {
  id: string
  title: string
  tagline: string
  category: "Products" | "Security & Web3" | "Enterprise Tools"
  year: string
  timeline: string
  image: string
  stack: string[]
  split: string
  outcome: string
  liveUrl: string
  repoUrl: string
}

export interface AceModule {
  id: string
  name: string
  domain: string
  summary: string
}

export interface FlagshipUpcoming {
  codename: string
  title: string
  eta: string
  progress: number
  description: string
  stack: string[]
  lead: string
  modules: AceModule[]
}

export const DUO_MEMBERS: DuoMember[] = [
  {
    id: "joseph",
    name: "Joseph",
    handle: "@joseph",
    role: "Full-Stack, AI & Blockchain Engineer",
    focus: "Full-Stack · AI Engineering · Blockchain Systems",
    bio: "Architects end-to-end web platforms, AI agent pipelines, and decentralized ledger infrastructure—from ACE AI's core intelligence to Evidence Vault's blockchain lifecycle.",
    avatar: "/images/joseph.jpg",
    accent: "from-[#1a73e8] to-[#24c1e0]",
    skills: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "AI / LLMs",
      "Blockchain",
      "PostgreSQL",
    ],
    links: {
      github: "https://github.com",
      x: "https://x.com",
      linkedin: "https://linkedin.com",
    },
  },
  {
    id: "thanmai",
    name: "Thanmai",
    handle: "@thanmai",
    role: "Cybersecurity Engineer & Business Lead",
    focus: "Cybersecurity · Multi-Layer Encryption · Product Strategy",
    bio: "Drives security architecture, multi-layer encryption systems like Wolfronix, and business strategy—aligning technical execution with market growth and enterprise delivery.",
    avatar: "/images/thanmai.jpg",
    accent: "from-[#9b72cb] to-[#d96570]",
    skills: [
      "Cybersecurity",
      "Encryption",
      "Zero-Trust",
      "Business Strategy",
      "Product Ops",
      "Client Delivery",
    ],
    links: {
      github: "https://github.com",
      x: "https://x.com",
      linkedin: "https://linkedin.com",
    },
  },
]

export const HERO_PORTRAIT =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80"

export const HERO_PROJECTS: HelixProject[] = [
  {
    src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80",
    title: "ACE AI (Next)",
  },
  {
    src: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=80",
    title: "Stardust",
  },
  {
    src: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=900&q=80",
    title: "Evidence Vault",
  },
  {
    src: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80",
    title: "Connected Living",
  },
  {
    src: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80",
    title: "Wolfronix",
  },
  {
    src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
    title: "TMS",
  },
  {
    src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    title: "RMS",
  },
  {
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    title: "CMS",
  },
  {
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
    title: "Ace Educate",
  },
  {
    src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80",
    title: "Ace Health",
  },
  {
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
    title: "Ace Ops",
  },
  {
    src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80",
    title: "Ace Business",
  },
]

export const DELIVERED_PROJECTS: DeliveredProject[] = [
  {
    id: "stardust",
    title: "Stardust",
    tagline:
      "Film investment startup platform enabling structured participation, project discovery, and investor tracking for cinema.",
    category: "Products",
    year: "Delivered",
    timeline: "Startup Product",
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=80",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    split: "Joseph & Thanmai · Joint Product Build",
    outcome: "End-to-end film investment workflow and investor-facing web platform.",
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    id: "evidence-vault",
    title: "Evidence Vault",
    tagline:
      "Blockchain-based secure vault maintaining tamper-evident digital evidence lifecycles with multi-role access for legal and forensic bodies.",
    category: "Security & Web3",
    year: "Delivered",
    timeline: "Security & Chain",
    image:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=900&q=80",
    stack: ["Blockchain", "RBAC", "TypeScript", "Cryptographic Hashing"],
    split: "Joseph & Thanmai · Chain-of-Custody & Role Workflows",
    outcome: "Verifiable chain-of-custody across forensic teams, investigators, and legal authorities.",
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    id: "connected-living",
    title: "Connected Living",
    tagline:
      "WhatsApp-first society and residential community management app streamlining resident communication, requests, and notices.",
    category: "Products",
    year: "Delivered",
    timeline: "Community SaaS",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80",
    stack: ["WhatsApp API", "Node.js", "Next.js", "PostgreSQL"],
    split: "Joseph & Thanmai · Messaging Flows & Admin Console",
    outcome: "Zero-friction resident engagement directly inside WhatsApp without forcing app installs.",
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    id: "wolfronix",
    title: "Wolfronix",
    tagline:
      "Cybersecurity application engineered to protect sensitive data through multiple independent layers of encryption.",
    category: "Security & Web3",
    year: "Delivered",
    timeline: "Cybersecurity",
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=80",
    stack: ["Multi-Layer Encryption", "Security", "TypeScript", "Zero-Trust"],
    split: "Joseph & Thanmai · Encryption Pipeline & Secure UI",
    outcome: "Defense-in-depth data protection with layered cryptographic sealing.",
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    id: "tms",
    title: "TMS — Team Management",
    tagline:
      "Software engineering workspace for managing dev teams, sprint tickets, task ownership, and delivery velocity.",
    category: "Enterprise Tools",
    year: "Delivered",
    timeline: "Dev Operations",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
    stack: ["React", "TypeScript", "REST API", "PostgreSQL"],
    split: "Joseph & Thanmai · Ticket Engine & Team Workspace",
    outcome: "Built specifically for engineering teams to track tickets and ship faster.",
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    id: "rms",
    title: "RMS — Resource Management",
    tagline:
      "HR and resource allocation platform for tracking headcount, capacity planning, and internal resource distribution.",
    category: "Enterprise Tools",
    year: "Delivered",
    timeline: "HR & Ops",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    stack: ["Next.js", "TypeScript", "SQL", "Role Permissions"],
    split: "Joseph & Thanmai · Allocation Logic & HR Dashboard",
    outcome: "Unified visibility into team availability, HR records, and project staffing.",
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    id: "cms",
    title: "CMS — Customer Management",
    tagline:
      "Internal customer support and operations tool built to help support teams resolve issues and manage client accounts.",
    category: "Enterprise Tools",
    year: "Delivered",
    timeline: "Internal Support",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    stack: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
    split: "Joseph & Thanmai · Support Queue & Client Console",
    outcome: "Faster internal ticket triage and cleaner customer context for support teams.",
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
]

export const FLAGSHIP_UPCOMING: FlagshipUpcoming = {
  codename: "FLAGSHIP // NEXT",
  title: "ACE AI",
  eta: "Active Flagship Build",
  progress: 65,
  description:
    "Our unified AI platform engineered by Joseph & Thanmai—bringing domain-specialized intelligence across four dedicated vertical modules.",
  stack: ["Gemini / LLM Workflows", "Next.js", "TypeScript", "Multi-Tenant Core"],
  lead: "Joseph & Thanmai · Core Flagship",
  modules: [
    {
      id: "ace-educate",
      name: "Ace Educate",
      domain: "01 / EDUCATION",
      summary:
        "AI-native learning workflows, adaptive study assistance, and institutional tooling.",
    },
    {
      id: "ace-health",
      name: "Ace Health",
      domain: "02 / HEALTHCARE",
      summary:
        "Intelligent health operations, patient/clinic workflow support, and structured insights.",
    },
    {
      id: "ace-ops",
      name: "Ace Ops",
      domain: "03 / OPERATIONS",
      summary:
        "Automated operational intelligence, internal routing, and execution monitoring.",
    },
    {
      id: "ace-business",
      name: "Ace Business",
      domain: "04 / ENTERPRISE",
      summary:
        "AI copilots for business analytics, client workflows, and decision support.",
    },
  ],
}

export const SHARED_STACK = [
  {
    group: "Product & Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Design Systems", "Web Motion"],
  },
  {
    group: "Backend & Enterprise",
    items: ["Node.js", "PostgreSQL", "WhatsApp API", "Multi-Tenant RBAC", "REST APIs", "Cloud Infra"],
  },
  {
    group: "AI, Security & Web3",
    items: ["ACE AI Platform", "Gemini / LLM Agents", "Multi-Layer Encryption", "Blockchain", "Chain-of-Custody"],
  },
]
