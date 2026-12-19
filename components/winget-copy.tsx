"use client"

import { useState } from "react"
import { Copy, Check } from "lucide-react"

const WINGET_COMMAND = "winget install --id karefined-eng.EleViewer"

export function WingetCopy() {
  const [copied, setCopied] = useState(false)
  return (
    <div className="rounded-lg border border-border bg-panel p-4 max-w-md w-full text-left">
      <p className="text-xs text-muted-foreground font-mono mb-2">Install with WinGet:</p>
      <div className="flex items-center gap-2">
        <code className="flex-1 block text-[11px] font-mono text-foreground break-all select-all bg-muted p-2 rounded border border-border">
          {WINGET_COMMAND}
        </code>
        <button
          type="button"
          onClick={async () => {
            await navigator.clipboard.writeText(WINGET_COMMAND)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
          }}
          className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:bg-muted"
          aria-label="Copy WinGet command"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  )
}
