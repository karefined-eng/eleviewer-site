import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { BreadcrumbJsonLd } from "@/components/breadcrumb-json-ld"
import { EditorialProof } from "@/components/editorial-proof"
import { createArticleJsonLd } from "@/lib/editorial"
import { DOWNLOAD_URL } from "@/lib/links"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Local Document Viewer for Windows — Privacy & Telemetry | EleViewer",
  description: "Open PDF, DOCX, XLSX, and PPTX locally on Windows with no account, no cloud uploads, and no usage telemetry in the desktop app. See desktop vs. website data.",
  alternates: { canonical: "/privacy/local-document-viewer" },
  openGraph: {
    url: "https://eleviewer.vercel.app/privacy/local-document-viewer",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
}

const comparisonRows = [
  [
    "Document processing",
    "Runs locally on your Windows PC. No cloud uploads or server-side conversions.",
    "N/A — the website does not open or upload your documents.",
  ],
  [
    "Account required",
    "No account, login, or license key.",
    "No account required to browse or download.",
  ],
  [
    "Usage telemetry & analytics",
    "None. No tracking of opened files, reading time, or feature usage.",
    "Uses Vercel Analytics and Vercel Speed Insights to understand site traffic and performance.",
  ],
  [
    "Server logs",
    "Only if you submit optional in-app feedback or crash reports to /api/feedback.",
    "Vercel collects standard HTTP logs (IP address, user agent, referring URL) for security and reliability.",
  ],
  [
    "Network connections",
    "Only for optional GitHub release checks, user-submitted feedback, or sites you visit in the Web Panel (Ctrl+T).",
    "Normal browser HTTPS requests to load pages and download releases from GitHub.",
  ],
]

export default function LocalDocumentViewerPrivacyPage() {
  const jsonLd = createArticleJsonLd({
    headline: "Local Document Viewer for Windows — Privacy & Telemetry",
    description: "Open PDF, DOCX, XLSX, and PPTX locally on Windows with no account, no cloud uploads, and no usage telemetry in the desktop app. See desktop vs. website data.",
    url: "https://eleviewer.vercel.app/privacy/local-document-viewer",
  })

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <article className="mx-auto max-w-4xl px-5 py-16 sm:py-24">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
          <BreadcrumbJsonLd
            items={[
              { name: "EleViewer", url: "https://eleviewer.vercel.app/" },
              { name: "Privacy", url: "https://eleviewer.vercel.app/privacy" },
              {
                name: "Local Document Viewer",
                url: "https://eleviewer.vercel.app/privacy/local-document-viewer",
              },
            ]}
          />
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-panel px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Privacy focus
          </p>
          <h1 className="mt-5 max-w-3xl text-balance text-3xl font-bold tracking-tight sm:text-5xl">
            Local Document Viewer for Windows
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-muted-foreground">
            Open PDF, DOCX, XLSX, and PPTX files directly on your Windows PC without cloud uploads, an account, or usage telemetry inside the desktop app.
          </p>

          <section className="mt-10 rounded-xl border border-border bg-panel/50 p-6">
            <h2 className="text-xl font-semibold">Does EleViewer upload your files or track what you read?</h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              No. The EleViewer desktop app processes documents locally on your computer and collects no usage telemetry. It does not require a sign-in or send opened files to EleViewer servers. However, this marketing website (<code>eleviewer.vercel.app</code>) is separate and uses Vercel Analytics, Speed Insights, and standard hosting logs.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Desktop app vs. marketing website</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Data handling differs between the installed Windows app and this website.
            </p>
            <div className="mt-5 overflow-x-auto rounded-lg border border-border">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">Comparison of data handling between the EleViewer desktop app and website</caption>
                <thead>
                  <tr className="border-b border-border bg-panel">
                    <th scope="col" className="px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                      Category
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                      Desktop app
                    </th>
                    <th scope="col" className="px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                      This website
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60 bg-background">
                  {comparisonRows.map(([category, desktop, website]) => (
                    <tr key={category} className="transition-colors hover:bg-panel/40">
                      <td className="px-4 py-3 align-top font-mono text-xs font-medium text-foreground">
                        {category}
                      </td>
                      <td className="px-4 py-3 align-top text-muted-foreground">
                        {desktop}
                      </td>
                      <td className="px-4 py-3 align-top text-muted-foreground">
                        {website}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-12 grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-panel/50 p-6">
              <h2 className="text-xl font-semibold">Local document processing</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                When you open a PDF, DOCX, XLSX, or PPTX file, EleViewer renders it on your own Windows computer without cloud conversion or server-side text extraction. Notes, bookmarks, and the local vault filename index stay in your Windows user storage.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-panel/50 p-6">
              <h2 className="text-xl font-semibold">No usage telemetry</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                The EleViewer desktop app does not include analytics SDKs, ad trackers, or background usage reporting. We do not track which features you use, how long you study, or which filenames you open.
              </p>
            </div>
          </section>

          <div className="mt-8 rounded-lg border border-border bg-panel/50 p-4 text-left font-mono text-xs leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Note on OS traces &amp; network use:</span>{" "}
            We do not claim zero network activity or zero traces on Windows. Optional features—update checks via GitHub, user-submitted feedback/crash reports, and websites you open in the built-in Web Panel (Ctrl+T)—use your internet connection. Windows itself also maintains normal cache, prefetch, and recent-file history.
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-3">
            <a
              href={DOWNLOAD_URL}
              className="flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Download EleViewer
            </a>
            <Link
              href="/privacy"
              className="flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-transparent px-6 text-sm font-medium text-foreground transition-colors hover:bg-panel"
            >
              Read the full privacy policy
            </Link>
          </div>

          <EditorialProof />
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}
