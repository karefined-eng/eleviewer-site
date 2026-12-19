"use client"

import { useState } from "react"
import type { ReactNode } from "react"

const starterShortcuts = [
  { keys: ["Ctrl", "O"], action: "Open a course file" },
  { keys: ["F9"], action: "Show Read Aloud" },
  { keys: ["Alt", "V"], action: "Show the course-folder sidebar" },
]

const shortcutGroups = [
  {
    title: "Files & Tabs",
    shortcuts: [
      { keys: ["Ctrl", "Q"], action: "Find a file quickly" },
      { keys: ["Ctrl", "N"], action: "Create a new note" },
      { keys: ["Ctrl", "S"], action: "Save the current file" },
      { keys: ["Ctrl", "W"], action: "Close the current tab" },
      { keys: ["Ctrl", "Shift", "T"], action: "Reopen a closed tab" },
    ],
  },
  {
    title: "Reading & Search",
    shortcuts: [
      { keys: ["Ctrl", "F"], action: "Find text in the current document" },
      { keys: ["Ctrl", "H"], action: "Find and replace" },
      { keys: ["Ctrl", "D"], action: "Bookmark your place" },
      { keys: ["Ctrl", "Alt", "T"], action: "Toggle distraction-free reading mode" },
    ],
  },
  {
    title: "Workspace & Tools",
    shortcuts: [
      { keys: ["Ctrl", "T"], action: "Open the web panel" },
      { keys: ["Ctrl", "Alt", "B"], action: "Show bookmarks" },
      { keys: ["Alt", "S"], action: "Open settings" },
      { keys: ["Alt", "E"], action: "Open the global quick note scratchpad" },
    ],
  },
]

function ShortcutKeys({ keys }: { keys: string[] }) {
  return (
    <span className="flex shrink-0 items-center gap-1">
      {keys.map((key, index) => (
        <span key={key} className="flex items-center gap-1">
          {index > 0 && (
            <span className="text-[11px] text-muted-foreground" aria-hidden="true">
              +
            </span>
          )}
          <Kbd>{key}</Kbd>
        </span>
      ))}
    </span>
  )
}

function Kbd({ children }: { children?: ReactNode }) {
  return (
    <kbd className="rounded-md border border-border bg-panel-2 px-2 py-1 font-mono text-[11px] font-medium text-foreground shadow-[0_2px_0_0_var(--border)]">
      {children}
    </kbd>
  )
}

export function Shortcuts() {
  const [showAll, setShowAll] = useState(false)

  return (
    <section id="shortcuts" className="border-y border-border bg-panel/40">
      <div className="mx-auto max-w-5xl scroll-mt-20 px-5 py-16 sm:py-24">
        <div className="max-w-2xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">
            Start with these shortcuts
          </p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground">
            Learn three shortcuts first. Keep the rest for later.
          </h2>
          <p className="mt-4 text-pretty text-[15px] leading-relaxed text-muted-foreground">
            Start with Ctrl+O to open a file, F9 to listen, and Alt+V to add a
            course folder. The other shortcuts are here when you want to move faster.
          </p>
        </div>

        <ul className="mt-8 grid gap-3 sm:grid-cols-3">
          {starterShortcuts.map((shortcut) => (
            <li
              key={shortcut.action}
              className="flex min-h-24 flex-col justify-between gap-4 rounded-xl border border-border bg-panel p-4"
            >
              <span className="text-sm text-muted-foreground">{shortcut.action}</span>
              <ShortcutKeys keys={shortcut.keys} />
            </li>
          ))}
        </ul>

        <button
          type="button"
          aria-expanded={showAll}
          aria-controls="all-shortcuts"
          onClick={() => setShowAll((expanded) => !expanded)}
          className="mt-6 inline-flex min-h-11 items-center rounded-lg border border-border bg-transparent px-4 text-sm font-medium text-foreground transition-colors hover:bg-panel focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[3px]"
        >
          {showAll ? "Hide extra shortcuts" : "Show all 16 shortcuts"}
        </button>

        <div
          id="all-shortcuts"
          className={
            showAll ? "mt-5 grid gap-5 md:grid-cols-3" : "hidden"
          }
        >
          {shortcutGroups.map((group) => (
            <section key={group.title} aria-labelledby={`shortcut-${group.title}`}>
              <h3
                id={`shortcut-${group.title}`}
                className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                {group.title}
              </h3>
              <ul className="overflow-hidden rounded-xl border border-border bg-border">
                {group.shortcuts.map((shortcut) => (
                  <li
                    key={shortcut.action}
                    className="flex items-center justify-between gap-3 border-b border-border bg-panel px-3 py-3 last:border-b-0"
                  >
                    <span className="text-xs leading-relaxed text-muted-foreground">
                      {shortcut.action}
                    </span>
                    <ShortcutKeys keys={shortcut.keys} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
