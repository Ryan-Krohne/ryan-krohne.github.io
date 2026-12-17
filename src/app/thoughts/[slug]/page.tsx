import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { MDXRemote } from "next-mdx-remote/rsc"
import { formatDate, formatTimestamp, getPost, getPosts } from "@/lib/posts"

export function generateStaticParams() {
  const slugs = getPosts().map((p) => ({ slug: p.slug }))
  return slugs.length > 0 ? slugs : [{ slug: "_" }]
}

export async function generateMetadata({ params }: PageProps<"/thoughts/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug)
  return post ? { title: post.title, description: post.summary } : {}
}

export default async function PostPage({ params }: PageProps<"/thoughts/[slug]">) {
  const post = getPost((await params).slug)
  if (!post) notFound()

  return (
    <article className="mx-auto max-w-2xl px-5 py-12 md:py-20">
      <Link
        href="/thoughts"
        className="font-mono text-[11px] tracking-[0.18em] uppercase text-neutral-400 hover:text-neutral-800 dark:text-neutral-500 dark:hover:text-neutral-200 transition-colors"
      >
        ← Thoughts
      </Link>
      <h1 className="mt-6 text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
        {post.title}
      </h1>
      <p className="mt-2 font-mono text-xs text-neutral-400 dark:text-neutral-500">
        {post.timestamp ? formatTimestamp(post.timestamp) : formatDate(post.date)}
      </p>
      <div className="prose prose-neutral mt-10 max-w-none dark:prose-invert prose-headings:font-semibold prose-headings:tracking-tight prose-a:underline-offset-4 prose-p:leading-relaxed">
        <MDXRemote source={post.content} />
      </div>
    </article>
  )
}
