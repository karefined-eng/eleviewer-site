export interface UseCaseTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface UseCaseNotice {
  label: string;
  message: string;
}

export interface UseCaseItem {
  title: string;
  description: string;
  answerHeading?: string;
  answer: string;
  points: string[];
  table?: UseCaseTable;
  notice?: UseCaseNotice;
}

export const useCases = {
  students: { 
    title: "Document Viewer and Study Workspace for Students", 
    description: "A free Windows study workspace for students who need PDFs, Word files, slides, spreadsheets, and notes in one offline app.", 
    answer: "EleViewer helps students keep readings, assignments, slides, and notes together. It opens common formats locally, reads text-based PDFs aloud, remembers your place, and needs no Microsoft Office account.", 
    points: [
      "Open PDF, DOCX, XLSX, PPTX, Markdown, CSV, HTML, and TXT files", 
      "Use Read Aloud (F9) for hands-free PDF reading", 
      "Add a local course folder with the Vault sidebar", 
      "Study offline with no usage telemetry and no account"
    ] 
  },
  "offline-study": { 
    title: "Offline Study App for Windows | PDF, Office & Notes", 
    description: "Study without Wi-Fi on Windows 10 and 11. Open PDF, DOCX, XLSX, and PPTX files locally, search course folders offline, and listen to PDFs with Windows Speech.", 
    answerHeading: "Can EleViewer be used completely offline?",
    answer: "Yes. EleViewer is an offline-first study app for Windows 10 and 11. Once downloaded, it opens supported PDF, Office, and note files locally without Wi-Fi, an account, or cloud uploads. v1.3.7 adds a persistent local filename index for fast repeated course-folder searches, background loading for DOCX, PPTX, and XLSX files, and Windows Speech fallback for offline PDF Read Aloud.", 
    points: [
      "Open PDF, DOCX, XLSX, PPTX, Markdown, CSV, HTML, and TXT files locally", 
      "Search local course folders quickly with the persistent Vault index (Ctrl+Q)", 
      "Restore open tabs and reading positions automatically via Session Restore", 
      "Use installed Windows Speech voices for offline PDF Read Aloud (F9)",
      "Save exact page bookmarks across study sessions (Ctrl+D)"
    ],
    table: {
      title: "What works offline in EleViewer",
      headers: ["Feature", "Works offline?", "Notes"],
      rows: [
        ["PDF, DOCX, XLSX, PPTX viewing", "Yes", "Files load locally; DOCX, PPTX, and XLSX open asynchronously in v1.3.7."],
        ["Course folder search (Vault)", "Yes", "Persistent local filename index speeds up repeated searches."],
        ["PDF Read Aloud (F9)", "Yes", "Requires a text-based PDF and installed Windows Speech voices."],
        ["Markdown, CSV, HTML & TXT notes", "Yes", "Edit and auto-save directly on your local drive."],
        ["Bookmarks & Session Restore", "Yes", "Stored locally inside your Windows user account."],
        ["Web Panel, updates & feedback", "No", "Optional features that use your internet connection only when you trigger them."]
      ]
    },
    notice: {
      label: "Read Aloud scope",
      message: "Read Aloud (F9) is built for text-based PDFs and uses native Windows Speech voices offline (with Windows Speech fallback in v1.3.7 if the local engine cannot initialize). Scanned image-only PDFs without OCR text cannot be read aloud."
    }
  },
  "school-computers": { 
    title: "Portable Document Viewer for School Computers (No Admin)", 
    description: "Open PDF, DOCX, XLSX, and PPTX files on shared or school Windows PCs with no admin rights. Use the portable ZIP or per-user installer—no Office account needed.", 
    answerHeading: "Does EleViewer work on school computers without admin rights?",
    answer: "EleViewer is designed for standard Windows 10 and 11 user accounts where you cannot run elevated installers. You can extract the portable ZIP (EleViewer-Portable.zip) to a personal folder or USB drive—or run the per-user installer—to open course files without administrator privileges or a Microsoft Office subscription. EleViewer does not bypass administrator, antivirus, SmartScreen, or school execution-control policies.", 
    points: [
      "Runs on standard Windows accounts without administrator privileges", 
      "Choose between the portable ZIP (no install) or per-user Windows installer", 
      "Opens PDF, DOCX, XLSX, PPTX, Markdown, CSV, HTML, and TXT without Office", 
      "Does not bypass admin, antivirus, or school execution-control policies",
      "GPLv3 open-source code is available on GitHub for IT review"
    ],
    table: {
      title: "Installer vs. portable ZIP on shared computers",
      headers: ["Option", "Admin rights", "Best for"],
      rows: [
        ["Portable ZIP (EleViewer-Portable.zip)", "Not required", "USB drives, temporary lab sessions, or running from a personal folder without setup."],
        ["Per-user installer (.exe)", "Not required", "Your own student Windows account where you want a normal Start menu shortcut."],
        ["Institutional IT review", "Optional", "Verify the published SHA-256 checksum or audit the GPLv3 source code on GitHub."]
      ]
    },
    notice: {
      label: "Policy & privacy notice",
      message: "Portable mode avoids a traditional installer, but it does not guarantee zero traces on Windows. Windows still creates normal prefetch, cache, and recent-file history, and school antivirus, SmartScreen, or group policies may restrict unknown executables."
    }
  },
  "distraction-free-study": {
    title: "Distraction-Free Offline Study Workspace",
    description: "Keep your focus with a local-first study app. EleViewer blocks the noise of the browser so you can concentrate on your readings and notes.",
    answer: "EleViewer is designed to be a distraction-free study environment for Windows. By moving your readings, slides, and notes out of the web browser and into an offline, local app, you remove the temptation of opening new tabs or checking social media.",
    points: [
      "Offline-first design removes the need for an internet connection",
      "Split-screen view keeps readings and notes in one window",
      "Read Aloud (F9) reads text-based PDFs so you can rest your eyes",
      "No ads, no accounts, and no usage telemetry in the desktop app"
    ]
  },
  "universal-document-viewer": {
    title: "Free Windows Document Viewer: PDF, DOCX, XLSX & PPTX",
    description: "Free portable Windows app to view PDF, DOCX, XLSX, and PPTX offline with no Microsoft Office subscription. End-user desktop viewer—not a code library.",
    answerHeading: "What is EleViewer?",
    answer: "EleViewer is a free, open-source Windows desktop app for viewing PDF, DOCX, XLSX, and PPTX files offline without Microsoft Office. It is built for end users—not as a developer SDK or Office viewer library. Office files open in a fast, local reading view (without editing or formula evaluation), while Markdown, CSV, HTML, and TXT files can be edited in the same workspace.",
    points: [
      "Open PDF, DOCX, XLSX, and PPTX files in one Windows desktop app",
      "No Microsoft Office subscription, account, or cloud upload required",
      "Async background loading for DOCX, PPTX, and XLSX in v1.3.7",
      "Portable ZIP and per-user installer work offline after download"
    ],
    table: {
      title: "Format support at a glance",
      headers: ["Format", "Mode", "Limitations"],
      rows: [
        ["PDF (.pdf)", "View & Read Aloud", "TTS requires a text layer; scanned image-only PDFs are not read aloud."],
        ["Word (.docx)", "View only", "Reads text, headings, basic tables, and common images. No editing, tracked changes, or comments."],
        ["Excel (.xlsx)", "View only", "Inspects cell values and text. No editing, formula calculation, or charts; legacy .xls is not supported."],
        ["PowerPoint (.pptx)", "View only", "Extracts slide text and bullet hierarchy. No editing, animations, or exact slide layouts."],
        ["Notes (.md, .txt, .html)", "View & edit", "Local editing with split preview for Markdown and 60-second auto-save."],
        ["CSV (.csv)", "View & edit", "Dual Table View and Raw Text View with local saving."]
      ]
    },
    notice: {
      label: "Desktop app, not a code library",
      message: "Looking for an embeddable Office viewer library or SDK for your own application? EleViewer is an end-user Windows desktop program (GPLv3), not a NuGet, npm, or Python viewer library."
    }
  }
} as const satisfies Record<string, UseCaseItem>;

export type UseCaseSlug = keyof typeof useCases;
