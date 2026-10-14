import type { Metadata } from "next"
import { getPosts } from "@/lib/posts"
import { PostsByYear } from "@/components/post-list"

export const metadata: Metadata = { title: "Thoughts" }

export default function ThoughtsPage() {
  const posts = getPosts()

  return (
    <>
      <h1 className="pt-8 text-3xl font-semibold tracking-tight">Thoughts</h1>
      <p className="mt-4 text-muted-foreground">Sharing unfathomably uncomfortable thoughts that keep me up at night.</p>
      <div className="mt-12">
        {posts.length > 0 ? (
          <PostsByYear posts={posts} />
        ) : (
          <p className="text-muted-foreground">Nothing here yet. Check back soon.</p>
        )}
      </div>
    </>
  )
}
