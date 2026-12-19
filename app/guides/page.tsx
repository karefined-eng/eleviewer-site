import type { Metadata } from "next"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { BreadcrumbJsonLd } from "@/components/breadcrumb-json-ld"
import { guides } from "@/lib/guides-data"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "EleViewer Guides — Open Office & PDF Files on Windows",
  description:
    "Step-by-step guides for opening DOCX, XLSX, PPTX, and PDF files on Windows without Microsoft Office, plus offline PDF text-to-speech and portable setup.",
  alternates: {
    canonical: "https://eleviewer.vercel.app/guides",
  },
  openGraph: {
    title: "EleViewer Guides — Open Office & PDF Files on Windows",
    description:
      "Step-by-step guides for opening DOCX, XLSX, PPTX, and PDF files on Windows without Microsoft Office, plus offline PDF text-to-speech and portable setup.",
    url: "https://eleviewer.vercel.app/guides",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EleViewer Guides — Open Office & PDF Files on Windows",
    description:
      "Step-by-step guides for opening DOCX, XLSX, PPTX, and PDF files on Windows without Microsoft Office, plus offline PDF text-to-speech and portable setup.",
    images: ["/opengraph-image"],
  },
}

export default function GuidesIndexPage() {
  const entries = Object.entries(guides)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "EleViewer Guides",
    description: metadata.description,
    url: "https://eleviewer.vercel.app/guides",
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:py-24">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          <BreadcrumbJsonLd
            items={[
              { name: "EleViewer", url: "https://eleviewer.vercel.app/" },
              { name: "Guides", url: "https://eleviewer.vercel.app/guides" },
            ]}
          />

          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-panel px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Step-by-step guides
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            Document Viewer Guides for Windows
          </h1>
          <p className="mt-5 max-w-2xl text-xl leading-8 text-muted-foreground">
            Practical walkthroughs for opening Office files without Microsoft 365, reading PDFs aloud offline, and running a portable viewer without admin rights.
          </p>

          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            {entries.map(([slug, guide]) => (
              <Link
                key={slug}
                href={`/guides/${slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-panel p-6 transition-all hover:border-accent/50 hover:bg-panel/80"
              >
                <div>
                  <h2 className="text-xl font-semibold text-foreground">
                    {guide.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {guide.description}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-accent opacity-80 transition-opacity group-hover:opacity-100">
                  Read guide
                  <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>

          <section className="mt-16 rounded-2xl border border-border bg-panel/40 p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-foreground">
              Explore more
            </h2>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <Link
                href="/use-cases"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-transparent px-6 text-sm font-medium text-foreground transition-colors hover:bg-panel"
              >
                Browse use cases
              </Link>
              <Link
                href="/alternatives"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-transparent px-6 text-sm font-medium text-foreground transition-colors hover:bg-panel"
              >
                Compare alternatives
              </Link>
              <Link
                href="/download"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Download for Windows
              </Link>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
