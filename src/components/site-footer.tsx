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
            className="underline decoration-muted-foreground/40 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
          >
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  )
}

async function currentYear() {
  return new Date().getFullYear()
}

export async function SiteFooter() {
  return (
    <footer className="mt-20 flex flex-col items-start gap-4 border-t py-8 text-sm text-muted-foreground sm:mt-24 sm:flex-row sm:items-center sm:justify-between">
      <span>© {await currentYear()} {site.name}</span>
      <SocialLinks />
    </footer>
  )
}
