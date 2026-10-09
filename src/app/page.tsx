import Image from "next/image"
import { getPosts } from "@/lib/posts"
import { PostList } from "@/components/post-list"
import { Section } from "@/components/section"
import { SocialLinks } from "@/components/site-footer"

export default function Home() {
  const posts = getPosts().slice(0, 3)

  return (
    <>
      <section className="pt-8">
        <h1 className="text-3xl font-semibold tracking-tight">Hi, I&apos;m Ryan.</h1>
        <div className="mt-6 space-y-1 leading-relaxed text-muted-foreground">
          <p>I like building cool stuff.</p>
          <p>
            SWE @ <span className="text-foreground">Anduril</span>. Formerly a founder, which
            mostly meant making bad decisions quickly.
          </p>
        </div>
        <SocialLinks className="mt-6 flex flex-wrap gap-4 text-sm text-muted-foreground" />
      </section>

      <figure className="mt-16">
        <Image
          src="/photos/cat.jpg"
          alt="My gray cat stretched out across a floral bedsheet"
          width={1600}
          height={1200}
          sizes="(min-width: 672px) 624px, 100vw"
          preload
          className="w-full rounded-lg"
        />
        <figcaption className="mt-2 text-sm text-muted-foreground">My cat, mid-stretch.</figcaption>
      </figure>

      {posts.length > 0 && (
        <Section title="Latest" href="/thoughts" linkLabel="All thoughts">
          <PostList posts={posts} />
        </Section>
      )}
    </>
  )
}
