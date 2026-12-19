import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" })
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://eleviewer.vercel.app"),
  title: "EleViewer — Offline Windows Study Workspace",
  description:
    "Free Windows study app for students: open PDF, DOCX, XLSX, PPTX, Markdown, CSV, HTML, and TXT without Microsoft Office. Installs in seconds with no admin password needed.",
  applicationName: "EleViewer",
  authors: [{ name: "karefined-eng", url: "https://github.com/karefined-eng" }],
  creator: "karefined-eng",
  publisher: "Karefined",
  alternates: {
    canonical: "https://eleviewer.vercel.app/",
    types: {
      "text/markdown": [{ url: "/llms.txt", title: "LLM Content" }],
      "application/rss+xml": [{ url: "/feed", title: "EleViewer Updates" }],
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
  },
  keywords: [
    "EleViewer",
    "free document viewer",
    "Windows document viewer",
    "portable PDF reader",
    "open source DOCX viewer",
    "free Word viewer",
    "XLSX viewer",
    "free Excel viewer",
    "CSV viewer",
    "HTML viewer",
    "markdown notes editor",
    "PDF text to speech",
    "PDF read aloud",
    "find and replace",
    "built-in web browser panel",
    "single instance document viewer",
    "student study app",
    "portable file viewer",
    "offline document reader",
    "Windows 10/11 app",
    "open docx without Word",
    "open xlsx without Excel",
    "free PowerPoint viewer",
    "PPTX viewer Windows",
    "free alternative to Microsoft Word Viewer",
    "free alternative to Microsoft Excel Viewer",
    "portable exe no install",
    "read PDF aloud Windows",
    "text to speech PDF Windows app",
    "study workspace Windows",
    "all-in-one file viewer",
    "view documents without Microsoft Office",
    "free DOCX reader no install",
    "lightweight document viewer",
    "USB portable file reader",
    "school computer document viewer no admin",
    "Sumatra PDF alternative multi format",
    "FreeFileViewer alternative",
  ],
  openGraph: {
    title: "EleViewer — Offline Study Workspace for Windows",
    description:
      "Open DOCX, XLSX, PDF, Markdown, CSV, HTML, and TXT in one Windows app with PDF text-to-speech, web browser, file vault, and session restore. Installs in seconds with no admin password needed.",
    url: "https://eleviewer.vercel.app",
    siteName: "EleViewer",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "EleViewer — Free Windows Document Viewer & Study Workspace",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EleViewer — Offline Study Workspace for Windows",
    description:
      "Open DOCX, XLSX, PDF, Markdown, CSV, HTML, and TXT in one Windows app with PDF text-to-speech, web browser, file vault, and session restore. Installs in seconds with no admin password needed.",
    images: ["/opengraph-image"],
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#131313" },
  ],
  colorScheme: "dark light",
}

import { StructuredData } from "@/components/structured-data"
import { ThemeProvider } from "@/components/theme-provider"
import { ScrollToTop } from "@/components/scroll-to-top"
import { TumblingBackground } from "@/components/tumbling-background"
import { DownloadHandoffProvider } from "@/components/download-handoff"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`bg-background ${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans" suppressHydrationWarning>
        <link rel="llms" href="/llms.txt" />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="absolute left-0 top-0 -translate-y-full p-4 bg-background text-foreground z-[100] transition-transform focus:translate-y-0"
          >
            Skip to main content
          </a>
          <TumblingBackground />
          <DownloadHandoffProvider>
            {children}
            <ScrollToTop />
          </DownloadHandoffProvider>
          <StructuredData />
          <Analytics />
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  )
}
