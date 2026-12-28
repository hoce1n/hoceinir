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
    "Hi, I'm `hocein` — a Full-Stack Developer who enjoys building modern applications with Next.js, React, TypeScript, PostgreSQL, and Prisma.",
  stack: "next · ts · tailwind · go · prisma · postgres · better-auth",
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
  role: "Full-Stack Dev / Linux SysAdmin",
  loves: "Next.js, TS, Tailwind, Go, Prisma, Better-Auth",
  currently: "tuning REST APIs, session cookies & cache layers",
  philosophy: "ship neat, configure deeply, document later",
  paragraphs: [
    "I'm a software developer with a strong passion for the `Next.js` ecosystem (TypeScript + Tailwind), Go-powered API routes, and database orchestration via `Prisma` across SQLite, MySQL, and PostgreSQL.",
    "I obsess over auth done right — `Better-Auth` sessions, HTTP-only cookies, and caching layers that keep REST endpoints fast without leaking state.",
  ],
  stats: [
    { k: "stack pillars", v: "5+" },
    { k: "servers tamed", v: "30+" },
    { k: "coffee.lock", v: "held" },
  ],
}

const PROJECTS: ProjectItem[] = [
  {
    id: "studyhall-saas",
    title: "studyhall.saas",
    blurb:
      "Realtime study-hall management with live seating maps, attendance scans, and session analytics.",
    tags: ["Next.js", "Prisma", "Postgres", "WebSockets"],
    status: "live",
    repo: "https://github.com/hoce1n/minimal-saas",
    url: "https://studivo.ir",
  },
  {
    id: "deploy-orchestrator",
    title: "deploy-orchestrator",
    blurb:
      "Tiny Go service that watches git tags, rebuilds container images, and rolls them out behind a REST gateway.",
    tags: ["Go", "REST API", "Git"],
    status: "wip",
    repo: "https://github.com/hoce1n",
    url: null,
  },
  {
    id: "prisma-audit-log",
    title: "prisma-audit-log",
    blurb:
      "Open-source Prisma extension that streams diffed mutations into an append-only audit table.",
    tags: ["Prisma", "TypeScript", "OSS"],
    status: "live",
    repo: "https://github.com/hoce1n",
    url: null,
  },
  {
    id: "better-auth-kit",
    title: "better-auth-kit",
    blurb:
      "Drop-in Better-Auth starter with HTTP-only cookie sessions, edge cache, and Prisma adapters for Postgres & MySQL.",
    tags: ["Better-Auth", "Next.js", "Prisma"],
    status: "archived",
    repo: "https://github.com/hoce1n",
    url: null,
  },
]

const USES_GROUPS: UsesGroupItem[] = [
  {
    id: "os-environment",
    group: "OS & Environment",
    cmd: "uname -a",
    items: [
      "Linux Server Administration",
      "Ubuntu 22.04 LTS",
      "Git + GitHub CLI",
    ],
  },
  {
    id: "web-frontend",
    group: "Web & Frontend",
    cmd: "ls ~/web",
    items: ["Next.js", "Tailwind CSS", "TypeScript"],
  },
  {
    id: "backend-api",
    group: "Backend & API",
    cmd: "ls ~/api",
    items: ["Go (Golang)", "REST API Routes", "Better-Auth · Sessions · Cookies"],
  },
  {
    id: "database-cache",
    group: "Database & Cache",
    cmd: "ls ~/db",
    items: ["Prisma ORM", "PostgreSQL / MySQL / SQLite", "Edge KV · Cache Layers"],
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
