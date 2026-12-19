# SEO opportunities

> Content and search-intent backlog for EleViewer. Initially reviewed September 11, 2026; **status updated December 19, 2026** against live routes in [`app/sitemap.ts`](../app/sitemap.ts) and Google Search Console data (`2026-08-29` to `2026-11-28` in [`docs/https___eleviewer.vercel.app_-Performance-on-Search-2026-11-30/`](./https___eleviewer.vercel.app_-Performance-on-Search-2026-11-30/)). See [`docs/roadmap.md`](./roadmap.md) for the full prioritized plan.

This document records search-query opportunities for the EleViewer website. Priorities are now grounded in **3 months of verified GSC data** (70 clicks, 2,927 impressions, 2.39% CTR) alongside intent strength, product fit, and competitor positioning.

## Live Route & GSC Status Summary (Dec 19, 2026)

- **Live & earning clicks:** `/` (29 clicks / 270 imps), `/guides/open-xlsx-without-excel` (25 / 1,639), `/guides/open-pdf-docx-xlsx-without-office` (5 / 107), `/docs/overview` (4 / 61), `/guides/open-docx-without-word` (2 / 53), `/use-cases/universal-document-viewer` (1 / 183), `/docs/office-viewers` (1 / 178), `/use-cases/students` (1 / 96).
- **Live & earning impressions, 0 clicks (CTR / snippet priority):** `/guides/open-pptx-without-powerpoint` (257 imps, pos 15.81), `/use-cases/school-computers` (69 imps, pos 6.16), `/use-cases/offline-study` (44 imps, pos 7.61), `/privacy/local-document-viewer` (29 imps, pos 7.31), `/docs/pdf-and-tts` (18 imps, pos 9.78).
- **Live & in sitemap, 0 impressions in GSC window (indexing / internal-linking priority):** `/alternatives/sumatra-pdf`, `/alternatives/microsoft-office-viewer`, `/alternatives/adobe-reader`, `/alternatives/freefileviewer`, `/guides/pdf-text-to-speech-windows`, `/guides/portable-document-viewer`.

## Priority opportunities

### 1. Open Office files without Microsoft Office

**Example queries**

- `open PPTX without PowerPoint`
- `free Office viewer for Windows`
- `open PDF DOCX XLSX without Office`

**Status:** All three routes are **live**:
- `/guides/open-xlsx-without-excel` — #1 traffic engine (**1,639 imps, 25 clicks, 1.53% CTR, pos 22.12**). Prioritize CTR/title/intro refresh targeting `how to open xlsx file without excel` (80 imps, pos 10.61), `how to open excel file without excel` (35 imps, pos 10.17), and `how to open excel without excel` (19 imps, pos 8.74). Also evaluate documenting or supporting legacy **`.xls`** files (61 query imps).
- `/guides/open-pptx-without-powerpoint` — Live (**257 imps, 0 clicks, pos 15.81**). Needs CTR/snippet optimization, not creation.
- `/guides/open-docx-without-word` — Live (**53 imps, 2 clicks, 3.77% CTR, pos 8.77**).

**Recommended work**

- Optimize titles, meta descriptions, and opening answer blocks on `/guides/open-xlsx-without-excel` and `/guides/open-pptx-without-powerpoint`.
- Keep exact tasks in each H1 and include a clear format matrix, download workflow, viewer-versus-editor explanation, and desktop-app positioning (to filter out `office viewer library` developer intent: 149 imps, 0 clicks).

**Caution:** “Opens” does not mean full Office fidelity. Document limitations for comments, tracked changes, macros, formulas, charts, embedded objects, and complex layouts.

### 2. Portable and no-install document viewing

**Example queries**

- `portable document viewer Windows`
- `run document viewer from USB`
- `portable Office viewer`
- `no install PDF viewer`

**Status:** `/guides/portable-document-viewer` is **live and in `app/sitemap.ts`**, but recorded **0 impressions** in the Aug 29 – Nov 28 GSC window. Prioritize indexing check and internal links from `/`, `/guides`, and `/use-cases/school-computers`.

**Recommended work**

- Expand `/guides/portable-document-viewer`.
- Show a tested download → copy → open workflow.
- Explain storage location, updates, and troubleshooting.

**Caution:** Do not claim that portable execution leaves no traces, works everywhere, or bypasses school or workplace policies. Windows caches, antivirus tools, permissions, and execution controls still apply.

### 3. PDF read aloud and text-to-speech

**Example queries**

