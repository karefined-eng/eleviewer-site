const formats = [
  { ext: ".docx", label: "Word documents" },
  { ext: ".xlsx", label: "Excel spreadsheets" },
  { ext: ".pptx", label: "PowerPoint slides" },
  { ext: ".pdf", label: "PDFs with read-aloud" },
  { ext: ".md", label: "Markdown notes" },
  { ext: ".csv", label: "CSV spreadsheets" },
  { ext: ".html", label: "HTML pages" },
  { ext: ".txt", label: "Plain text" },
]

export function Formats() {
  return (
    <section aria-label="Supported file formats" className="mx-auto max-w-5xl px-5 py-8 sm:py-10">
      <ul className="flex flex-wrap justify-center gap-2">
        {formats.map((f) => (
          <li
            key={f.ext}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-panel px-3 py-2"
          >
            <span className="font-mono text-xs font-semibold text-foreground">
              {f.ext}
            </span>
            <span className="text-xs text-muted-foreground">{f.label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
