// Static articles content. Kept local so the site works without a database.

export type ArticleCard = {
  slug: string
  title: string
  kind: "poetry" | "log"
  excerpt: string
  closer: string | null
  date: string | null
  readTime: string | null
  tags: string[]
}

export type ArticleDetail = {
  slug: string
  title: string
  kind: "poetry" | "log"
  excerpt: string | null
  content: string
  closer: string | null
  date: string | null
  readTime: string | null
  tags: string[]
}

const ARTICLES: ArticleDetail[] = [
  {
    slug: "oop.tragedy",
    title: "oop.tragedy",
    kind: "poetry",
    excerpt: null,
    content:
      "Encapsulation taught me to hide my vulnerabilities inside. Inheritance taught me to carry the heavy weight of expectations. Polymorphism taught me to wear a different face for every environment. Abstraction taught me to overlook the painful details of my reality. Life taught me that no matter how perfectly I compile, none of it was enough.",
    closer: "// Compilation successful. System hollow.",
    date: null,
    readTime: null,
    tags: [],
  },
  {
    slug: "chmod.777",
    title: "chmod.777",
    kind: "poetry",
    excerpt: null,
    content:
      "I changed my permissions to chmod 777 just for you, tearing down every single wall so you would have unrestricted read, write, and execute access to my life. After your betrayal, I am forcing a chmod 000 and shutting down the ports. It hurts to lock myself in the dark, but good luck finding another server that will open its entire architecture just to keep you safe.",
    closer: "// Permission denied. Connection permanently closed.",
    date: null,
    readTime: null,
    tags: [],
  },
  {
    slug: "root.access",
    title: "root.access",
    kind: "poetry",
    excerpt: null,
    content:
      "Not everyone deserves root access to your operating system. Some people should stay in a sandbox. Some should have restricted user shells. But I handed you the master password to my core binaries. You modified configurations I never wanted changed. And when you logged out, you left the system permanently compromised.",
    closer: "Kernel Panic: Core dependency corrupted by root user.",
    date: null,
    readTime: null,
    tags: [],
  },
  {
    slug: "backup.gateway",
    title: "backup.gateway",
    kind: "poetry",
    excerpt: null,
    content:
      "I dropped my own network speed trying to route her traffic. I stayed up late clearing her packet loss, configuring my own servers to handle her overflow. In the end, I was just a Backup Gateway. The moment her main link came back online, she updated her routing tables and pointed her data to a different destination.",
    closer: "// Session timed out. Default route modified.",
    date: null,
    readTime: null,
    tags: [],
  },
  {
    slug: "detached.env",
    title: "detached.env",
    kind: "poetry",
    excerpt: null,
    content:
      "I broke my own code trying to fix hers. I stayed up late resolving every conflict, treating her bugs as my absolute priority. In the end, I was just a temporary environment. The moment she stabilized, she linked her code to a different developer.",
    closer: "// Execution terminated. Memories left in cache.",
    date: null,
    readTime: null,
    tags: [],
  },
  {
    slug: "designing-session-cookies-that-dont-leak",
    title: "Designing Session Cookies That Don't Leak",
    kind: "log",
    excerpt:
      "A field report on building Better-Auth sessions with HTTP-only cookies, rotating tokens, and a cache layer that survives deploys.",
    content:
      "A field report on building Better-Auth sessions with HTTP-only cookies, rotating tokens, and a cache layer that survives deploys.\n\n## Why cookies?\n\nSessions live in an HTTP-only cookie so the browser owns the token and JavaScript never touches it. The server stores a hash of the session token — never the raw value — so a leaked database never hands over live sessions.\n\n## Rotation\n\nEvery read of a session rotates its token, invalidating the previous one. A stolen token is only useful until the next request, which dramatically shrinks the window an attacker can operate in.\n\n## Surviving deploys\n\nSession state lives in a shared cache layer so restarts and rolling deploys don't drop every logged-in user. The cache is the source of truth; the cookie is just the key.",
    closer: null,
    date: "2025-11-04",
    readTime: "6 min",
    tags: ["better-auth", "cookies"],
  },
  {
    slug: "the-magic-of-next-js-app-router-optimization",
    title: "The Magic of Next.js App Router Optimization",
    kind: "log",
    excerpt:
      "Server components, partial prerendering, and the small dance of streaming UI without paying for hydration twice.",
    content:
      "Server components, partial prerendering, and the small dance of streaming UI without paying for hydration twice.\n\n## Server components\n\nComponents run on the server and send finished HTML to the client. No JavaScript ships for the parts of the page that are purely presentational — the browser renders what the server already computed.\n\n## Partial prerendering\n\nStatic shells are prerendered at build time while dynamic slots stream in on request. Users see a full layout instantly instead of a spinner, and the interactive pieces fill in as they arrive.\n\n## The hydration dance\n\nThe trick is knowing exactly which subtree needs to be interactive. Everything above the fold that never changes stays server-rendered; only the truly dynamic islands hydrate, so you never pay for hydration twice.",
    closer: null,
    date: "2025-10-18",
    readTime: "8 min",
    tags: ["next", "perf"],
  },
  {
    slug: "prisma-migrations-without-tears",
    title: "Prisma Migrations Without Tears",
    kind: "log",
    excerpt:
      "A safe playbook for shadow databases, expand-and-contract schemas, and rollbacks you'll actually trust.",
    content:
      "A safe playbook for shadow databases, expand-and-contract schemas, and rollbacks you'll actually trust.\n\n## Shadow databases\n\nPrisma spins up a shadow database to diff the migration against the actual schema, so a broken migration is caught before it touches production data.\n\n## Expand and contract\n\nAdditive changes ship first: create the new column or table, backfill it, then deploy. Destructive changes wait — drop the old column only after nothing references it anymore.\n\n## Trustworthy rollbacks\n\nEvery migration is a versioned, inspectable file. Rolling back means applying the previous file, not reverse-engineering a state you can no longer see.",
    closer: null,
    date: "2025-09-30",
    readTime: "5 min",
    tags: ["prisma", "db"],
  },
]

function toArticleCard(article: ArticleDetail): ArticleCard {
  return {
    slug: article.slug,
    title: article.title,
    kind: article.kind,
    excerpt:
      article.kind === "poetry"
        ? article.content
        : (article.excerpt ?? article.content),
    closer: article.closer,
    date: article.date,
    readTime: article.readTime,
    tags: [...article.tags],
  }
}

export async function getArticles(): Promise<ArticleCard[]> {
  return ARTICLES.map((a) => ({ ...a, tags: [...a.tags] }))
    .sort((a, b) => {
      if (a.kind !== b.kind) return a.kind === "poetry" ? -1 : 1
      return 0
    })
    .map(toArticleCard)
}

export function getArticleSlugs(): string[] {
  return ARTICLES.map((a) => a.slug)
}

export async function getLatestLogArticles(limit = 3): Promise<ArticleCard[]> {
  const logs = ARTICLES.filter((a) => a.kind === "log").sort((a, b) =>
    (b.date ?? "").localeCompare(a.date ?? "")
  )
  return logs
    .slice(0, Math.max(1, Math.floor(limit)))
    .map((a) => toArticleCard({ ...a, tags: [...a.tags] }))
}

export async function getAllPublishedArticles(): Promise<ArticleCard[]> {
  return [...ARTICLES]
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))
    .map((a) => toArticleCard({ ...a, tags: [...a.tags] }))
}

export async function getArticleBySlug(
  slug: string
): Promise<ArticleDetail | null> {
  const article = ARTICLES.find((a) => a.slug === slug)
  if (!article) return null
  return { ...article, tags: [...article.tags] }
}
