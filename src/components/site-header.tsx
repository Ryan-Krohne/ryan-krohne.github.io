"use client"

import Link from "next/link"
import { site } from "@/lib/site"
import { ThemeToggle } from "@/components/theme-toggle"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 flex items-start justify-between p-5 md:p-8 backdrop-blur-md bg-[#0a0a0a]/80 border-b border-white/[0.06] transition-colors">
      <Link
        href="/"
        className="flex flex-col gap-1.5 font-mono text-[10px] md:text-[11px] tracking-[0.18em] uppercase leading-none group"
      >
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block h-[6px] w-[6px] bg-neutral-200 group-hover:scale-125 transition-transform"
          />
          <span className="text-neutral-100 font-semibold">{site.fullName.toUpperCase()}</span>
        </div>
        <div className="flex items-center gap-2 pl-[14px]">
          <span
            aria-hidden="true"
            className="inline-block h-[6px] w-[6px] border border-neutral-600"
          />
          <span className="text-neutral-500">SOFTWARE ENGINEER @ ANDURIL</span>
        </div>
      </Link>
      <div className="flex items-center gap-4 md:gap-5 font-mono">
        <ThemeToggle />
      </div>
    </header>
  )
}
