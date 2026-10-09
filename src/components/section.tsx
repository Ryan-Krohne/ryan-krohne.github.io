import Link from "next/link"

export function Section({
  title,
  href,
  linkLabel,
  children,
}: {
  title: string
  href?: string
  linkLabel?: string
  children: React.ReactNode
}) {
  return (
    <section className="mt-16">
      <div className="mb-6 flex items-baseline justify-between">
        <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
        {href && (
          <Link href={href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            {linkLabel ?? "View all"} →
          </Link>
        )}
      </div>
      {children}
    </section>
  )
}
