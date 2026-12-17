import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { site } from "@/lib/site"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteHeader } from "@/components/site-header"
import { FloatingMenu } from "@/components/floating-menu"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: { default: site.title, template: `%s — ${site.fullName}` },
  description: site.description,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#0a0a0a] text-neutral-100 antialiased font-sans selection:bg-white selection:text-black">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <div className="relative min-h-dvh flex flex-col justify-between">
            <SiteHeader />
            <main className="flex-1 w-full">{children}</main>
            <FloatingMenu />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
