import Link from "next/link"
import { Logo } from "./logo"
import { GITHUB_URL, RELEASES_URL, LICENSE_URL, ISSUES_URL, LATEST_RELEASE_VERSION } from "@/lib/links"
import { CopySha256Button } from "./download-handoff"

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-8 px-5 py-10">
        <div className="flex flex-col gap-2">
          <Logo />
          <p className="text-xs text-muted-foreground">
            Built by{" "}
            <a
              href="https://github.com/karefined-eng"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              karefined-eng
            </a>
            . Free forever.
          </p>
          <p className="flex flex-wrap items-center gap-x-2 font-mono text-xs text-muted-foreground">
            <span>v{LATEST_RELEASE_VERSION}</span>
            <span aria-hidden="true">·</span>
            <CopySha256Button showPreview />
            <span aria-hidden="true">·</span>
            <a
              href={RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
            >
              Verify on GitHub
            </a>
          </p>
        </div>
        <nav
          aria-label="Footer navigation"
          className="grid w-full gap-6 text-[13px] text-muted-foreground sm:grid-cols-2 md:grid-cols-4"
        >
          <div className="flex flex-col items-start gap-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">Product</h2>
            <Link href="/download" className="transition-colors hover:text-foreground">Download</Link>
            <Link href="/demo" className="transition-colors hover:text-foreground">Live Demo</Link>
            <Link href="/docs" className="transition-colors hover:text-foreground">Documentation</Link>
            <a href={RELEASES_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-foreground">Releases</a>
            <Link href="/review" className="transition-colors hover:text-foreground">Feedback Hub</Link>
          </div>
          <div className="flex flex-col items-start gap-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">Resources</h2>
            <Link href="/guides" className="transition-colors hover:text-foreground">Guides</Link>
            <Link href="/use-cases" className="transition-colors hover:text-foreground">Use Cases</Link>
            <Link href="/alternatives" className="transition-colors hover:text-foreground">Alternatives</Link>
            <Link href="/guides/pdf-text-to-speech-windows" className="transition-colors hover:text-foreground">PDF Read Aloud</Link>
            <Link href="/guides/portable-document-viewer" className="transition-colors hover:text-foreground">Portable Viewer</Link>
          </div>
          <div className="flex flex-col items-start gap-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">Project</h2>
            <Link href="/about" className="transition-colors hover:text-foreground">About</Link>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-foreground">GitHub</a>
            <Link href="/community" className="transition-colors hover:text-foreground">Community</Link>
            <a href={ISSUES_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-foreground">Report a bug</a>
            <Link href="/contact" className="transition-colors hover:text-foreground">Contact</Link>
          </div>
          <div className="flex flex-col items-start gap-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">Legal &amp; Meta</h2>
            <a href={LICENSE_URL} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-foreground">GPLv3 License</a>
            <Link href="/privacy" className="transition-colors hover:text-foreground">Privacy</Link>
            <Link href="/terms" className="transition-colors hover:text-foreground">Terms</Link>
            <a href="/llms.txt" target="_blank" rel="noopener noreferrer" className="font-mono text-xs transition-colors hover:text-foreground">llms.txt</a>
          </div>
        </nav>
      </div>
    </footer>
  )
}
