import {
  LATEST_RELEASE_SHA256,
  LATEST_RELEASE_SIZE,
  LATEST_RELEASE_VERSION,
} from "./links"

export const submissionKit = {
  product: {
    name: "EleViewer",
    tagline: "Free portable Windows study workspace — open DOCX, XLSX, PPTX, PDF, MD, CSV, HTML, TXT without Office",
    description: {
      short: "EleViewer is a free, open-source Windows app (~135 MB) that opens DOCX, XLSX, PPTX, PDF, Markdown, CSV, HTML, and TXT offline without Microsoft Office. Includes PDF text-to-speech, course-folder sidebar, session restore, and no desktop telemetry.",
      medium: "EleViewer is a free, open-source Windows study workspace with a per-user installer and portable ZIP option — no Microsoft Office, no admin rights, and no account required. Open PDF, DOCX, XLSX, and PPTX files for local reading, plus edit Markdown, CSV, HTML, and TXT. Includes offline PDF text-to-speech using native Windows voices, a vault sidebar for course folders, session restore, split-screen web panel (Ctrl+T), quick switcher (Ctrl+Q), and persistent bookmarks. GPLv3 licensed with zero usage telemetry in the desktop app.",
      long: `EleViewer brings common study and office files into one ${LATEST_RELEASE_SIZE} Windows desktop workspace with built-in offline text-to-speech for PDFs.\n\nFile Support:\n- Read-only viewing for PDF, DOCX, XLSX (not legacy .xls), and PPTX\n- Viewing and editing for Markdown, CSV, HTML, and TXT\n\nReading & Study Tools:\n- PDF text-to-speech — reads text-based PDFs aloud offline with native Windows voices and Windows Speech fallback (F9)\n- Persistent bookmarks — save exact page and scroll positions\n- Split-screen web panel — press Ctrl+T to research beside your documents\n\nOrganization:\n- Vault sidebar — one-click access to local course folders\n- Quick switcher — fuzzy search recent and pinned files (Ctrl+Q)\n- Session restore — reopens tabs where you left off\n\nSpecs:\n- ${LATEST_RELEASE_SIZE} per-user Windows installer (no admin rights needed); portable ZIP also available\n- No account, no usage telemetry in the desktop app — files stay local\n- Windows 10 & 11 (64-bit)\n- GPLv3 open source\n- Installer SHA256: ${LATEST_RELEASE_SHA256}`
    },
    website: "https://eleviewer.vercel.app",
    download: "https://eleviewer.vercel.app/download",
    github: "https://github.com/karefined-eng/eleviewer",
    releases: "https://github.com/karefined-eng/eleviewer/releases",
    pricing: "Free (GPLv3)",
    platforms: ["Windows 10", "Windows 11"],
    size: LATEST_RELEASE_SIZE,
    sha256: LATEST_RELEASE_SHA256,
    version: LATEST_RELEASE_VERSION,
    category: "Document Viewer / Education / Productivity",
    tags: ["portable", "offline", "text-to-speech", "student", "no-telemetry", "open-source", "no-admin", "windows", "pdf-reader", "docx-viewer"],
    license: "GPL-3.0",
    author: {
      name: "karefined-eng",
      url: "https://github.com/karefined-eng"
    }
  },
  screenshots: [
    { url: "https://eleviewer.vercel.app/opengraph-image", caption: "EleViewer — Portable Windows Document Viewer & Study Workspace", primary: true },
    { url: "https://eleviewer.vercel.app/screenshot-main.png", caption: "Main workspace with split-screen document view" },
    { url: "https://eleviewer.vercel.app/screenshot-tts.png", caption: "Read Aloud (F9) with native Windows voices" },
    { url: "https://eleviewer.vercel.app/screenshot-vault.png", caption: "Vault sidebar with course folders" },
    { url: "https://eleviewer.vercel.app/screenshot-split.png", caption: "Split-screen web browser panel (Ctrl+T)" }
  ],
  features: [
    "Per-user Windows installer and portable ZIP — no admin rights required",
    "Read-only viewing for PDF, DOCX, XLSX (not legacy .xls), and PPTX",
    "Editing for Markdown, CSV, HTML, and TXT files",
    "PDF text-to-speech with native Windows voices and offline fallback (F9)",
    "Vault sidebar for organizing local course folders",
    "Session restore — reopens tabs and reading positions",
    "Split-screen web browser panel (Ctrl+T)",
    "Quick switcher — fuzzy search recent files (Ctrl+Q)",
    "Persistent bookmarks across sessions",
    "No usage telemetry in the desktop app, no account needed, GPLv3 open source"
  ],
  targetAudience: ["Students (high school, university)", "Researchers", "Educators", "IT administrators in schools/universities", "Professionals on locked-down workstations"],
  useCases: [
    "Offline study on air-gapped machines",
    "School computers without admin rights",
    "Distraction-free reading (no browser tabs)",
    "Universal document viewer replacing multiple apps",
    "Reading PDFs aloud while multitasking",
    "USB-portable workflow across devices"
  ],
  comparisons: {
    "Sumatra PDF": "Sumatra is a lightweight PDF/ebook reader, while EleViewer adds read-only DOCX/XLSX/PPTX viewing, PDF text-to-speech, a web panel, and Markdown editing.",
    "Microsoft Word Viewer": "Discontinued. EleViewer is actively maintained, supports multiple Office and document formats, and includes PDF Read Aloud, vault folders, and session restore.",
    "FreeFileViewer": "Supports 200+ file formats including audio/video with a basic viewer interface. EleViewer focuses on PDF/Office reading with dark mode, PDF TTS, vault folders, and GPLv3 open source.",
    "Adobe Reader": "Full-featured PDF suite with cloud features and telemetry defaults. EleViewer is a portable-capable, local-first Windows workspace with no desktop usage telemetry."
  },
  pressKit: {
    logo: "https://eleviewer.vercel.app/icon.png",
    logoSvg: "https://eleviewer.vercel.app/icon.svg",
    banner: "https://eleviewer.vercel.app/opengraph-image"
  }
}