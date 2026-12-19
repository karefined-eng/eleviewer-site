import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { DOWNLOAD_URL } from "@/lib/links"
import { BreadcrumbJsonLd } from "@/components/breadcrumb-json-ld"
import { EditorialProof } from "@/components/editorial-proof"
import { createArticleJsonLd } from "@/lib/editorial"
import { TrackedDownloadLink } from "@/components/tracked-download-link"

type FormatRow = [string, string, string, string] // Format, Open/View, Text Extraction, Limitations

type GuideFaq = {
  question: string
  answer: string
}

type Guide = {
  title: string
  description: string
  question: string
  answer: string
  keyFacts?: [string, string][]
  steps: string[]
  related: [string, string][]
  notice?: {
    label: string
    message: string
  }
  limitations?: string
  formatMatrix?: FormatRow[]
  faqs?: GuideFaq[]
  showInlineDownload?: boolean
  inlineDownloadLocation?: string
}

const guides: Record<string, Guide> = {
  "open-docx-without-word": {
    title: "How to Open DOCX Files Without Microsoft Word",
    description: "Open DOCX files on Windows 10 or 11 without Microsoft Word, an Office subscription, installation, or admin rights.",
    question: "Can you open a DOCX file without Microsoft Word?",
    answer: "Yes. EleViewer opens DOCX files for free on Windows 10 and 11. It is a portable app, so you can download one .exe and open a Word document without installing Microsoft Office or creating an account.",
    steps: [
      "Download the portable EleViewer .exe.", 
      "Drag and drop your .docx file into the window, or press Ctrl+O.", 
      "Read the document, search it, or keep it beside your notes in the split view.", 
      "EleViewer is a viewer, not an editor. You can copy text but not modify the original document."
    ],
    limitations: "EleViewer provides a clean reading view for text, headings, basic tables, and common images. It does not support editing, saving changes, tracked changes, comments, macros, complex charts, or embedded objects.",
    related: [
      ["Open XLSX without Excel", "/guides/open-xlsx-without-excel"],
      ["Portable document viewer", "/guides/portable-document-viewer"],
      ["PDF text-to-speech guide", "/guides/pdf-text-to-speech-windows"],
      ["EleViewer for students", "/use-cases/students"],
    ],
  },
  "open-xlsx-without-excel": {
    title: "How to Open XLSX & Excel Files Without Excel (Free Windows App)",
    description: "Open XLSX files without Excel on Windows 10/11 with a free offline app. No upload or install. Desktop viewer (not a web tool or library); .xlsx only, not .xls.",
    question: "How can I open an XLSX or Excel file without Microsoft Excel?",
    answer: "Use EleViewer, a free, open-source offline desktop app for Windows 10 and 11. It opens .xlsx and .csv files locally so you can read spreadsheet cell values without Microsoft Excel, a subscription, an account, or cloud uploads. EleViewer is an end-user Windows viewer—not an online converter and not a developer or office viewer library.",
    keyFacts: [
      ["App type", "Free offline Windows 10/11 app (not a web tool or library)"],
      ["Supported sheets", ".xlsx (read-only) and .csv (table & raw text)"],
      ["Legacy .xls", "Not documented as supported — convert to .xlsx first"],
      ["Install & privacy", "Portable ~135 MB .exe, no admin rights, zero uploads"],
    ],
    steps: [
      "Download the portable EleViewer .exe for Windows 10 or 11 (about 135 MB; no installer or admin rights required).",
      "Open the executable directly from your Downloads folder, course folder, or USB drive.",
      "Press Ctrl+O or drag your .xlsx file (or .csv file) into the window. Larger files load asynchronously so the workspace stays responsive.",
      "Read spreadsheet cell values in the local table view. Your file stays on your computer, and .xlsx files open read-only.",
    ],
    notice: {
      label: "Legacy .xls note",
      message: "EleViewer documents support for modern .xlsx and .csv files only—not older binary .xls (Excel 97–2003) files. If you have a .xls file, convert it to .xlsx or .csv first using LibreOffice Calc or Excel for the web, then open the converted file offline in EleViewer.",
    },
    formatMatrix: [
      [".xlsx", "Read-only table view (async load in v1.3.7)", "Cell values & text data", "No editing, formula calculation, charts, pivot tables, macros, or complex conditional formatting"],
      [".csv", "Table view & raw text view", "Full text", "Plain delimited text only (no formulas or styling)"],
      [".xls (legacy)", "Not supported / unverified", "Convert to .xlsx or .csv first", "Legacy binary Excel 97–2003 format; convert in LibreOffice Calc or Excel Web before opening"],
    ],
    limitations: "EleViewer is a read-only desktop viewer for .xlsx files: it displays saved cell values and text data, not live formulas or interactive spreadsheets. It does not support editing .xlsx cells, formula evaluation, charts, pivot tables, macros, or complex conditional formatting. It is an end-user Windows app, not an online converter or coding library.",
    faqs: [
      {
        question: "Does EleViewer open legacy .xls files?",
        answer: "No. EleViewer only documents support for modern .xlsx (Office Open XML) and .csv spreadsheets. Legacy binary .xls files (Excel 97–2003) are not documented as supported. Convert .xls files to .xlsx or .csv first using LibreOffice Calc or Excel for the web, then open the converted file offline in EleViewer.",
      },
      {
        question: "Is EleViewer an online Excel viewer or a coding library?",
        answer: "No to both. EleViewer is a free, open-source (GPLv3) offline desktop application for Windows 10 and 11. It processes files locally with no uploads and is not an embeddable developer SDK or office viewer library.",
      },
      {
        question: "Can I edit cells or calculate Excel formulas?",
        answer: "No for .xlsx files. EleViewer reads saved cell values and text data without Microsoft Excel; it does not edit .xlsx cells, evaluate formulas, or render charts, pivot tables, or macros. For plain .csv files, EleViewer includes table and raw text views with basic editing.",
      },
      {
        question: "Do I need to upload my spreadsheet or install Microsoft Office?",
        answer: "No. Your spreadsheet stays on your PC, and EleViewer runs as a single portable .exe without Microsoft Office, an account, or administrator rights. Note that antivirus software, group policies, and school or workplace execution restrictions still apply.",
      },
    ],
    related: [
      ["Office viewers documentation", "/docs/office-viewers"],
      ["Open DOCX without Word", "/guides/open-docx-without-word"],
      ["Open PPTX without PowerPoint", "/guides/open-pptx-without-powerpoint"],
      ["All-in-one Office viewer guide", "/guides/open-pdf-docx-xlsx-without-office"],
      ["Microsoft Office Viewer alternative", "/alternatives/microsoft-office-viewer"],
      ["FreeFileViewer alternative", "/alternatives/freefileviewer"],
      ["Download EleViewer", "/download"],
    ],
    showInlineDownload: true,
    inlineDownloadLocation: "guide_xlsx",
  },
  "open-pptx-without-powerpoint": {
    title: "How to Open PPTX Files Without PowerPoint (Free Windows App)",
    description: "Open PPTX files without PowerPoint on Windows 10/11. Free offline desktop viewer—no upload, no coding library. Reads slide text; no animations or slide edits.",
    question: "How can I open a PPTX file without Microsoft PowerPoint?",
    answer: "Use EleViewer, a free, open-source offline desktop app for Windows 10 and 11. It opens .pptx presentations locally without PowerPoint, an account, or cloud uploads, extracting slide text, headings, nested bullet levels, and grouped-shape content for reading and study. EleViewer is a desktop viewer—not an online converter, not a presentation editor, and not a developer library.",
    keyFacts: [
      ["App type", "Free offline Windows 10/11 app (not a web tool or library)"],
      ["PPTX support", "Read-only text, headings, bullet levels & grouped shapes"],
      ["Recent upgrades", "v1.3.4 rendering fixes & v1.3.7 background loading"],
      ["Install & privacy", "Portable ~135 MB .exe, no admin rights, zero uploads"],
    ],
    steps: [
      "Download the portable EleViewer .exe for Windows 10 or 11 (about 135 MB; no installer or admin rights required).",
      "Double-click the .exe to open EleViewer directly from your folder or USB drive.",
      "Press Ctrl+O or drag your .pptx file into the window. Larger decks load asynchronously in the background (v1.3.7) so the workspace stays usable.",
      "Scroll through extracted slide titles, headings, nested bullets, and grouped-shape content alongside your PDFs or notes.",
    ],
    notice: {
      label: "Viewer vs. presentation app",
      message: "EleViewer extracts readable slide content for study rather than recreating PowerPoint's full slide canvas. Since v1.3.4 it respects bullet indentation levels, promotes large text (32pt+ as h2, 24pt+ as h3), detects title placeholders, recurses into grouped shapes, preserves fallback image order, and shows placeholders for legacy WMF/EMF images instead of dropping them silently.",
    },
    formatMatrix: [
      ["Slide text & titles", "Structured reading view (v1.3.4+)", "Title placeholders (idx == 0) & headings (24pt/32pt+)", "Does not preserve exact PowerPoint slide positioning or themes"],
      ["Bullets & grouped shapes", "Supported (v1.3.4+)", "Respects paragraph bullet levels; recurses into groups", "Complex diagrams and SmartArt styling are simplified"],
      ["Images & WMF/EMF", "Standard images + placeholders", "Image order preserved in fallback view", "Legacy WMF/EMF images display a placeholder instead of native rendering"],
      ["Animations & media", "Not supported", "N/A", "No transitions, animations, embedded audio/video, or slide editing"],
    ],
    limitations: "EleViewer is a read-only study viewer, not a PowerPoint replacement or presentation editor. It does not support editing slides, animations, transitions, embedded audio or video, or exact slide layouts. Legacy WMF and EMF images display a placeholder rather than native rendering.",
    faqs: [
      {
        question: "What PPTX improvements were added in v1.3.4 and v1.3.7?",
        answer: "In v1.3.4, EleViewer added bullet indentation hierarchy, large-text heading conversion (32pt+ as h2, 24pt+ as h3), official title placeholder detection (idx == 0), recursive grouped-shape extraction, preserved image order in the fallback view, and graceful placeholders for legacy WMF/EMF images. In v1.3.7, PPTX files gained asynchronous background loading so the workspace stays responsive while larger presentations open.",
      },
      {
        question: "Does EleViewer recreate exact PowerPoint layouts or animations?",
        answer: "No. EleViewer focuses on extracting readable slide text and structure for study. It does not play animations or transitions, play embedded media, edit slides, or recreate exact PowerPoint slide layouts.",
      },
      {
        question: "Is EleViewer an online PPTX viewer or a developer library?",
        answer: "No. EleViewer is a free, open-source (GPLv3) offline desktop application for Windows 10 and 11. Files stay local with no uploads, and it is not a web-based converter or coding library.",
      },
      {
        question: "Can I open PPTX files without admin rights on a shared Windows PC?",
        answer: "EleViewer runs from a single portable .exe with no installer or administrator rights required, though antivirus software, group policies, and institutional execution controls still apply.",
      },
    ],
    related: [
      ["Office viewers documentation", "/docs/office-viewers"],
      ["Open XLSX without Excel", "/guides/open-xlsx-without-excel"],
      ["Open DOCX without Word", "/guides/open-docx-without-word"],
      ["Portable document viewer", "/guides/portable-document-viewer"],
      ["All-in-one Office viewer guide", "/guides/open-pdf-docx-xlsx-without-office"],
      ["Microsoft Office Viewer alternative", "/alternatives/microsoft-office-viewer"],
      ["Download EleViewer", "/download"],
    ],
    showInlineDownload: true,
    inlineDownloadLocation: "guide_pptx",
  },
  "pdf-text-to-speech-windows": {
    title: "Free PDF Text-to-Speech Reader for Windows",
    description: "Read PDFs aloud on Windows 10 and 11 with a free offline document reader that uses native Windows speech voices.",
    question: "How can you read a PDF aloud on Windows for free?",
    answer: "EleViewer reads PDF text aloud with the native Windows speech engine. Open a PDF, select a passage if needed, and press F9 to start hands-free reading. If the local engine cannot initialize or restart, EleViewer falls back to Windows Speech.",
    steps: [
      "Open a text-based PDF in EleViewer.", 
      "Select a passage, or leave the document unselected to start from the current reading position.", 
      "Press F9 to show Read Aloud controls.", 
      "Adjust the reading rate and voice, and continue studying while your eyes rest."
    ],
    limitations: "Text-to-speech requires a text-based PDF. Scanned or image-only PDFs without OCR text layers cannot be read aloud. Reading order may vary for multi-column layouts, tables, complex math equations, or non-standard footnotes. Offline voice availability depends on the voices installed in your Windows settings; the fallback uses Windows Speech when the local engine is unavailable.",
    related: [["Read PDFs and listen aloud", "/docs/pdf-and-tts"], ["Offline study workspace", "/use-cases/offline-study"], ["Download EleViewer", "/download"]],
  },
  "portable-document-viewer": {
    title: "Portable Document Viewer for Windows With No Install",
    description: "Use a free portable document viewer on Windows. Download, copy to a USB or folder, and open files without an installer or administrator privileges.",
    question: "What is a portable document viewer?",
    answer: "A portable document viewer runs from a single executable file without running a traditional installer or changing system-wide registry settings. EleViewer opens PDF, DOCX, XLSX, PPTX, and more from a portable Windows .exe.",
    steps: [
      "Download the latest EleViewer .exe to your computer.", 
      "Copy the file to a USB flash drive or any local course folder.", 
      "Run it directly by double-clicking it. No installer or admin permission is needed.", 
      "Open your files. All your work stays in the app workspace."
    ],
    limitations: "While portable, EleViewer does not guarantee \"zero traces\" on a shared system. Windows naturally creates cache files, prefetch records, and recent document history. Antivirus software, group policies, and institutional execution restrictions still apply and may block unknown executables.",
    related: [["Use EleViewer on school computers", "/use-cases/school-computers"], ["Open DOCX without Word", "/guides/open-docx-without-word"], ["Compare alternatives", "/alternatives/sumatra-pdf"]],
  },
  "open-pdf-docx-xlsx-without-office": {
    title: "Open PDF, DOCX, and XLSX Files Without Microsoft Office",
    description: "An all-in-one, portable document viewer for Windows that opens PDF, Word, Excel, and PowerPoint files without a Microsoft Office subscription.",
    question: "How can I open PDF and Office files without Microsoft Office?",
    answer: "EleViewer acts as a universal study workspace for Windows. It opens PDF, DOCX, XLSX, PPTX, Markdown, and CSV files in one interface without requiring multiple bloated applications or a paid Microsoft subscription.",
    steps: [
      "Download the portable EleViewer app.", 
      "Run the app without administrator rights.", 
      "Use the Vault sidebar to add your local document folders.", 
      "Click any PDF, DOCX, or XLSX file to read it instantly in the split-view workspace."
    ],
    formatMatrix: [
      ["PDF", "Native rendering", "Full text & TTS", "May struggle with heavily layered forms"],
      ["DOCX", "Native text rendering", "Full text", "No editing, comments, macros, or charts"],
      ["XLSX", "Data table rendering", "Full text", "No formula evaluation or charts"],
      ["PPTX", "Text extraction", "Full text", "No animations or slide layouts"],
    ],
    related: [
      ["Open DOCX without Word", "/guides/open-docx-without-word"],
      ["Open XLSX without Excel", "/guides/open-xlsx-without-excel"],
      ["Portable document viewer", "/guides/portable-document-viewer"],
      ["PDF text-to-speech guide", "/guides/pdf-text-to-speech-windows"],
      ["Free Office viewer alternative", "/alternatives/microsoft-office-viewer"],
      ["Adobe Reader alternative", "/alternatives/adobe-reader"],
      ["FreeFileViewer alternative", "/alternatives/freefileviewer"],
    ],
  }
}

