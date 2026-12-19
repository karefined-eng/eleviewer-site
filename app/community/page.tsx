import type { Metadata } from "next"
import Link from "next/link"
import { BreadcrumbJsonLd } from "@/components/breadcrumb-json-ld"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = {
  title: "EleViewer Community — Join the Study Community",
  description:
    "Connect with other EleViewer users, share workflows, and join the EleViewer community for feature ideas and study feedback.",
  alternates: { canonical: "https://eleviewer.vercel.app/community" },
  openGraph: {
    title: "EleViewer Community",
    description: "Share study workflows, request features, report bugs, and follow EleViewer releases.",
    url: "https://eleviewer.vercel.app/community",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EleViewer Community",
    description: "Share study workflows, request features, report bugs, and follow EleViewer releases.",
    images: ["/opengraph-image"],
  },
}

export default function CommunityPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <BreadcrumbJsonLd
        items={[
          { name: "EleViewer", url: "https://eleviewer.vercel.app/" },
          { name: "Community", url: "https://eleviewer.vercel.app/community" },
        ]}
      />
      <main id="main-content" className="flex-1 px-5 py-16 sm:py-24">
      <article className="mx-auto max-w-3xl">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-panel px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Community
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Join the EleViewer community
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          Share study workflows, post feedback, ask questions, and stay in the loop on releases and feature ideas for EleViewer.
        </p>

        <section className="mt-10 space-y-5 text-sm leading-7 text-muted-foreground">
          <h2 className="text-xl font-semibold text-foreground">A practical study workflow community</h2>
          <p>
            EleViewer is designed for students and researchers who need to move quickly between PDFs, Office documents, spreadsheets, presentations, and notes. The community is useful for sharing Windows-specific workflows, document organization techniques, accessibility feedback, and reproducible bug reports.
          </p>
          <p>
            When requesting a feature or reporting a problem, include the EleViewer version, Windows 10 or 11 build, affected file format, and exact steps that reproduce the issue. Remove private file names or document contents before posting; use only test documents and non-sensitive examples.
          </p>
          <h2 className="pt-2 text-xl font-semibold text-foreground">How to contribute effectively</h2>
          <p>
            Start by searching existing discussions or GitHub issues for similar reports. Describe what you expected, what happened, and whether the issue occurs with a local sample file. For accessibility questions, explain the assistive technology or keyboard workflow involved so maintainers can reproduce the problem.
          </p>
        </section>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="https://chat.whatsapp.com/FeofuieK0Ae51KdUZEvwTQ"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Open community chat
          </a>
          <Link
            href="/review"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-panel px-6 text-sm font-medium text-foreground transition-colors hover:bg-panel/80"
          >
            Send feedback instead
          </Link>
        </div>

        <div className="mt-10 rounded-xl border border-border bg-panel/60 p-6 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.4)]">
          <h2 className="text-lg font-semibold text-foreground">What you can do here</h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
            <li>• Share study setups and document workflows that work well on Windows.</li>
            <li>• Request features, report bugs, and vote on priorities.</li>
            <li>• Keep up with release notes, updates, and best practices.</li>
          </ul>
        </div>
      </article>
      </main>
      <SiteFooter />
    </div>
  )
}
