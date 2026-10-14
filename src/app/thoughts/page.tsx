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
      <blockquote className="mt-8 border-l-2 pl-4 text-muted-foreground">
        <p>“I write entirely to find out what I&apos;m thinking, what I&apos;m looking at, what I see and what it means.”</p>
        <footer className="mt-2 text-sm">— Joan Didion, &ldquo;Why I Write&rdquo;</footer>
      </blockquote>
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
