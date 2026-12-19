"use client"

import { useEffect, useState } from "react"
import { track } from "@vercel/analytics/react"
import { Download } from "lucide-react"
import { DOWNLOAD_URL } from "@/lib/links"

export function DownloadActions({
  location,
  className = "mt-8",
}: {
  location: "hero" | "footer"
  className?: string
}) {
  const [showDemoFirst, setShowDemoFirst] = useState(false)

  useEffect(() => {
    const mobileViewport = window.matchMedia("(max-width: 639px)")
    const updateOrder = () => {
      const navigatorWithPlatform = window.navigator as Navigator & {
        userAgentData?: { platform?: string }
      }
      const platform =
        navigatorWithPlatform.userAgentData?.platform || window.navigator.userAgent
      setShowDemoFirst(
        mobileViewport.matches || !/Windows/i.test(platform),
      )
    }

    updateOrder()
    mobileViewport.addEventListener("change", updateOrder)
    return () => mobileViewport.removeEventListener("change", updateOrder)
  }, [])

  const downloadClassName = showDemoFirst
    ? "flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-transparent px-6 text-sm font-medium text-foreground transition-colors hover:bg-panel focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[3px]"
    : "flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[3px]"
  const demoClassName = showDemoFirst
    ? "flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[3px]"
    : "flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-transparent px-6 text-sm font-medium text-foreground transition-colors hover:bg-panel focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[3px]"

  const demoLink = (
    <a
      href="/demo"
      onClick={() => track("demo_clicked", { location })}
      className={demoClassName}
    >
      Try live demo
    </a>
  )

  const downloadLink = (
    <a
      href={DOWNLOAD_URL}
      onClick={() => track("download_clicked", { location })}
      className={downloadClassName}
    >
      <Download className="h-4 w-4" aria-hidden="true" />
      Download for Windows (Free)
    </a>
  )

  return (
    <>
      <div className={`flex flex-col items-center justify-center gap-3 sm:flex-row ${className}`}>
        {showDemoFirst ? (
          <>
            {demoLink}
            {downloadLink}
          </>
        ) : (
          <>
            {downloadLink}
            {demoLink}
          </>
        )}
      </div>
      <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
        Windows may show an &quot;Unknown Publisher&quot; warning because the app
        is unsigned. Choose <strong>More info</strong>, then{" "}
        <strong>Run anyway</strong>.
      </p>
    </>
  )
}
