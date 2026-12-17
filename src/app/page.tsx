import Image from "next/image"
import Link from "next/link"
import { getPosts } from "@/lib/posts"
import { PostList } from "@/components/post-list"
import { AsciiLogo } from "@/components/ascii-logo"
import { GooeyFilter, PixelTrail } from "@/components/pixel-trail"
import { assetPath, site } from "@/lib/site"

export default function Home() {
  const posts = getPosts().slice(0, 3)

  return (
    <div className="relative w-full bg-[#0a0a0a]">
      {/* Top Mouse Effect: Nexvyn Gooey Pixel Trail */}
      <div className="relative flex min-h-[calc(100vh-80px)] w-full flex-col overflow-hidden">
        <GooeyFilter id="gooey-filter-pixel-trail" strength={8} />
        <div
          className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
          style={{ filter: "url(#gooey-filter-pixel-trail)" }}
        >
          <PixelTrail
            pixelSize={28}
            fadeDuration={800}
            delay={200}
            pixelClassName="bg-[#737373]"
          />
        </div>

        {/* Hero Section Content */}
        <div className="relative z-10 mx-auto flex flex-1 w-full max-w-4xl flex-col items-center justify-center px-5 py-12 md:py-20 text-center">
          {/* Interactive ASCII Logo */}
          <div className="mb-8 sm:mb-10 w-full max-w-2xl" data-trail-exclude="true">
            <AsciiLogo ariaLabel="Ryan Krohne" className="mx-auto" />
          </div>

          {/* Main punchy statement */}
          <h1 className="text-[19px] sm:text-[22px] md:text-[26px] leading-[1.35] tracking-[-0.015em] text-[#fafafa] max-w-[28ch] mx-auto font-medium">
            Software engineer building systems at{" "}
            <a
              href="https://www.anduril.com"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[#fafafa] underline decoration-neutral-700 underline-offset-[4px] hover:decoration-white transition-colors"
            >
              Anduril
            </a>
            .
          </h1>

          {/* Subtitle / summary */}
          <p className="mt-5 text-[15px] md:text-[16px] leading-[1.65] text-[#a3a3a3] max-w-[44ch] mx-auto">
            I like building cool stuff, hacking on distributed systems, and thinking out loud.
          </p>

          {/* Action / Nav links */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-5 text-sm font-medium">
            <Link
              href="/thoughts"
              className="text-neutral-300 underline decoration-neutral-700 underline-offset-[4px] hover:text-white hover:decoration-white transition-colors"
            >
              Read Thoughts
            </Link>
            <span className="text-neutral-700">/</span>
            <Link
              href="/photos"
              className="text-neutral-300 underline decoration-neutral-700 underline-offset-[4px] hover:text-white hover:decoration-white transition-colors"
            >
              Photos
            </Link>
            <span className="text-neutral-700">/</span>
            <a
              href={site.calendar}
              target="_blank"
              rel="noreferrer"
              className="text-neutral-300 underline decoration-neutral-700 underline-offset-[4px] hover:text-white hover:decoration-white transition-colors"
            >
              Say hi ↗
            </a>
          </div>
        </div>
      </div>

      {/* Main Body Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-5 pb-20 text-center">
        {/* Featured visual: Cat picture in sleek Nexvyn dark card */}
        <figure className="mt-6 w-full max-w-lg mx-auto">
          <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#121212]/90 p-2 shadow-sm transition-transform hover:scale-[1.01] duration-300">
            <Image
              src={assetPath("/photos/cat.jpg")}
              alt="My gray cat stretched out across a floral bedsheet"
              width={1600}
              height={1200}
              sizes="(min-width: 672px) 512px, 100vw"
              priority
              className="w-full rounded-lg object-cover"
            />
          </div>
          <figcaption className="mt-3 font-mono text-[11px] tracking-wider uppercase text-neutral-500">
            My cat, mid-stretch
          </figcaption>
        </figure>

        {/* Latest thoughts */}
        {posts.length > 0 && (
          <section className="mt-20 w-full max-w-xl mx-auto text-left border-t border-white/[0.08] pt-10">
            <div className="mb-6 flex items-baseline justify-between">
              <h2 className="font-mono text-[11px] tracking-[0.18em] uppercase text-neutral-500">Latest Thoughts</h2>
              <Link
                href="/thoughts"
                className="font-mono text-[11px] tracking-[0.18em] uppercase text-neutral-500 hover:text-neutral-200 transition-colors"
              >
                All thoughts →
              </Link>
            </div>
            <PostList posts={posts} />
          </section>
        )}

        {/* Subtle minimal footer */}
        <footer className="mt-24 pt-8 pb-4 text-center border-t border-white/[0.06] w-full max-w-xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] font-mono text-neutral-500">
            <span>© {new Date().getFullYear()} {site.fullName}</span>
            <div className="flex items-center gap-4">
              {site.links.github && (
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-neutral-300 transition-colors"
                >
                  GitHub
                </a>
              )}
              {site.links.linkedin && (
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-neutral-300 transition-colors"
                >
                  LinkedIn
                </a>
              )}
              <a
                href={site.calendar}
                target="_blank"
                rel="noreferrer"
                className="hover:text-neutral-300 transition-colors"
              >
                Calendar
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
