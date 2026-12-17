import type { Metadata } from "next"
import Link from "next/link"
import { getPosts } from "@/lib/posts"
import { PostsByYear } from "@/components/post-list"

export const metadata: Metadata = { title: "Thoughts" }

export default function ThoughtsPage() {
  const posts = getPosts()

  return (
    <div className="mx-auto max-w-2xl px-5 py-12 md:py-20">
      <Link
        href="/"
        className="font-mono text-[11px] tracking-[0.18em] uppercase text-neutral-500 hover:text-neutral-200 transition-colors"
      >
        ← Home
      </Link>
      <h1 className="mt-6 text-2xl sm:text-3xl font-semibold tracking-tight text-[#fafafa]">
        Thoughts
      </h1>
      <p className="mt-3 text-sm sm:text-base text-neutral-400">
        Sharing unfathomably uncomfortable thoughts that keep me up at night.
      </p>

      <blockquote className="my-8 rounded-r-lg border-l-2 border-neutral-600 bg-[#121212]/80 border border-white/[0.06] py-3.5 pl-4 pr-4 text-sm text-neutral-300">
        <p>“I write entirely to find out what I&apos;m thinking, what I&apos;m looking at, what I see and what it means.”</p>
        <footer className="mt-2 font-mono text-[11px] tracking-wider text-neutral-500">
          — Joan Didion, &ldquo;Why I Write&rdquo;
        </footer>
      </blockquote>

      <div className="mt-12">
        {posts.length > 0 ? (
          <PostsByYear posts={posts} />
        ) : (
          <p className="font-mono text-xs text-neutral-500">Nothing here yet. Check back soon.</p>
        )}
      </div>
    </div>
  )
}
