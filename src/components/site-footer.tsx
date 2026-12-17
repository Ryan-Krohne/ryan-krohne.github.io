import { site } from "@/lib/site"

export function SocialLinks({ className }: { className?: string }) {
  const { email, github, linkedin, x } = site.links
  const links = [
    { label: "Say hi", href: site.calendar },
    email && { label: "Email", href: `mailto:${email}` },
    github && { label: "GitHub", href: github },
    linkedin && { label: "LinkedIn", href: linkedin },
    x && { label: "X", href: x },
  ].filter((l): l is { label: string; href: string } => Boolean(l))

  if (links.length === 0) return null

  return (
    <ul className={className ?? "flex flex-wrap gap-4"}>
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            target={l.href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noreferrer"
            className="font-mono text-[11px] tracking-wider uppercase text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  )
}

export function SiteFooter() {
  return (
    <footer className="mt-20 flex flex-col items-start gap-4 border-t border-black/[0.06] dark:border-white/[0.06] py-8 text-sm text-neutral-500 sm:mt-24 sm:flex-row sm:items-center sm:justify-between font-mono text-[12px]">
      <span>© {new Date().getFullYear()} {site.fullName}</span>
      <SocialLinks />
    </footer>
  )
}
