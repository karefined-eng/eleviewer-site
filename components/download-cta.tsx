import { ISSUES_URL } from "@/lib/links"
import { DownloadActions } from "./download-actions"

export function DownloadCta() {
  return (
    <section className="border-t border-border bg-panel/40">
      <div className="mx-auto max-w-5xl px-5 py-20 text-center sm:py-28">
        <h2 className="mx-auto max-w-lg text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Download it. Open a course file. Press F9 when you want to listen.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-pretty text-[15px] leading-relaxed text-muted-foreground">
          The Windows 10/11 installer sets up EleViewer for your user and needs no admin rights. Open a course file with Ctrl+O, then use Alt+V to add a course folder.
        </p>
        <DownloadActions location="footer" />
        <p className="mt-4 font-mono text-xs text-muted-foreground">
          Something broken?{" "}
          <a
            href={ISSUES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline-offset-4 hover:underline"
          >
            Open an issue
          </a>
        </p>
      </div>
    </section>
  )
}
