import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"

const POSTS_DIR = path.join(process.cwd(), "src/content/posts")

export type Post = {
  slug: string
  title: string
  date: string
  timestamp?: string
  summary: string
  draft: boolean
  content: string
}

function readPost(file: string): Post {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8")
  const { data, content } = matter(raw)
  return {
    slug: file.replace(/\.mdx?$/, ""),
    title: data.title ?? "Untitled",
    date: data.timestamp
      ? new Date(data.timestamp).toISOString()
      : data.date
        ? new Date(data.date).toISOString()
        : "",
    timestamp: data.timestamp ? new Date(data.timestamp).toISOString() : undefined,
    summary: data.summary ?? "",
    draft: data.draft === true,
    content,
  }
}

// Drafts show up in `npm run dev` but are left out of production builds.
export function getPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return []
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map(readPost)
    .filter((p) => !p.draft || process.env.NODE_ENV === "development")
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug)
}

export function formatDate(iso: string, { withYear = true } = {}) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: withYear ? "numeric" : undefined,
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  })
}

export function formatTimestamp(iso: string) {
  return new Date(iso).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/Los_Angeles",
  })
}
