import type { Metadata } from "next"
import { BreadcrumbJsonLd } from "@/components/breadcrumb-json-ld"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { DOWNLOAD_URL, PORTABLE_DOWNLOAD_URL } from "@/lib/links"
import { RelatedAlternatives } from "@/components/related-alternatives"
import { EditorialProof } from "@/components/editorial-proof"
import { createArticleJsonLd } from "@/lib/editorial"

const pageTitle = "Microsoft Office Viewer Alternative for Windows | EleViewer"
const pageDescription =
  "Open DOCX, XLSX, and PPTX files with a free Windows alternative to the discontinued Microsoft Office viewers. No Microsoft 365 subscription required."
const pageUrl = "https://eleviewer.vercel.app/alternatives/microsoft-office-viewer"

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/opengraph-image"],
  },
}

const rows = [
  ["DOCX files", "Yes (read-only view)", "Word Viewer discontinued"],
  ["XLSX files", "Yes (read-only view; legacy .xls not supported)", "Excel Viewer discontinued"],
  ["PPTX files", "Yes (slide text & hierarchy)", "PowerPoint Viewer discontinued"],
  ["Portable option", "Yes (portable ZIP + per-user installer)", "No"],
  ["Admin rights", "Not required", "Varies by setup"],
  ["Offline use", "Yes (after download)", "Depends on app"],
]

export default function MicrosoftOfficeViewerAlternative() {
  const jsonLd = createArticleJsonLd({
    headline: "Microsoft Office Viewer Alternative for Windows",
    description: pageDescription,
    url: "https://eleviewer.vercel.app/alternatives/microsoft-office-viewer",
  })

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <article className="mx-auto max-w-4xl px-5 py-16 sm:py-24">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          <BreadcrumbJsonLd
            items={[
              { name: "EleViewer", url: "https://eleviewer.vercel.app/" },
              {
                name: "Alternatives",
                url: "https://eleviewer.vercel.app/alternatives",
              },
              {
                name: "Microsoft Office Viewer alternative",
                url: "https://eleviewer.vercel.app/alternatives/microsoft-office-viewer",
              },
            ]}
          />
          <p className="inline-flex items-center rounded-full border border-border bg-panel px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Alternative guide
          </p>
          <h1 className="mt-5 max-w-3xl text-balance text-3xl font-bold tracking-tight sm:text-5xl">
            A free alternative to Microsoft Office Viewer
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-muted-foreground">
            Microsoft Word Viewer, Excel Viewer, and PowerPoint Viewer were discontinued. EleViewer gives Windows users one portable app for opening common Office files without buying or installing Microsoft Office.
          </p>
          <div className="mt-10 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[520px] text-left text-sm">
              <caption className="sr-only">
                EleViewer compared with discontinued Microsoft viewers
              </caption>
              <thead className="bg-panel text-muted-foreground">
                <tr>
                  <th className="p-4 font-medium">Capability</th>
                  <th className="p-4 font-medium">EleViewer</th>
                  <th className="p-4 font-medium">Old Microsoft viewers</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([feature, eleviewer, microsoft]) => (
                  <tr key={feature} className="border-t border-border">
                    <th className="p-4 font-medium">{feature}</th>
                    <td className="p-4 text-muted-foreground">{eleviewer}</td>
                    <td className="p-4 text-muted-foreground">{microsoft}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <section className="mt-12">
            <h2 className="mb-4 text-2xl font-semibold text-foreground">When to choose Microsoft 365 or Office Online</h2>
            <p className="mb-4 leading-7 text-muted-foreground">
              If you need full editing fidelity, tracked changes, comments, Excel macros, live chart recalculation, or legacy binary <code>.xls</code>/<code>.doc</code>/<code>.ppt</code> support, use Microsoft 365, Office for the web, or LibreOffice.
            </p>

            <h2 className="mt-8 mb-4 text-2xl font-semibold text-foreground">When to choose EleViewer</h2>
            <p className="mb-4 leading-7 text-muted-foreground">
              EleViewer is a free, open-source replacement for the retired viewers when you want to read modern <code>.docx</code>, <code>.xlsx</code>, and <code>.pptx</code> files offline on Windows 10 or 11 alongside PDFs, Markdown, CSV, HTML, and TXT—without an account or cloud upload. It is an end-user desktop app, not a developer office viewer library.
            </p>
          </section>

          <div className="mt-8 rounded-lg border border-border bg-panel/50 p-4 text-left font-mono text-xs leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">Note:</span> EleViewer opens DOCX, XLSX, and PPTX files for local reading. Complex layouts, embedded charts, macros, animations, and legacy <code>.xls</code> files are not supported.
          </div>

          <EditorialProof />

          <section className="mt-12 rounded-xl border border-border bg-panel/50 p-6">
            <h2 className="text-xl font-semibold">Which files can it open?</h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              EleViewer supports DOCX, XLSX, PPTX, PDF, Markdown, CSV, HTML, and TXT. It also includes offline PDF Read Aloud, local course folders, session restore, and a built-in browser panel.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={DOWNLOAD_URL}
                className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Download for Windows
              </a>
              <a
                href={PORTABLE_DOWNLOAD_URL}
                className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-transparent px-6 text-sm font-medium text-foreground transition-colors hover:bg-panel"
              >
                Download portable ZIP
              </a>
            </div>
          </section>

          <hr className="my-16 border-border" />
          <RelatedAlternatives currentSlug="microsoft-office-viewer" />
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}
