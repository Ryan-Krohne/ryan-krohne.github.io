import Link from "next/link"
import { formatDate, type Post } from "@/lib/posts"

function PostRow({ post, withYear }: { post: Post; withYear: boolean }) {
  return (
    <li className="group">
      <Link
        href={`/thoughts/${post.slug}`}
        className="flex flex-col gap-1 py-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 transition-colors"
      >
        <span className="min-w-0 font-medium text-neutral-800 dark:text-neutral-200 group-hover:text-neutral-950 dark:group-hover:text-white underline-offset-[4px] group-hover:underline decoration-neutral-400 dark:decoration-neutral-600">
          {post.title}
          {post.draft && <span className="ml-2 font-mono text-xs text-neutral-400">(draft)</span>}
        </span>
        <span className="font-mono text-[12px] tracking-wider text-neutral-400 dark:text-neutral-500 sm:shrink-0">
          {formatDate(post.date, { withYear })}
        </span>
      </Link>
    </li>
  )
}

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="divide-y divide-black/[0.04] dark:divide-white/[0.04]">
      {posts.map((post) => (
        <PostRow key={post.slug} post={post} withYear />
      ))}
    </ul>
  )
}

export function PostsByYear({ posts }: { posts: Post[] }) {
  const years = Map.groupBy(posts, (p) => new Date(p.date).getUTCFullYear())

  return (
    <div className="space-y-10">
      {[...years].map(([year, yearPosts]) => (
        <section key={year}>
          <h2 className="mb-3 font-mono text-[11px] tracking-[0.18em] uppercase text-neutral-400 dark:text-neutral-500">
            {year}
          </h2>
          <ul className="space-y-1 border-l border-black/[0.07] dark:border-white/[0.08] pl-4">
            {yearPosts.map((post) => (
              <PostRow key={post.slug} post={post} withYear={false} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
