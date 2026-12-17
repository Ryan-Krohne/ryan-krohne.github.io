"use client"

import { useState } from "react"
import Link from "next/link"
import { site } from "@/lib/site"

export function FloatingMenu() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Thoughts", href: "/thoughts" },
    { label: "Photos", href: "/photos" },
  ]

  const externalLinks = [
    { label: "Anduril", href: "https://www.anduril.com" },
    { label: "Say Hi", href: site.calendar },
  ]

  const socialLinks = [
    site.links.x && { label: "X", href: site.links.x },
    site.links.github && { label: "GitHub", href: site.links.github },
    site.links.linkedin && { label: "LinkedIn", href: site.links.linkedin },
  ].filter((l): l is { label: string; href: string } => Boolean(l))

  return (
    <div
      className="fixed z-[60] w-fit overflow-hidden border border-white/[0.08] bg-[#121212]/95 shadow-[0_10px_36px_-22px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-all duration-200"
      style={{
        borderRadius: isOpen ? "20px" : "9999px",
        bottom: "calc(env(safe-area-inset-bottom) + 20px)",
        right: "calc(env(safe-area-inset-right) + 20px)",
      }}
    >
      {isOpen ? (
        <nav className="flex w-[min(82vw,280px)] flex-col items-end gap-[2px] px-6 py-5 text-right font-sans">
          <div className="flex flex-col items-end gap-2 w-full">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-[14px] font-medium text-neutral-300 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <span className="my-2.5 h-px w-9 bg-white/10" />

          <div className="flex flex-col items-end gap-2 w-full">
            {externalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                onClick={() => setIsOpen(false)}
                className="text-[13px] text-neutral-400 hover:text-white transition-colors"
              >
                {link.label} ↗
              </a>
            ))}
          </div>

          {socialLinks.length > 0 && (
            <>
              <span className="my-2.5 h-px w-9 bg-white/10" />
              <div className="flex items-center justify-end gap-3.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="text-[12px] font-mono tracking-wider uppercase text-neutral-500 hover:text-white transition-colors"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </>
          )}

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="mt-3.5 text-[12px] font-mono tracking-wider uppercase text-neutral-500 hover:text-neutral-300 transition-colors cursor-pointer"
          >
            Close
          </button>
        </nav>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Everything Ryan"
          className="whitespace-nowrap px-4 py-2.5 text-[12px] font-mono tracking-wider uppercase text-neutral-400 transition-colors hover:text-white cursor-pointer flex items-center gap-2"
        >
          <span className="inline-block h-[5px] w-[5px] rounded-full bg-neutral-300" />
          Everything Ryan
        </button>
      )}
    </div>
  )
}