- `PDF read aloud Windows`
- `read PDF aloud free`
- `PDF text to speech offline`
- `listen to PDF while studying`

**Status:** `/guides/pdf-text-to-speech-windows` is **live and in `app/sitemap.ts`**, but recorded **0 impressions** in the Aug 29 – Nov 28 GSC window. `/docs/pdf-and-tts` earned **18 impressions, 0 clicks (pos 9.78)**.

**Recommended work**

- Strengthen `/guides/pdf-text-to-speech-windows`.
- Consider `/guides/read-pdf-aloud-offline` only if it offers materially distinct content.
- Cover selectable-text workflow, F9, voice and rate controls, bookmarks, and study use cases.

**Caution:** Distinguish text PDFs from scanned or image-only PDFs. Qualify offline voice availability and reading order for columns, tables, footnotes, equations, and headers.

### 4. Offline study and no-internet reading

**Example queries**

- `offline study app Windows`
- `study PDFs without internet`
- `offline document reader Windows`

**Status:** `/use-cases/offline-study` is **live** (**44 imps, 0 clicks, pos 7.61**).

**Recommended work**

- Expand `/use-cases/offline-study`.
- Describe a complete local study workflow: course folder, search, bookmarks, Read Aloud, and session restore.
- Link to this use case prominently from the homepage and docs overview.

**Caution:** Separate “works after download without internet” from first-run downloads, updates, crash reporting, web-panel behavior, and Windows speech voice availability.

### 5. School, university, shared, and locked-down computers

**Example queries**

- `document viewer for school computer`
- `open DOCX without admin rights`
- `viewer for locked down PC`

**Status:** `/use-cases/school-computers` is **live** (**69 imps, 0 clicks, pos 6.16**).

**Recommended work**

- Expand `/use-cases/school-computers`.
- Consider `/guides/document-viewer-without-admin-rights` only after testing on a standard Windows account.
- Address shared-computer privacy, folder-based workflows, and what users can do when installation is blocked.

**Caution:** Never imply that EleViewer can bypass administrator controls, antivirus, execution-control software, or school policies.

### 6. Private and local document viewing

**Example queries**

- `private PDF reader no upload`
- `local document viewer no account`
- `PDF reader without cloud upload`

**Status:** `/privacy/local-document-viewer` is **live** (**29 imps, 0 clicks, pos 7.31**).

**Recommended work**

- Tighten the page summary and snippet copy to convert privacy-focused queries and AI citations.
- Keep desktop-versus-website data flows, optional feedback behavior, network access, update checks, and source-code links clearly separated.
- Maintain cross-links with `/privacy`.

**Caution:** Scope privacy claims carefully. Say that the **desktop app does not collect usage telemetry** if that is the verified claim; do not imply that the marketing website has no analytics or server logs.

### 7. Lightweight Adobe Reader alternative

**Example queries**

- `lightweight PDF reader Windows`
- `fast PDF reader`
- `Adobe Reader alternative portable`

**Status:** `/alternatives/adobe-reader` is **live and in `app/sitemap.ts`**, but recorded **0 impressions** in the Aug 29 – Nov 28 GSC window. Prioritize indexing verification and internal linking from `/alternatives` and PDF guides.

**Recommended work**

- Strengthen `/alternatives/adobe-reader` with verified, current feature comparisons rather than creating a duplicate page.
- Compare use cases: EleViewer for mixed Office/PDF and study workflows; PDF-only readers for minimal PDF or ebook reading.

**Caution:** Avoid “fastest,” “smallest,” or “lightest” claims without reproducible measurements, versions, test files, and hardware details.

### 8. All-in-one Office and PDF viewer

**Example queries**

- `universal document viewer Windows`
- `open PDF DOCX XLSX without Office`
- `Office and PDF viewer`

**Status:** `/guides/open-pdf-docx-xlsx-without-office` is **live** and already converting well (**107 imps, 5 clicks, 4.67% CTR, pos 11.2**). `/use-cases/universal-document-viewer` is **live** (**183 imps, 1 click, 0.55% CTR, pos 8.14**), and `/docs/office-viewers` is **live** (**178 imps, 1 click, 0.56% CTR, pos 13.15**).

**Recommended work**

- Use `/guides/open-pdf-docx-xlsx-without-office` as the hub linking out to individual format guides, the support matrix, and zero-impression `/alternatives/*` pages.
- Clarify on `/docs/office-viewers` and `/use-cases/universal-document-viewer` that EleViewer is a **free Windows desktop app (not a developer/code library)** to address noise from `office viewer library` (149 imps, 0 clicks).

