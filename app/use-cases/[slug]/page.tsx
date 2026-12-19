import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { DOWNLOAD_URL, PORTABLE_DOWNLOAD_URL } from "@/lib/links"
import { BreadcrumbJsonLd } from "@/components/breadcrumb-json-ld"
import { EditorialProof } from "@/components/editorial-proof"
import { createArticleJsonLd } from "@/lib/editorial"

import { useCases, UseCaseItem, UseCaseSlug } from "@/lib/use-cases-data"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function generateStaticParams() { 
  return Object.keys(useCases).map((slug) => ({ slug })) 
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { 
  const { slug } = await params; 
  const item = useCases[slug as UseCaseSlug]; 
  if (!item) return {}; 
  return { 
    title: item.title, 
    description: item.description, 
    alternates: { canonical: `/use-cases/${slug}` } 
  } 
}

export default async function UseCasePage({ params }: { params: Promise<{ slug: string }> }) { 
  const { slug } = await params; 
  const item: UseCaseItem | undefined = useCases[slug as UseCaseSlug]; 
  if (!item) notFound(); 
  
  const jsonLd = createArticleJsonLd({
    headline: item.title,
    description: item.description,
    url: `https://eleviewer.vercel.app/use-cases/${slug}`,
  })
  
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <article className="mx-auto max-w-4xl px-5 py-16 sm:py-24">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
          <BreadcrumbJsonLd items={[{ name: "EleViewer", url: "https://eleviewer.vercel.app/" }, { name: "Use cases", url: "https://eleviewer.vercel.app/use-cases" }, { name: item.title, url: `https://eleviewer.vercel.app/use-cases/${slug}` }]} />
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-panel px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Use case
          </p>
          <h1 className="mt-5 max-w-3xl text-balance text-3xl font-bold tracking-tight sm:text-5xl">
            {item.title}
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-muted-foreground">
            {item.description}
          </p>
          <section className="mt-10 rounded-xl border border-border bg-panel/50 p-6">
            <h2 className="text-xl font-semibold">{item.answerHeading ?? "Who is EleViewer for?"}</h2>
            <p className="mt-3 leading-7 text-muted-foreground">{item.answer}</p>
          </section>
          {item.notice && (
            <div className="mt-6 rounded-lg border border-border bg-panel/50 p-4 text-left font-mono text-xs leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">Note — {item.notice.label}:</span>{" "}
              {item.notice.message}
            </div>
          )}
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">What you can do</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {item.points.map((point) => (
                <li key={point} className="rounded-lg border border-border p-5 text-sm leading-6">
                  <span className="mr-2 text-accent">+</span>{point}
                </li>
              ))}
            </ul>
          </section>
          {item.table && (
            <section className="mt-12">
              <h2 className="text-2xl font-semibold">{item.table.title}</h2>
              <div className="mt-5 overflow-x-auto rounded-lg border border-border">
                <table className="w-full border-collapse text-left text-sm">
                  <caption className="sr-only">{item.table.title}</caption>
                  <thead>
                    <tr className="border-b border-border bg-panel">
                      {item.table.headers.map((header) => (
                        <th
                          key={header}
                          scope="col"
                          className="px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-foreground"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60 bg-background">
                    {item.table.rows.map((row, rowIndex) => (
                      <tr key={rowIndex} className="transition-colors hover:bg-panel/40">
                        {row.map((cell, cellIndex) => (
                          <td
                            key={cellIndex}
                            className={`px-4 py-3 align-top ${
                              cellIndex === 0
                                ? "font-mono text-xs font-medium text-foreground"
                                : "text-muted-foreground"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
          <EditorialProof />
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={DOWNLOAD_URL} className="flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
              Download EleViewer for Windows
            </a>
            <a href={PORTABLE_DOWNLOAD_URL} className="flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-transparent px-6 text-sm font-medium text-foreground transition-colors hover:bg-panel">
              Download portable ZIP
            </a>
          </div>

          <hr className="my-16 border-border" />

          <section>
            <h2 className="text-2xl font-semibold mb-6">Explore more use cases</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {Object.entries(useCases)
                .filter(([key]) => key !== slug)
                .slice(0, 4)
                .map(([key, relatedItem]) => (
                  <Link
                    key={key}
                    href={`/use-cases/${key}`}
                    className="group flex flex-col justify-between rounded-xl border border-border bg-panel p-5 transition-all hover:bg-panel/80 hover:border-accent/50"
                  >
                    <div>
                      <h3 className="font-medium text-foreground">{relatedItem.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                        {relatedItem.description}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
                      Read use case
                      <ArrowRight className="h-3 w-3" />
                    </div>
                  </Link>
                ))}
            </div>
          </section>

          <nav aria-label="Related guides and comparisons" className="mt-12 border-t border-border pt-8">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Guides &amp; comparisons
            </h2>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm">
              <Link href="/guides/open-xlsx-without-excel" className="underline underline-offset-4 hover:text-accent">
                Open XLSX without Excel
              </Link>
              <Link href="/guides/pdf-text-to-speech-windows" className="underline underline-offset-4 hover:text-accent">
                PDF text-to-speech guide
              </Link>
              <Link href="/guides/portable-document-viewer" className="underline underline-offset-4 hover:text-accent">
                Portable document viewer
              </Link>
              <Link href="/alternatives/microsoft-office-viewer" className="underline underline-offset-4 hover:text-accent">
                Microsoft Office Viewer alternative
              </Link>
              <Link href="/alternatives/adobe-reader" className="underline underline-offset-4 hover:text-accent">
                Adobe Reader alternative
              </Link>
              <Link href="/alternatives/sumatra-pdf" className="underline underline-offset-4 hover:text-accent">
                Sumatra PDF alternative
              </Link>
              <Link href="/alternatives/freefileviewer" className="underline underline-offset-4 hover:text-accent">
                FreeFileViewer alternative
              </Link>
            </div>
          </nav>
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}
