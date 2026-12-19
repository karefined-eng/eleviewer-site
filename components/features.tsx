import Link from "next/link"
import {
  Volume2,
  FolderTree,
  Zap,
  Bookmark,
  Globe,
  ArrowRight,
  PenTool,
} from "lucide-react"

const features = [
  {
    icon: Globe,
    title: "Split-Screen Web Browser",
    body: "Open lecture links, Wikipedia, or a school portal beside your PDF without losing your place.",
    docLinks: [
      {
        href: "/docs/html-and-web#obsidian-web-panel",
        label: "Learn about Split-Screen Web Browser",
      },
    ],
  },
  {
    icon: Volume2,
    title: "Read Aloud",
    body: "Read PDFs and selected passages aloud with built-in Windows voices, even when you are offline.",
    docLinks: [
      { href: "/docs/pdf-and-tts#universal-tts", label: "Learn about Read Aloud" },
      { href: "/guides/pdf-text-to-speech-windows", label: "PDF text-to-speech guide" },
    ],
  },
  {
    icon: FolderTree,
    title: "Keep a course folder close",
    body: "Point EleViewer at a course folder and keep its supported files one click away in the sidebar. Toggle it with Alt+V whenever you need it.",
    docLinks: [
      {
        href: "/docs/vault-explorer#vault-configuration",
        label: "Learn about course folders",
      },
    ],
  },
  {
    icon: Zap,
    title: "Find the next file fast",
    body: "Press Ctrl+Q to search recent and pinned files without digging through folders. Type a few letters, press Enter, and keep working.",
    docLinks: [
      {
        href: "/docs/vault-explorer#fts5-indexing",
        label: "Learn about file search",
      },
    ],
  },
  {
    icon: Bookmark,
    title: "Bookmarks & session restore",
    body: "Bookmark a page or file with Ctrl+D, then return later to your saved place and restored tabs.",
    docLinks: [
      { href: "/docs/pdf-and-tts#persistent-bookmarks", label: "Learn about bookmarks" },
      { href: "/docs/vault-explorer#session-restore", label: "Learn about session restore" },
    ],
  },
  {
    icon: PenTool,
    title: "Global Quick Note",
    body: "Press Alt+E to instantly open a quick scratchpad from anywhere in Windows to jot down an idea without losing your focus.",
    docLinks: [
      {
        href: "/docs/master-index#system-shortcuts",
        label: "Learn about Global Quick Note",
      },
    ],
  },
]

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-5xl scroll-mt-20 px-5 pb-16 sm:pb-24">
      <div className="mb-12 max-w-xl">
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">
          Your first study session
        </p>
        <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground">
          Everything you need to start studying in one window
        </h2>
        <p className="mt-4 text-pretty text-[15px] leading-relaxed text-muted-foreground">
          Start with one course file, then use the tools below when you need them.
        </p>
      </div>
      <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="relative z-10 flex flex-col justify-between gap-4 overflow-hidden bg-panel p-6 transition-colors hover:bg-panel/80"
          >
            <div className="flex flex-col gap-3">
              <f.icon className="h-5 w-5 text-accent" aria-hidden="true" />
              <h3 className="text-[15px] font-semibold text-foreground">
                {f.title}
              </h3>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                {f.body}
              </p>
            </div>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
              {f.docLinks.map((docLink) => (
                <Link
                  key={docLink.href}
                  href={docLink.href}
                  className="flex items-center gap-1 font-mono text-[11px] text-muted-foreground transition-colors hover:text-accent"
                >
                  {docLink.label} <ArrowRight className="h-3 w-3" />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
