// Static site content. The public site no longer queries Postgres, so it renders
// without any database configuration. Edit the values below to update content.

export const CONTACT_EMAIL = "contact@hoceinir.ir"

export type ProjectItem = {
  id: string
  title: string
  blurb: string
  tags: string[]
  status: "live" | "wip" | "archived"
  repo: string | null
  url: string | null
}

export type UsesGroupItem = {
  id: string
  group: string
  cmd: string
  items: string[]
}

export type SocialLinkItem = {
  id: string
  name: string
  handle: string
  href: string
}

export type AboutData = {
  name: string
  role: string
  loves: string
  currently: string
  philosophy: string
  paragraphs: string[]
  stats: { k: string; v: string }[]
}

export type SiteSettingsData = {
  version: string
  heroTitle: string
  heroSubtitle: string
  stack: string
  badgeText: string
  headerBrandLeft: string
  headerBrandRight: string
  nav: { href: string; label: string }[]
  footerLeft: string
  footerRight: string
  footerStatus: string
  tip: string
  contactIntro: string
}

const SITE_SETTINGS: SiteSettingsData = {
  version: "v1.0.0",
  heroTitle: "Learning by building.",
  heroSubtitle:
    "Hi, I'm `hocein` — a web developer focused on JavaScript and React, building my way toward full-stack development with TypeScript and Next.js.",
  stack: "html · css · javascript · react · typescript · next.js · git",
  badgeText: "online",
  headerBrandLeft: "~/hocein",
  headerBrandRight: "portfolio.exe",
  nav: [
    { href: "#about", label: "about" },
    { href: "#articles", label: "articles" },
    { href: "#projects", label: "projects" },
    { href: "#uses", label: "uses" },
    { href: "#contact", label: "contact" },
  ],
  footerLeft: 'echo "© {year} hocein — built with caffeine and chmod"',
  footerRight: "",
  footerStatus: "healthy",
  tip: "I usually reply within 24h. If urgent, ping on Telegram.",
  contactIntro:
    "Got an idea, a server on fire, or just want to nerd out? Drop a message.",
}

const ABOUT: AboutData = {
  name: "hocein",
  role: "Web Developer",
  loves: "JavaScript, React, Linux, Networking",
  currently: "Deepening my React knowledge and learning TypeScript & Next.js",
  philosophy: "understand deeply, build consistently, keep learning",
  paragraphs: [
    "I'm a web developer who started with HTML and CSS, moved into JavaScript, and gradually found my way into React. I enjoy understanding how things work under the hood, not just learning how to use tools and frameworks.",
    "My current focus is strengthening my JavaScript and React foundations while expanding into TypeScript and Next.js. Beyond web development, I'm interested in Linux, computer networks, and the infrastructure that makes the internet work.",
    "I believe becoming a good developer takes more than knowing frameworks. It requires curiosity, problem-solving, solid fundamentals, and the ability to learn independently."
  ],
  stats: [
    { k: "main language", v: "JS" },
    { k: "frontend", v: "React" },
    { k: "version control", v: "Git" },
  ],
}


