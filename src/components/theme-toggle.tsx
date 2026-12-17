"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="h-4 w-14 font-mono text-[10px] md:text-[11px] tracking-[0.18em] uppercase text-neutral-500">
        ◐ ...
      </div>
    )
  }

  const isDark = resolvedTheme === "dark"

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      className="flex items-center gap-1.5 text-[10px] md:text-[11px] font-mono tracking-[0.18em] uppercase text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors cursor-pointer"
    >
      <span aria-hidden="true" className="text-[14px] leading-none">◐</span>
      <span>{isDark ? "LIGHT" : "DARK"}</span>
    </button>
  )
}
