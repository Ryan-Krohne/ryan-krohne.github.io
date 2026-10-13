import Link from "next/link"
import { formatDate, type Post } from "@/lib/posts"

function PostRow({ post, withYear }: { post: Post; withYear: boolean }) {
  return (
    <li>
      <Link href={`/thoughts/${post.slug}`} className="group flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <span className="min-w-0 font-medium underline-offset-4 group-hover:underline">
          {post.title}
          {post.draft && <span className="ml-2 text-xs text-muted-foreground">(draft)</span>}
        </span>
        <span className="text-sm tabular-nums text-muted-foreground sm:shrink-0">
          {formatDate(post.date, { withYear })}
        </span>
      </Link>
    </li>
  )
}

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="space-y-4">
      {posts.map((post) => (
        <PostRow key={post.slug} post={post} withYear />
      ))}
    </ul>
  )
}

// Full archive, newest first, under a heading for each year.
export function PostsByYear({ posts }: { posts: Post[] }) {
  const years = Map.groupBy(posts, (p) => new Date(p.date).getUTCFullYear())

  return (
    <div className="space-y-12">
      {[...years].map(([year, yearPosts]) => (
        <section key={year}>
          <h2 className="mb-4 text-sm font-medium tabular-nums text-muted-foreground">{year}</h2>
          <ul className="space-y-4">
            {yearPosts.map((post) => (
              <PostRow key={post.slug} post={post} withYear={false} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
