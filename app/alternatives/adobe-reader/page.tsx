import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { DOWNLOAD_URL, PORTABLE_DOWNLOAD_URL } from "@/lib/links"
import { BreadcrumbJsonLd } from "@/components/breadcrumb-json-ld"
import { RelatedAlternatives } from "@/components/related-alternatives"
import { EditorialProof } from "@/components/editorial-proof"
import { createArticleJsonLd } from "@/lib/editorial"

const pageTitle = "Adobe Reader Alternative for Windows | EleViewer"
const pageDescription =
  "A free, portable Windows alternative to Adobe Reader that opens PDFs alongside DOCX, XLSX, and PPTX files offline with zero desktop telemetry."
const pageUrl = "https://eleviewer.vercel.app/alternatives/adobe-reader"

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: pageUrl },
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
  ["PDF Support", "Yes", "Yes"], 
  ["DOCX, XLSX, PPTX Support", "Yes (read-only view)", "Requires paid subscription / cloud conversion"], 
  ["Text-to-Speech (Read Aloud)", "Yes (Native Windows voices, PDF)", "Yes"], 
  ["Portable option", "Yes (portable ZIP + per-user installer)", "No (Large installer required)"], 
  ["Offline Operation", "Local processing after download", "Cloud features deeply integrated"], 
  ["Usage Telemetry", "None in the desktop app", "Usage data collected by default"]
]

export default function AdobeReaderAlternative() { 
  const jsonLd = createArticleJsonLd({
    headline: "Adobe Reader Alternative for Windows",
    description: pageDescription,
    url: "https://eleviewer.vercel.app/alternatives/adobe-reader",
  })
  
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <article className="mx-auto max-w-4xl px-5 py-16 sm:py-24">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
          <BreadcrumbJsonLd items={[{ name: "EleViewer", url: "https://eleviewer.vercel.app/" }, { name: "Alternatives", url: "https://eleviewer.vercel.app/alternatives" }, { name: "Adobe Reader alternative", url: "https://eleviewer.vercel.app/alternatives/adobe-reader" }]} />
          
          <p className="inline-flex items-center rounded-full border border-border bg-panel px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Alternative guide
          </p>
          <h1 className="mt-5 max-w-3xl text-balance text-3xl font-bold tracking-tight sm:text-5xl">
            A Lightweight Alternative to Adobe Acrobat Reader
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-muted-foreground">
            Adobe Acrobat Reader is the industry standard for PDF viewing, but it is a heavy application that requires an installer, background update services, and cloud integration. If you need a fast, portable viewer that also opens Office files, EleViewer is the perfect alternative.
          </p>
          
          <div className="mt-10 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[520px] text-left text-sm">
              <caption className="sr-only">EleViewer compared with Adobe Acrobat Reader</caption>
              <thead className="bg-panel text-muted-foreground">
                <tr>
                  <th className="p-4 font-medium">Capability</th>
                  <th className="p-4 font-medium">EleViewer</th>
                  <th className="p-4 font-medium">Adobe Acrobat Reader</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map(([feature, eleviewer, competitor]) => (
                  <tr key={feature} className="border-t border-border">
                    <th className="p-4 font-medium">{feature}</th>
                    <td className="p-4 text-muted-foreground">{eleviewer}</td>
                    <td className="p-4 text-muted-foreground">{competitor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <section className="mt-12">
            <h2 className="mb-4 text-2xl font-semibold text-foreground">When to choose Adobe Acrobat Reader</h2>
            <p className="mb-4 text-muted-foreground">
              If your workflow relies on filling out complex, interactive PDF forms, validating digital signatures, or advanced PDF printing controls, you should use Adobe Acrobat Reader. It is the most robust tool for advanced PDF-specific workflows.
            </p>
            
            <h2 className="mt-8 mb-4 text-2xl font-semibold text-foreground">When to choose EleViewer</h2>
            <p className="mb-4 text-muted-foreground">
              If you are a student or professional who frequently receives a mix of <code>.pdf</code>, <code>.docx</code>, and <code>.xlsx</code> files, EleViewer keeps you focused. It runs as a single portable application, meaning no background update services are installed on your computer. Plus, all your documents are processed strictly locally with zero usage telemetry.
            </p>
          </section>
          <EditorialProof />
          
          <section className="mt-12 rounded-xl border border-border bg-panel/50 p-6">
            <h2 className="text-xl font-semibold">Try the portable alternative</h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              Choose the per-user Windows installer or extract the portable ZIP. No admin rights and no sign-ups required.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={DOWNLOAD_URL} className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
                Download for Windows
              </a>
              <a href={PORTABLE_DOWNLOAD_URL} className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-transparent px-6 text-sm font-medium text-foreground transition-colors hover:bg-panel">
                Download portable ZIP
              </a>
            </div>
          </section>

          <hr className="my-16 border-border" />
          <RelatedAlternatives currentSlug="adobe-reader" />
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}
