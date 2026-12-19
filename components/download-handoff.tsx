"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { CheckCircle2, X } from "lucide-react"
import {
  DOWNLOAD_URL,
  LATEST_RELEASE_SHA256,
  LATEST_RELEASE_SIZE,
  LATEST_RELEASE_VERSION,
  RELEASES_URL,
} from "@/lib/links"

export function CopySha256Button({
  copiedLabel = "Copied ✓",
  showPreview = false,
}: {
  copiedLabel?: string
  showPreview?: boolean
}) {
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState("")
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const copyHash = async () => {
    try {
      await navigator.clipboard.writeText(LATEST_RELEASE_SHA256)
      setCopied(true)
      setError("")
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      setError("Could not copy. Check clipboard permissions and try again.")
    }
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
      {showPreview && (
        <code className="font-mono text-xs text-muted-foreground">
          {LATEST_RELEASE_SHA256.slice(0, 12)}…
        </code>
      )}
      <button
        type="button"
        onClick={copyHash}
        aria-label="Copy the full SHA-256 hash"
        className="min-h-11 rounded px-1 text-sm text-foreground underline underline-offset-4 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[3px]"
      >
        {copied ? copiedLabel : "Copy SHA-256"}
      </button>
      <span className="sr-only" aria-live="polite" role="status">
        {copied ? "SHA-256 copied to clipboard." : error}
      </span>
      {error && (
        <span className="text-xs text-muted-foreground" role="alert">
          {error}
        </span>
      )}
    </span>
  )
}

export function DownloadHandoffProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [isOpen, setIsOpen] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const returnFocusRef = useRef<HTMLElement | null>(null)

  const closeDialog = useCallback(() => {
    if (dialogRef.current?.open) dialogRef.current.close()
    setIsOpen(false)
    requestAnimationFrame(() => returnFocusRef.current?.focus())
  }, [])

  useEffect(() => {
    const handleDownloadClick = (event: MouseEvent) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      ) {
        return
      }

      const link = event.target.closest("a")
      if (!link) return

      let downloadPath = new URL(link.href, window.location.href).pathname
      if (downloadPath === "/download" && window.location.pathname === "/") {
        link.href = DOWNLOAD_URL
        downloadPath = DOWNLOAD_URL
      }
      if (downloadPath !== DOWNLOAD_URL) return

      returnFocusRef.current = link
      setIsOpen(true)
    }

    document.addEventListener("click", handleDownloadClick, true)
    return () => document.removeEventListener("click", handleDownloadClick, true)
  }, [])

  useEffect(() => {
    const dialog = dialogRef.current
    if (isOpen && dialog && !dialog.open) {
      dialog.showModal()
      closeButtonRef.current?.focus()
    }
  }, [isOpen])

  return (
    <>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="download-handoff-title"
        aria-describedby="download-handoff-description"
        onCancel={(event) => {
          event.preventDefault()
          closeDialog()
        }}
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeDialog()
        }}
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl border border-border bg-background p-0 text-foreground shadow-2xl backdrop:bg-black/40"
      >
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <h2 id="download-handoff-title" className="text-lg font-semibold tracking-tight">
                  Downloading EleViewer v{LATEST_RELEASE_VERSION}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Windows installer (.exe) · {LATEST_RELEASE_SIZE}
                </p>
              </div>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeDialog}
              aria-label="Close download information"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-panel hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[3px]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div
            id="download-handoff-description"
            className="mt-5 rounded-lg border border-border bg-panel/50 p-4 text-left font-mono text-xs leading-relaxed text-muted-foreground"
          >
            <span className="font-semibold text-foreground">Windows SmartScreen Tip:</span>{" "}
            Because EleViewer is free, open source, and unsigned, Windows may show an
            &quot;Unknown Publisher&quot; prompt. Click <strong>More info</strong>, then{" "}
            <strong>Run anyway</strong> to launch.
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <CopySha256Button copiedLabel="Copied" showPreview />
            <a
              href={`${RELEASES_URL}/tag/v${LATEST_RELEASE_VERSION}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[3px]"
            >
              Verify on GitHub
            </a>
          </div>
        </div>
      </dialog>
    </>
  )
}
