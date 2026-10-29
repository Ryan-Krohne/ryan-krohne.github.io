import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { MDXRemote } from "next-mdx-remote/rsc"
import { formatDate, formatTimestamp, getPost, getPosts } from "@/lib/posts"

export function generateStaticParams() {
  const slugs = getPosts().map((p) => ({ slug: p.slug }))
  // Cache Components requires at least one param; this placeholder just 404s.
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
    <article className="pt-8">
      <Link href="/thoughts" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
        ← Thoughts
      </Link>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight">{post.title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {post.timestamp ? formatTimestamp(post.timestamp) : formatDate(post.date)}
      </p>
      <div className="prose prose-neutral mt-10 max-w-none dark:prose-invert prose-headings:font-semibold prose-headings:tracking-tight prose-a:underline-offset-4">
        <MDXRemote source={post.content} />
      </div>
    </article>
  )
}
