import type { Metadata } from "next"
import Image from "next/image"
import { photos } from "@/lib/site"

export const metadata: Metadata = { title: "Photos" }

export default function PhotosPage() {
  return (
    <>
      <h1 className="pt-8 text-3xl font-semibold tracking-tight">Photos</h1>
      <p className="mt-4 text-muted-foreground">Things I&apos;ve seen.</p>
      <div className="mt-12">
        {photos.length > 0 ? (
          <div className="columns-1 gap-4 sm:columns-2">
            {photos.map((photo, i) => (
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 640px) 336px, 100vw"
                preload={i < 2}
                className="mb-4 w-full break-inside-avoid rounded-lg"
              />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">Nothing here yet. Check back soon.</p>
        )}
      </div>
    </>
  )
}
