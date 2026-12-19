import React from "react"
import {
  DOWNLOAD_URL,
  GITHUB_PROFILE_URL,
  GITHUB_URL,
  LATEST_RELEASE_VERSION,
} from "@/lib/links"

export function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://eleviewer.vercel.app/#organization",
    name: "karefined-eng",
    url: "https://eleviewer.vercel.app",
    logo: "https://eleviewer.vercel.app/icon.png",
    description: "Karefined builds free, offline-first Windows software for students and researchers. EleViewer is its flagship product: a ~135MB per-user Windows installer that opens DOCX, XLSX, PPTX, PDF, Markdown, CSV, HTML, and TXT without Microsoft Office or administrator rights, with built-in PDF text-to-speech, vault sidebar, session restore, and zero telemetry.",
    sameAs: [GITHUB_PROFILE_URL, GITHUB_URL],
    founder: {
      "@type": "Person",
      "@id": "https://github.com/karefined-eng#person",
      name: "karefined-eng",
      url: GITHUB_PROFILE_URL,
    },
  }

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "EleViewer",
    "operatingSystem": "Windows 10, Windows 11",
    "applicationCategory": "UtilitiesApplication",
    "applicationSubCategory": "DocumentViewer",
    "softwareVersion": LATEST_RELEASE_VERSION,
    "url": "https://eleviewer.vercel.app",
    "downloadUrl": "https://eleviewer.vercel.app" + DOWNLOAD_URL,
    "image": "https://eleviewer.vercel.app/opengraph-image",
    "sameAs": [GITHUB_URL, GITHUB_PROFILE_URL],
    "author": {
      "@type": "Organization",
      "name": "Karefined",
      "url": "https://github.com/karefined-eng",
      "@id": "https://eleviewer.vercel.app/#organization",
    },
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD",
    },
    "description":
      "EleViewer is a free Windows study workspace. Open DOCX, XLSX, PPTX, PDF, Markdown, CSV, HTML, and TXT without Microsoft Office. The per-user Windows installer needs no administrator rights and includes PDF text-to-speech, a built-in web browser, find and replace, autosave, file vault, and session restore.",
  }

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://eleviewer.vercel.app/#website",
    "url": "https://eleviewer.vercel.app",
    "name": "EleViewer",
    "description": "Free Windows document viewer and study workspace for students and researchers. The per-user installer needs no administrator rights.",
    "publisher": { "@id": "https://eleviewer.vercel.app/#organization" },
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://eleviewer.vercel.app/docs?query={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  )
}
