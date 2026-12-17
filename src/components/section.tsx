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
    <section className="mt-16 w-full max-w-xl text-left border-t border-black/[0.07] dark:border-white/[0.08] pt-10">
      <div className="mb-6 flex items-baseline justify-between">
        <h2 className="font-mono text-[11px] tracking-[0.18em] uppercase text-neutral-500">{title}</h2>
        {href && (
          <Link
            href={href}
            className="font-mono text-[11px] tracking-[0.18em] uppercase text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            {linkLabel ?? "View all"} →
          </Link>
        )}
      </div>
      {children}
    </section>
  )
}
