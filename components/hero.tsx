"use client"

import { useEffect, useState } from "react"
import { track } from "@vercel/analytics/react"
import { AppMockup } from "./app-mockup"
import { CopySha256Button } from "./download-handoff"
import { DownloadActions } from "./download-actions"
import {
  GITHUB_URL,
  LATEST_RELEASE_SIZE,
  LATEST_RELEASE_VERSION,
} from "@/lib/links"

export function Hero() {
  const [isWindows, setIsWindows] = useState(true)
  const [platformKnown, setPlatformKnown] = useState(false)

  useEffect(() => {
    const navigatorWithPlatform = navigator as Navigator & {
      userAgentData?: { platform?: string }
    }
    const platform =
      navigatorWithPlatform.userAgentData?.platform || navigator.userAgent
    setIsWindows(/windows/i.test(platform))
    setPlatformKnown(true)
  }, [])

  return (
    <section className="mx-auto max-w-5xl overflow-x-hidden px-5 pb-10 pt-6 sm:pt-7">
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-panel px-3 py-1 font-mono text-xs font-medium text-muted-foreground uppercase tracking-wider">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Free &amp; open source · Windows 10/11
        </p>
        <h1 className="mx-auto max-w-4xl text-balance text-3xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
          <span className="block">Open your course files.</span>
          <span className="block">Listen to your readings.</span>
          <span className="block">Keep studying locally.</span>
        </h1>
        <p className="mx-auto mt-3 max-w-3xl text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base">
          Open PDFs, Word, slides, spreadsheets, and Markdown offline—no Microsoft Office required. Listen aloud and resume your session anytime.
        </p>
        <div
          id="hero-cta"
          className="mt-5 w-full sm:w-auto"
        >
          <DownloadActions location="hero" className="mt-0 w-full sm:w-auto" />
        </div>

        <div className="mx-auto mt-1 flex max-w-full flex-wrap items-center justify-center gap-x-1.5 gap-y-0 text-xs leading-5 text-muted-foreground">
          <span className="whitespace-nowrap">No account</span>
          <span aria-hidden="true">·</span>
          <span className="whitespace-nowrap">No admin rights</span>
          <span aria-hidden="true">·</span>
          <span className="whitespace-nowrap font-mono">
            v{LATEST_RELEASE_VERSION} ({LATEST_RELEASE_SIZE})
          </span>
          <span aria-hidden="true">·</span>
          <a
            href={`${GITHUB_URL}/blob/main/LICENSE`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("github_clicked", { location: "hero" })}
            className="inline-flex min-h-11 items-center rounded px-1 text-foreground underline underline-offset-4 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[3px]"
          >
            GPLv3 Source
          </a>
          <span aria-hidden="true">·</span>
          <CopySha256Button />
        </div>

        {platformKnown && !isWindows && (
          <p className="mt-1 text-sm text-muted-foreground">
            Desktop app for Windows 10/11 — explore the interactive demo on this device.
          </p>
        )}
      </div>

      <div className="mx-auto mt-5 max-w-4xl sm:mt-6">
        <AppMockup />
      </div>

    </section>
  )
}
