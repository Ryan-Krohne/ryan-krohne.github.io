import Link from "next/link"
import { site } from "@/lib/site"
import { ThemeToggle } from "@/components/theme-toggle"

const nav = [
  { href: "/thoughts", label: "Thoughts" },
  { href: "/photos", label: "Photos" },
]

export function SiteHeader() {
  return (
    <header className="flex items-center justify-between py-6 sm:py-8">
      <Link href="/" className="font-medium tracking-tight">
        {site.name}
      </Link>
      <nav className="flex items-center gap-3 text-sm text-muted-foreground sm:gap-5">
        {nav.map((item) => (
          <Link key={item.href} href={item.href} className="transition-colors hover:text-foreground">
            {item.label}
          </Link>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  )
}
