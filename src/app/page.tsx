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
        <h1 className="text-3xl font-semibold tracking-tight">Hey, I&apos;m Ryan 👋</h1>
        <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
          <p>
            I&apos;m a software engineer, and I like building cool stuff. I&apos;ve worked everywhere
            from startups to big companies, and started a couple of my own along the way.
          </p>
          <p>
            Outside of work I like to travel and pick up languages. I write here occasionally,
            mostly about building.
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