type GuideSlug = keyof typeof guides

export function generateStaticParams() {
  return Object.keys(guides).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const guide = guides[slug as GuideSlug]
  if (!guide) return {}
  const url = `https://eleviewer.vercel.app/guides/${slug}`
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      title: guide.title,
      description: guide.description,
      url,
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.description,
      images: ["/opengraph-image"],
    },
  }
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const guide = guides[slug as GuideSlug]
  if (!guide) notFound()

  const articleJsonLd = createArticleJsonLd({
    headline: guide.title,
    description: guide.description,
    url: `https://eleviewer.vercel.app/guides/${slug}`,
  })

  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: guide.title,
    description: guide.description,
    step: guide.steps.map((text) => ({ "@type": "HowToStep", text })),
  }

  const faqJsonLd = guide.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: guide.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }
    : null

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <article className="mx-auto max-w-4xl px-5 py-16 sm:py-24">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }} />
          {faqJsonLd && (
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
          )}
          <BreadcrumbJsonLd items={[{ name: "EleViewer", url: "https://eleviewer.vercel.app/" }, { name: "Guides", url: "https://eleviewer.vercel.app/guides" }, { name: guide.title, url: `https://eleviewer.vercel.app/guides/${slug}` }]} />
          
          <p className="inline-flex items-center rounded-full border border-border bg-panel px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Windows guide
          </p>
          <h1 className="mt-5 max-w-3xl text-balance text-3xl font-bold tracking-tight sm:text-5xl">
            {guide.title}
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-muted-foreground">
            {guide.description}
          </p>
          
          <div className="mt-10 rounded-xl border border-border bg-panel/50 p-6">
            <h2 className="text-xl font-semibold">{guide.question}</h2>
            <p className="mt-3 leading-7 text-muted-foreground">{guide.answer}</p>
            {guide.keyFacts && (
              <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                {guide.keyFacts.map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-border bg-background p-3">
                    <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      {label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {guide.showInlineDownload && (
              <TrackedDownloadLink
                href={DOWNLOAD_URL}
                eventName="download_clicked"
                location={guide.inlineDownloadLocation ?? "guide_xlsx"}
                className="mt-5 inline-flex h-11 items-center justify-center rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Download EleViewer for Windows
              </TrackedDownloadLink>
            )}
          </div>

          {guide.notice && (
            <div className="mt-6 rounded-lg border border-border bg-panel/50 p-4 text-left font-mono text-xs leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">{guide.notice.label}:</span>{" "}
              {guide.notice.message}
            </div>
          )}
          
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">How to do it</h2>
            <ol className="mt-5 grid gap-4 sm:grid-cols-2">
              {guide.steps.map((step, index) => (
                <li key={step} className="rounded-lg border border-border p-5">
                  <span className="font-mono text-xs text-muted-foreground">STEP {index + 1}</span>
                  <p className="mt-2 text-sm leading-6">{step}</p>
                </li>
              ))}
            </ol>
          </section>

          {guide.formatMatrix && (
            <section className="mt-12">
              <h2 className="text-2xl font-semibold mb-5">Supported Format Capabilities</h2>
              <div className="overflow-x-auto rounded-lg border border-border">
                <table className="w-full text-left text-sm text-foreground">
                  <thead className="bg-panel font-medium text-foreground">
                    <tr>
                      <th className="border-b border-border px-4 py-3">Format</th>
                      <th className="border-b border-border border-l px-4 py-3">Open / View</th>
                      <th className="border-b border-border border-l px-4 py-3">Text Extraction</th>
                      <th className="border-b border-border border-l px-4 py-3">Limitations</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-background">
                    {guide.formatMatrix.map(([format, view, extract, limits], idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-3 font-semibold">{format}</td>
                        <td className="border-l border-border px-4 py-3">{view}</td>
                        <td className="border-l border-border px-4 py-3">{extract}</td>
                        <td className="border-l border-border px-4 py-3 text-muted-foreground">{limits}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {guide.limitations && (
            <section className="mt-12 rounded-xl border border-border bg-panel/30 p-6">
              <h2 className="text-lg font-semibold text-foreground">Document Fidelity & Limitations</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {guide.limitations}
              </p>
            </section>
          )}

          {guide.faqs && (
            <section className="mt-12">
              <h2 className="text-2xl font-semibold">Frequently asked questions</h2>
              <dl className="mt-5 space-y-4">
                {guide.faqs.map((faq) => (
                  <div key={faq.question} className="rounded-lg border border-border p-5">
                    <dt className="text-base font-semibold text-foreground">{faq.question}</dt>
                    <dd className="mt-2 text-sm leading-6 text-muted-foreground">{faq.answer}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <EditorialProof />

          <section className="mt-12 rounded-xl border border-border p-6">
            <h2 className="text-xl font-semibold">Why use EleViewer?</h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              EleViewer is a free, open-source study workspace for Windows. It opens common files locally, works offline, uses zero telemetry, and runs as one portable .exe without admin rights.
            </p>
            <a href={DOWNLOAD_URL} className="mt-6 inline-flex h-11 items-center justify-center rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
              Download EleViewer
            </a>
          </section>
          
          <nav aria-label="Related guides" className="mt-12 border-t border-border pt-8">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Keep exploring</h2>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {guide.related.map(([label, href]) => (
                <Link key={href} href={href} className="text-sm underline underline-offset-4 hover:text-accent">
                  {label}
                </Link>
              ))}
            </div>
          </nav>
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}
