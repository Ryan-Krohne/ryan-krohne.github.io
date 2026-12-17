import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { photos } from "@/lib/site"

export const metadata: Metadata = { title: "Photos" }

export default function PhotosPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 md:py-20">
      <Link
        href="/"
        className="font-mono text-[11px] tracking-[0.18em] uppercase text-neutral-500 hover:text-neutral-200 transition-colors"
      >
        ← Home
      </Link>
      <h1 className="mt-6 text-2xl sm:text-3xl font-semibold tracking-tight text-[#fafafa]">
        Photos
      </h1>
      <p className="mt-3 text-sm sm:text-base text-neutral-400">
        Fleeting moments from my life.
      </p>
      <div className="mt-12">
        {photos.length > 0 ? (
          <div className="columns-1 gap-5 sm:columns-2">
            {photos.map((photo, i) => (
              <div
                key={photo.src}
                className="mb-5 break-inside-avoid overflow-hidden rounded-xl border border-white/[0.08] bg-[#121212]/90 p-2 shadow-sm transition-transform hover:scale-[1.01] duration-300"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 640px) 440px, 100vw"
                  preload={i < 2}
                  className="w-full rounded-lg object-cover"
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="font-mono text-xs text-neutral-500">Nothing here yet. Check back soon.</p>
        )}
      </div>
    </div>
  )
}