const PROJECTS: ProjectItem[] = [
  {
    id: "studivo",
    title: "Studivo",
    blurb:
      "A study-hall management platform designed to simplify operations, manage students, and organize study sessions.",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    status: "live",
    repo: "https://github.com/hoce1n/studivo-web",
    url: "https://studivo.ir",
  },
  {
    id: "runtimejs",
    title: "Runtime.js",
    blurb:
      "An interactive JavaScript learning environment featuring a sandboxed REPL and event-loop visualizer to explore how JavaScript executes code.",
    tags: ["JavaScript", "TanStack Start", "Vite", "Acorn"],
    status: "live",
    repo: "https://github.com/hoce1n/runtimejs",
    url: "https://runtimejs.hoce1n.ir",
  },
  {
    id: "bunmark",
    title: "BunMark",
    blurb:
      "A runtime benchmarking platform that measures Bun performance under demanding workloads, with detailed timing, memory, and throughput metrics.",
    tags: ["Bun", "TypeScript", "React", "Express", "Docker"],
    status: "wip",
    repo: "https://github.com/hoce1n/BunMark",
    url: "https://bunmark.hoce1n.ir/",
  },
  {
    id: "portal-pals-async-lab",
    title: "Portal Pals",
    blurb:
      "An interactive Rick and Morty character explorer built to practice asynchronous JavaScript, API integration, request cancellation, and modular DOM-based architecture.",
    tags: [
      "JavaScript",
      "Vite",
      "Tailwind CSS",
      "Fetch API",
      "AbortController"
    ],
    status: "wip",
    repo: "https://github.com/hoce1n/portal-pals-async-lab",
    url: "https://meeseeks.hoce1n.ir",
  },  
  {
    id: "taskspot",
    title: "TaskSpot",
    blurb:
      "A lightweight task management application built with vanilla JavaScript, focusing on application logic, DOM manipulation, and clean code.",
    tags: ["JavaScript", "HTML", "CSS", "Git"],
    status: "wip",
    repo: "https://github.com/hoce1n/taskSpot",
    url: "https://task.hoce1n.ir/",
  },
]

const USES_GROUPS: UsesGroupItem[] = [
  {
    id: "os-environment",
    group: "OS & Environment",
    cmd: "uname -a",
    items: [
      "Ubuntu Linux",
      "Bash & CLI",
      "Git + GitHub",
      "Docker & Docker Compose"
    ],
  },
  {
    id: "web-frontend",
    group: "Web & Frontend",
    cmd: "ls ~/web",
    items: [
      "HTML & CSS",
      "JavaScript",
      "React",
      "TypeScript",
      "Next.js",
      "Tailwind CSS · SCSS",
      "Vite",
    ],
  },
  {
    id: "backend-api",
    group: "Backend & API",
    cmd: "ls ~/api",
    items: [
      "Node.js",
      "Bun",
      "REST APIs",
      "Prisma ORM",
      "Better Auth",
    ],
  },
  {
    id: "database-infrastructure",
    group: "Database & Infrastructure",
    cmd: "ls ~/infrastructure",
    items: [
      "PostgreSQL",
      "SQLite",
      "Linux & Networking",
      "DNS · HTTP · TCP/IP",
      "Nginx · Cloudflare",
      "VPS Deployment",
    ],
  },
]

const SOCIALS: SocialLinkItem[] = [
  {
    id: "github",
    name: "GitHub",
    handle: "@hoce1n",
    href: "https://github.com/hoce1n",
  },
  { id: "x", name: "X", handle: "@hoce1n", href: "https://x.com/hoce1n" },
  {
    id: "telegram",
    name: "Telegram",
    handle: "@hoce1n",
    href: "https://t.me/hoce1n",
  },
  {
    id: "instagram",
    name: "Instagram",
    handle: "@hoce1n",
    href: "https://instagram.com/hoce1n",
  },
]

export async function getProjects(): Promise<ProjectItem[]> {
  return PROJECTS.map((p) => ({ ...p, tags: [...p.tags] }))
}

export async function getUsesGroups(): Promise<UsesGroupItem[]> {
  return USES_GROUPS.map((g) => ({ ...g, items: [...g.items] }))
}

export async function getSocials(): Promise<SocialLinkItem[]> {
  return SOCIALS.map((s) => ({ ...s }))
}

export async function getAbout(): Promise<AboutData> {
  return {
    ...ABOUT,
    paragraphs: [...ABOUT.paragraphs],
    stats: ABOUT.stats.map((s) => ({ ...s })),
  }
}

export async function getSiteSettings(): Promise<SiteSettingsData> {
  return {
    ...SITE_SETTINGS,
    nav: SITE_SETTINGS.nav.map((n) => ({ ...n })),
  }
}
