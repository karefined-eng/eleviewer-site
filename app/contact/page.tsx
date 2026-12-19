import type { Metadata } from "next"
import { Mail, MessageSquare, Bug } from "lucide-react"
import { BreadcrumbJsonLd } from "@/components/breadcrumb-json-ld"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { GITHUB_PROFILE_URL, ISSUES_URL } from "@/lib/links"

export const metadata: Metadata = {
  title: "Contact EleViewer — Support, Bug Reports, and Feedback",
  description: "Contact the EleViewer maintainer, report bugs, request features, or join GitHub discussions for support.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact EleViewer",
    description: "Support, bug reports, feature requests, and community discussions.",
    url: "https://eleviewer.vercel.app/contact",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact EleViewer",
    description: "Support, bug reports, feature requests, and community discussions.",
    images: ["/opengraph-image"],
  },
}

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <BreadcrumbJsonLd
        items={[
          { name: "EleViewer", url: "https://eleviewer.vercel.app/" },
          { name: "Contact", url: "https://eleviewer.vercel.app/contact" },
        ]}
      />
      <main id="main-content" className="flex-1 px-5 py-16 sm:py-24">
        <article className="mx-auto max-w-3xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">Support and feedback</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Contact EleViewer</h1>
          <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">
            EleViewer is maintained as an open-source project. Use the appropriate public channel below so reports are reviewable and can be addressed in the open.
          </p>

          <section className="mt-8 space-y-4 text-sm leading-7 text-muted-foreground">
            <h2 className="text-xl font-semibold text-foreground">What to include in a support request</h2>
            <p>
              For reproducible results, include the EleViewer version, the Windows 10 or Windows 11 build, the affected PDF, DOCX, XLSX, PPTX, Markdown, CSV, or HTML format, and the exact steps taken before the problem appeared. Remove private document names, document contents, file paths, and other sensitive details before submitting a report.
            </p>
            <p>
              For feature requests, explain the study or document workflow you are trying to complete and note whether it is a desktop-app, website, download, or documentation issue. Product bug reports are handled through GitHub Issues, while general discussion and feature proposals are handled through GitHub Discussions.
            </p>
          </section>

          <section className="mt-10 grid gap-4 sm:grid-cols-2">
            <a href={ISSUES_URL} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-border bg-panel p-6 hover:border-accent/50">
              <Bug className="h-5 w-5 text-accent" />
              <h2 className="mt-3 font-semibold">Report a bug</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Include Windows version, EleViewer version, file format, and reproducible steps.</p>
            </a>
            <a href="https://github.com/karefined-eng/eleviewer/discussions" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-border bg-panel p-6 hover:border-accent/50">
              <MessageSquare className="h-5 w-5 text-accent" />
              <h2 className="mt-3 font-semibold">Ask a question</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Discuss workflows, feature ideas, and general product questions.</p>
            </a>
            <a href="/review" className="rounded-xl border border-border bg-panel p-6 hover:border-accent/50">
              <Mail className="h-5 w-5 text-accent" />
              <h2 className="mt-3 font-semibold">Submit app feedback</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Use the review and feedback form for desktop-app suggestions and reports.</p>
            </a>
            <a href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-border bg-panel p-6 hover:border-accent/50">
              <MessageSquare className="h-5 w-5 text-accent" />
              <h2 className="mt-3 font-semibold">View the maintainer</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">Follow source, releases, issues, and project activity on GitHub.</p>
            </a>
          </section>
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}
