export const heroContent = {
  eyebrow: 'Systems / Operations / Applied AI',
  name: 'Joseph Henry Dunn II',
  title: 'Staff Engineer',
  summary:
    'I design infrastructure, coordinate incident response, and build automation that helps engineers run production systems.',
  location: 'Southern California · Remote',
  experience: '18+ years in engineering',
}

export const aboutContent = {
  eyebrow: '02 / About',
  title: 'How I work with teams',
  body: [
    'I set standards for architecture, reliability, security, and production changes across the company. My work spans physical servers, virtual platforms, cloud services, and delivery pipelines.',
    'I want engineers to be able to carry a problem from diagnosis through recovery. That starts with knowing who owns each system and which decisions the team can make independently.',
  ],
  scopeLabel: 'Current scope',
  scope: ['Production infrastructure', 'AI engineering leadership', 'Security and recovery', 'Operating-model design'],
}

export interface CaseStudy {
  id: string
  title: string
  problem: string
  decisions: string
  result: string
  tags: string[]
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'incident-recovery',
    title: 'Containing a cyberattack',
    problem: 'I detected a developing threat. The immediate challenge was to stop it from spreading while preserving data through recovery.',
    decisions: 'I coordinated the response with technical teams and executives, removed the attacker’s persistent access, and delivered evidence. I used NIST SP 800-53 Rev. 5 to strengthen controls against recurrence.',
    result: 'We contained the threat before it spread and completed recovery with zero data loss in this incident.',
    tags: ['Incident response', 'Evidence handling', 'Recovery'],
  },
  {
    id: 'ai-adoption',
    title: 'AI for infrastructure teams',
    problem: 'Engineers needed to use internal documents in their daily work while retaining control over AI-assisted decisions.',
    decisions: 'In my systems engineering role (Jan 2024–Oct 2025), I led a CTO-backed AI initiative across five departments. I connected language models to internal documents and tools, with human review, fallback options, audit trails, and cost controls.',
    result: 'AI-assisted automation development, documentation, and troubleshooting contributed to a reported 8× productivity gain. Answer accuracy improved by more than 40%, and manual work fell by 60%.',
    tags: ['FastAPI', 'TypeScript', 'MCP', 'RAG', 'Human review'],
  },
  {
    id: 'fleet-provisioning',
    title: 'Repeatable fleet provisioning',
    problem: 'Production changes across a multi-tenant fleet needed consistent approvals and a way to verify each change.',
    decisions: 'I designed approval gates for provisioning, standardized inventory and placement, and modernized the delivery pipeline. I set standards for configuration, capacity, backups, retention, and ownership.',
    result: 'Engineers gained a repeatable way to provision systems and verify changes across physical hosts and virtual machines.',
    tags: ['Fleet automation', 'Virtualization', 'CI/CD', 'Image pipelines'],
  },
  {
    id: 'operations-ownership',
    title: 'Ownership across operations',
    problem: 'Engineers needed clear responsibility for operational decisions and support across disciplines.',
    decisions: 'I filled four positions, mentored engineers across disciplines, and set standards for independent decisions.',
    result: 'The team established clear ownership across four operational domains.',
    tags: ['Org design', 'Hiring', 'Mentoring', '24/7 support'],
  },
]

export interface CapabilityGroup {
  category: string
  description: string
  items: string[]
}

export const capabilityGroups: CapabilityGroup[] = [
  {
    category: 'Platform architecture',
    description: 'Designing platforms that can be understood, governed, and operated after launch.',
    items: ['Proxmox', 'VMware ESXi', 'Linux', 'AWS', 'Azure', 'MySQL', 'REST APIs'],
  },
  {
    category: 'Security & governance',
    description: 'Making security controls part of the operating model, not a last-minute gate.',
    items: ['Incident response', 'NIST SP 800-53', 'Zero Trust', 'IAM', 'CMMC', 'DISA STIG', 'RMF'],
  },
  {
    category: 'Automation & delivery',
    description: 'Replacing recurring manual effort with observable, repeatable workflows.',
    items: ['Python', 'PowerShell', 'TypeScript', 'FastAPI', 'Jenkins', 'GitHub Actions', 'GitLab CI/CD'],
  },
  {
    category: 'Applied AI systems',
    description: 'LLMs and agentic workflows built with boundaries, traceability, and human-in-the-loop judgment.',
    items: ['LLMs', 'RAG', 'MCP integrations', 'Tool calling', 'Amazon Bedrock', 'Amazon Q', 'SageMaker'],
  },
  {
    category: 'Operations leadership',
    description: 'Creating the conditions for teams to move with clear ownership, strong fundamentals, and sound judgment.',
    items: ['Technical authority', 'Operating-model design', 'Hiring', 'Mentoring', 'Executive communication', 'Budget ownership'],
  },
  {
    category: 'Credentials & frameworks',
    description: 'Formal grounding for work across commercial and Department of Defense environments.',
    items: ['Security+', 'AWS Solutions Architect', 'Azure Administrator', 'ITIL v4'],
  },
]

export interface CareerEntry {
  role: string
  company: string
  period: string
  detail: string
}

export const careerData: CareerEntry[] = [
  {
    role: 'Staff Engineer, Operations',
    company: 'Private infrastructure company',
    period: 'Jan 2026 — Present',
    detail: 'Promoted from Senior Systems Engineer; company-wide operations and infrastructure.',
  },
  {
    role: 'Systems Engineer, AI & Business Applications & Infrastructure',
    company: 'Private federal contracting company',
    period: 'Jan 2024 — Oct 2025',
    detail: 'Led AI adoption and business application modernization.',
  },
  {
    role: 'Systems Administrator, Business Applications & Infrastructure',
    company: 'Private federal contracting company',
    period: 'Aug 2022 — Jan 2024',
    detail: 'Led cloud, identity, fleet management, ServiceNow, SIEM, and automation.',
  },
  {
    role: 'Information Technology Manager',
    company: 'Private federal contracting company',
    period: 'Apr 2021 — Apr 2022',
    detail: 'Directed a $1M IT portfolio covering the service desk, network, systems operations, and CMMC Level 2 readiness. SLA compliance reached 95%+.',
  },
  {
    role: 'Information Management Director / Senior Systems Administrator',
    company: 'United States Army',
    period: 'Apr 2008 — Apr 2021',
    detail: 'Set infrastructure strategy for 500+ classified and unclassified systems and developed a 70+ person IT organization.',
  },
]

export const projectsUrl = `${import.meta.env.BASE_URL}projects/`

export const projectsLink = { href: projectsUrl, label: 'Projects' }

export interface NavSection {
  id: string
  label: string
}

export const navSections: NavSection[] = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Selected work' },
  { id: 'about', label: 'About' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'contact', label: 'Contact' },
]