**Caution:** Define support levels. Do not present every supported extension as having identical rendering or editing capabilities.

### 9. Reading Word documents aloud

**Example queries**

- `read Word document aloud`
- `text to speech DOCX Windows`
- `listen to lecture notes`

**Recommended work**

- Pursue this only after verifying that DOCX, TXT, or Markdown text-to-speech is supported reliably.
- Otherwise keep current messaging focused on verified PDF Read Aloud behavior.

**Caution:** Do not extend the PDF text-to-speech claim to Word, PowerPoint, tables, or Markdown without implementation and UX verification.

### 10. Alternatives and comparison searches

**Example queries**

- `Sumatra PDF alternative`
- `Microsoft Office Viewer alternative`
- `FreeFileViewer alternative`
- `PDF reader vs Office viewer`

**Status:** All four comparison routes (`/alternatives/sumatra-pdf`, `/alternatives/microsoft-office-viewer`, `/alternatives/adobe-reader`, `/alternatives/freefileviewer`) are **live and in `app/sitemap.ts`**, but all four recorded **0 impressions** in the Aug 29 – Nov 28 GSC window.

**Recommended work**

- Verify Search Console indexing for all four `/alternatives/*` pages and add contextual internal links from high-impression guides (`/guides/open-xlsx-without-excel`, `/guides/open-pptx-without-powerpoint`, `/guides/open-pdf-docx-xlsx-without-office`).
- Keep competitor facts current and sourced; avoid claiming a competitor lacks a feature unless current documentation has been checked.
- Structure comparisons around mixed formats, portability, text-to-speech, privacy, offline use, and file fidelity.

**Caution:** Keep competitor facts current and sourced. Avoid claiming that a competitor lacks a feature unless its current documentation has been checked.

## Recommended sequence (updated Dec 19, 2026)

1. **Fix CTR leaks on already-ranking pages:** Optimize titles, meta descriptions, and opening answer blocks for `/guides/open-xlsx-without-excel`, `/guides/open-pptx-without-powerpoint`, `/use-cases/universal-document-viewer`, and `/docs/office-viewers`.
2. **Capture zero-click page-1 pages:** Add concise answer blocks / comparison tables on `/use-cases/school-computers`, `/use-cases/offline-study`, and `/privacy/local-document-viewer`.
3. **Unblock zero-impression live pages:** Check GSC indexing and add internal links to `/alternatives/*`, `/guides/pdf-text-to-speech-windows`, and `/guides/portable-document-viewer`.
4. **Clarify legacy `.xls` and developer-library noise:** Address `.xls` (61 query imps) explicitly and distinguish EleViewer as an end-user Windows app (not an `office viewer library`).
5. **Grow off-page authority & monitor non-English demand:** Complete the 12-platform directory/package-manager rollout in [`submissions/README.md`](../submissions/README.md) to lift US/UK/CA rankings, and watch whether German/Dutch/French/Spanish queries (26 imps) warrant a localized guide pilot.

## Current coverage (verified Dec 19, 2026)

- **Guides (6 live):** `/guides/open-docx-without-word`, `/guides/open-xlsx-without-excel`, `/guides/open-pptx-without-powerpoint`, `/guides/pdf-text-to-speech-windows`, `/guides/portable-document-viewer`, `/guides/open-pdf-docx-xlsx-without-office`.
- **Use cases (5 live):** `/use-cases/students`, `/use-cases/offline-study`, `/use-cases/school-computers`, `/use-cases/distraction-free-study`, `/use-cases/universal-document-viewer`.
- **Alternatives (4 live):** `/alternatives/sumatra-pdf`, `/alternatives/microsoft-office-viewer`, `/alternatives/adobe-reader`, `/alternatives/freefileviewer`.
- **Privacy (2 live):** `/privacy`, `/privacy/local-document-viewer`.
- **Docs & FAQs:** Full docs suite under `/docs/*` including `/docs/overview`, `/docs/office-viewers`, `/docs/pdf-and-tts`, and `/docs/faq-and-support`.

## Copy and trust checks

- Replace unsupported superlatives such as “absolute fastest,” “king,” or “renders massive PDFs instantly” with tested, measurable claims or qualified comparisons.
- Keep privacy language scoped to the desktop app because the website uses Vercel Analytics and Speed Insights.
- Preserve clear distinctions between viewing and editing, local processing and website behavior, and offline operation and first-run/update requirements.
- Prefer direct search language in headings and metadata over internal product jargon.

