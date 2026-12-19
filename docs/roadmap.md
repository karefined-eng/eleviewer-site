# EleViewer Roadmap

> Last updated: December 19, 2026  
> Grounded in: release history ([`lib/releases-data.ts`](../lib/releases-data.ts) through **v1.3.7**), distribution kit ([`submissions/README.md`](../submissions/README.md)), core principles ([`app/about/page.tsx`](../app/about/page.tsx)), and 3 months of Google Search Console data (`2026-08-29` to `2026-11-28`, exported in [`docs/https___eleviewer.vercel.app_-Performance-on-Search-2026-11-30/`](./https___eleviewer.vercel.app_-Performance-on-Search-2026-11-30/)).

> **Note:** EleViewer does not publish fixed ship dates. This roadmap captures the current trajectory and prioritizes next actions by verified search demand and user impact.

---

## Core Commitments (Non-Negotiable)

Per [`app/about/page.tsx`](../app/about/page.tsx):

- **100% local execution** — No account, no cloud uploads, no desktop app telemetry.
- **Portable, zero-admin delivery** — Single ~135 MB Windows executable; no installer or admin rights required.
- **GPLv3 open source** — Public, auditable, modifiable source code.
- **Free forever** — No subscriptions, ads, trials, or paywalled formats.

---

## Baseline Snapshot

### Desktop App Trajectory (`v1.3.0` → `v1.3.7`)

Recent releases show a deliberate shift from adding large new modules toward **speed, stability, document fidelity, and engineering rigor**:

- Asynchronous background loading for DOCX, PPTX, and XLSX documents (`v1.3.7`).
- Persistent local vault filename index for faster course-folder search (`v1.3.7`).
- Resilient Web Panel (QtWebEngine) startup and Windows Speech fallback for offline Read Aloud (`v1.3.7`).
- Stronger PPTX rendering — bullet hierarchy, grouped shapes, heading detection, legacy WMF/EMF placeholders (`v1.3.4`).
- Application-level workspace service boundary, PR/main CI validation, and aligned WinGet/installer metadata (`v1.3.6`–`v1.3.7`).

### Search Performance (`2026-08-29` to `2026-11-28`, 92 days)

Totals from `Chart.csv`: **70 clicks**, **2,927 impressions**, **2.39% CTR**.

| Month | Clicks | Impressions | CTR | Avg Imps/Day |
| :--- | ---: | ---: | ---: | ---: |
| Sep 2026 (30d) | 9 | 431 | 2.09% | 14.4 |
| Oct 2026 (31d) | 23 | 1,181 | 1.95% | 38.1 |
| Nov 2026 (28d) | 36 | 1,299 | 2.77% | 46.4 |

Clicks **quadrupled** from September to November while daily impressions more than **tripled**.

- **Devices (`Devices.csv`):** Desktop drives **90% of clicks** (63/2,278 imps, 2.77% CTR, pos 17.93). Mobile: 6/620 imps (0.97% CTR, pos 13.32). Tablet: 1/29 imps (3.45% CTR, pos 7.62).
- **Geography (`Countries.csv`):** Highest conversion in **Ghana** (9/38 imps, 23.68% CTR, pos 14.97) and **India** (9/263 imps, 3.42% CTR, pos 10.85). Largest untapped impression pools: **United States** (4/768 imps, 0.52% CTR, pos 21.89), **United Kingdom** (2/212 imps, 0.94% CTR, pos 21.47), and **Canada** (3/132 imps, 2.27% CTR, pos 18.69).
- **Query clusters (`Queries.csv`, 185 queries / 921 query imps, overlapping):**
  - XLSX / Excel without Excel: **566 imps**
  - Office viewer / universal viewer: **210 imps** (includes 149 imps for `office viewer library`, developer intent)
  - Legacy `.xls`: **61 imps**
  - Online / web viewer intent: **58 imps**
  - PPTX / PowerPoint without PowerPoint: **53 imps**
  - Non-English (`de`, `nl`, `fr`, `es`/`pt`, `am`): **26 imps**
  - Brand (`eleviewer`, `elviewer`, `eleiver`): **22 imps**
  - AI / long-tail question prompts: **15 imps** (e.g., restricted offline spreadsheet viewer query at pos **1.5**)
  - DOCX / Word: **2 imps**

### High-Leak vs. Winning Pages (`Pages.csv`)

- **Winning (protect & link from):**
  - `/` — 29 clicks / 270 imps (10.74% CTR, pos 4.61)
  - `/guides/open-pdf-docx-xlsx-without-office` — 5 clicks / 107 imps (4.67% CTR, pos 11.2)
  - `/docs/overview` — 4 clicks / 61 imps (6.56% CTR, pos 2.39)
  - `/guides/open-docx-without-word` — 2 clicks / 53 imps (3.77% CTR, pos 8.77)
- **Biggest CTR / ranking leaks (priority fixes):**
  - `/guides/open-xlsx-without-excel` — 25 clicks / **1,639 imps** (1.53% CTR, pos 22.12)
  - `/guides/open-pptx-without-powerpoint` — 0 clicks / **257 imps** (pos 15.81)
  - `/use-cases/universal-document-viewer` — 1 click / **183 imps** (0.55% CTR, pos 8.14)
  - `/docs/office-viewers` — 1 click / **178 imps** (0.56% CTR, pos 13.15)
  - `/use-cases/school-computers` — 0 clicks / 69 imps (pos 6.16)
  - `/use-cases/offline-study` — 0 clicks / 44 imps (pos 7.61)
  - `/privacy/local-document-viewer` — 0 clicks / 29 imps (pos 7.31)
  - `/docs/pdf-and-tts` — 0 clicks / 18 imps (pos 9.78)
- **Live & in sitemap, but 0 impressions in the export window (indexing / internal-linking gap):**
  - `/alternatives/sumatra-pdf`, `/alternatives/microsoft-office-viewer`, `/alternatives/adobe-reader`, `/alternatives/freefileviewer`
  - `/guides/pdf-text-to-speech-windows`, `/guides/portable-document-viewer`

---

## Prioritized Roadmap

### Phase 1 — Website CTR, Snippet & Indexing Wins (Code Complete — Dec 19, 2026)

1. **Refreshed titles, meta descriptions, and opening answer blocks** on the top 4 leaking pages:
   - `[x]` `/guides/open-xlsx-without-excel`: Targeted high-intent page-1-edge queries (`how to open xlsx file without excel`, `how to open excel file without excel`, `how to open excel without excel`), led with *"free offline Windows app"*, added key-facts grid, `.xls` notice, format matrix, and `FAQPage` JSON-LD.
   - `[x]` `/guides/open-pptx-without-powerpoint`: Rewrote snippet copy, added v1.3.4/v1.3.7 capability matrix, key-facts grid, and `FAQPage` JSON-LD.
   - `[x]` `/use-cases/universal-document-viewer`: Tightened title/description/answer block around offline PDF, DOCX, XLSX, and PPTX viewing on Windows.
   - `[x]` `/docs/office-viewers`: Added prominent notice clarifying **end-user desktop app, not a developer/code library** to filter `office viewer library` noise.
2. `[x]` **Added concise summary blocks / comparison tables** to `/use-cases/school-computers`, `/use-cases/offline-study`, and `/privacy/local-document-viewer` (plus `/docs/pdf-and-tts` v1.3.7 Windows Speech fallback wording).
3. `[x]` **Fixed indexing & internal-linking blockers:**
   - Created missing `/guides` index page (`app/guides/page.tsx`, previously a 404 referenced by `app/sitemap.ts` and `BreadcrumbJsonLd`).
   - Added a footer **Resources** column linking `/guides`, `/use-cases`, `/alternatives`, `/guides/pdf-text-to-speech-windows`, and `/guides/portable-document-viewer`.
   - Wired contextual links across `components/features.tsx`, `lib/docs-data.ts`, `app/guides/[slug]/page.tsx`, and `app/use-cases/[slug]/page.tsx` (eliminating the orphan `/guides/pdf-text-to-speech-windows` page).
   - Added page-level `openGraph`/`twitter` metadata across all 4 `/alternatives/*` and 6 `/guides/*` pages, cleaned up `HowTo`+`Article` JSON-LD collision, added `lastModified` to `app/sitemap.ts`, and fixed XML escaping in `app/feed/route.ts`.
   - Verified with `npx tsc --noEmit`, `DESIGN.md` color/hex audit, and `npm run build` (64/64 static pages).

### Phase 2 — Product Priorities Aligned With Demand (Desktop Repo)

1. **Keep XLSX / spreadsheets as the flagship wedge:** Invest in faster load times, cleaner multi-sheet navigation, and accurate formula/table display. Decide whether to add or formally exclude legacy **`.xls`** files (61 query imps in GSC).
2. **Continue PPTX rendering hardening:** Build on `v1.3.4`/`v1.3.7` improvements so visitors landing on `/guides/open-pptx-without-powerpoint` get reliable slide output on first open.
3. **Deepen offline Read Aloud stability:** Keep strengthening PDF TTS initialization and Windows Speech fallback; only expand messaging to DOCX/TXT/Markdown TTS once reliably implemented and tested.
4. **Stay desktop-first:** 90% of search clicks are desktop; keep optimizing for Windows 10/11 portable and locked-down environments rather than diluting effort on mobile workflows.

### Phase 3 — Distribution & Authority (Kit Fixed Dec 19, 2026 — Submissions Pending)

- `[x]` Fixed submission-kit blockers in `lib/links.ts`, `lib/submission-kit.ts`, `lib/platform-adapters.ts`, and `scripts/eleviewer-autofill.user.js`, and regenerated all 12 `submissions/*.json` files + `submissions/README.md`:
  - Fixed invalid XML (`escapeHtml()` no-op) and removed contradictory `<packageType name="Portable" />` in `chocolatey.json`.
  - Fixed `sourceForge.json` tech stack (`Python (Qt6 / PySide / QtWebEngine, compiled with Nuitka)`).
  - Fixed `majorGeeks.json` and autofill domain (`mgeek.com` → `majorgeeks.com`).
  - Fixed `scoop.json` autoupdate URL (`v1.3.7` → `v$version`) and moved portable ZIP hash to `PORTABLE_RELEASE_SHA256` in `lib/links.ts`.
  - Fixed `winget.json` folder casing (`eleviewer` → `EleViewer`).
  - Corrected DOCX/XLSX/PPTX editing overclaims and FreeFileViewer comparison wording.

#### Prioritized Submission Order (US/UK/CA Leverage)

1. **Tier 1 (submit first):** **WinGet** (`microsoft/winget-pkgs`) → **AlternativeTo** → **SourceForge** → **Softpedia**.
2. **Tier 2:** **Chocolatey** → **Scoop Extras** → **MajorGeeks** → **FossHub**.
3. **Tier 3 (after screenshots are live):** **Product Hunt** → **G2** → **Capterra** → **FileHippo**.

---

## Remaining Manual Verification & Follow-Ups

### Pre-Submission Checks
- [ ] **Add missing media assets** referenced by `lib/submission-kit.ts` (currently 404 in `public/`): `screenshot-main.png`, `screenshot-tts.png`, `screenshot-vault.png`, `screenshot-split.png`, and `icon.svg`. Capture real Windows screenshots before Tier 3 submissions (Product Hunt, G2, Capterra).
- [ ] **Confirm live `v1.3.7` release checksums & sizes** on GitHub Releases for both `EleViewer_Setup_v1.3.7.exe` (`B18C5BB1...`) and `EleViewer-Portable.zip` (`7C0A7651...`).
- [ ] **Label SHA-256 on `/download`** (`app/download/page.tsx`) to clarify whether it matches the installer `.exe` or portable ZIP.
- [ ] **Verify or replace Capterra URL ID** (`2718369` in `lib/platform-adapters.ts` / `submissions/capterra.json`).
- [ ] **Reconcile `public/llms.txt` with `app/llms.txt/route.ts`** so static file and route copy match (especially installer vs. portable ZIP, FreeFileViewer wording, and `/guides` / `/alternatives` links).
- [ ] **Verify keyboard shortcuts & historical notes:** Confirm `Ctrl+Q`, `Ctrl+T`, and `F9` against the `v1.3.7` desktop app, and note historical `v1.0` copy in `lib/releases-data.ts` (which mentions `Ctrl+P` and editing DOCX/XLSX).
- [ ] **Consolidate duplicate guide metadata:** `app/guides/[slug]/page.tsx` duplicates `title`/`description` from `lib/guides-data.ts` (used by `app/feed/route.ts`).

### Post-Deploy Google Search Console Verification
- [ ] Verify the latest deployment is live on `https://eleviewer.vercel.app` (including `/guides` returning HTTP 200 and updated `/sitemap.xml` with `lastModified`).
- [ ] Run **URL Inspection → Test Live URL → Request Indexing** for:
  - [ ] `https://eleviewer.vercel.app/guides`
  - [ ] `https://eleviewer.vercel.app/alternatives`
  - [ ] `https://eleviewer.vercel.app/alternatives/sumatra-pdf`
  - [ ] `https://eleviewer.vercel.app/alternatives/microsoft-office-viewer`
  - [ ] `https://eleviewer.vercel.app/alternatives/adobe-reader`
  - [ ] `https://eleviewer.vercel.app/alternatives/freefileviewer`
  - [ ] `https://eleviewer.vercel.app/guides/pdf-text-to-speech-windows`
  - [ ] `https://eleviewer.vercel.app/guides/portable-document-viewer`
- [ ] Confirm for each URL: HTTP `200`, `Indexing allowed: Yes`, self-canonical matches exact URL, valid rich results (`BreadcrumbList`, `Article`, `HowTo`, `FAQPage`), and referring page detected.
- [ ] Re-check indexing status after **7–14 days** and export a fresh GSC report after Tier 1 submissions settle to measure against the Nov 28 baseline.

### Phase 4 — Future Exploration (After Phases 1–3)

1. **Lightweight localization pilot:** Evaluate translated versions of the highest-performing guide (`/guides/open-xlsx-without-excel`) starting with German, Dutch, French, or Spanish if non-English query impressions continue rising beyond the current 26-impression baseline.
2. **Public `/roadmap` page (optional):** Publish a slim, user-facing version of this roadmap once Milestones/Issues on GitHub mirror the items above.
3. **Documented support matrix & benchmarks:** Publish reproducible file-open timings and explicit fidelity limits (macros, charts, tracked changes, scanned PDFs) to support comparisons without unverified superlatives.

---

## Success Metrics to Check Next Export

- Site-wide CTR moving from **2.39%** → **4.0%+**.
- `/guides/open-xlsx-without-excel` CTR moving from **1.53%** → **3.5%+** and avg position from **22.12** → **< 12**.
- `/guides/open-pptx-without-powerpoint` earning its first consistent clicks (from **0 / 257 imps**).
- `/alternatives/*`, `/guides/pdf-text-to-speech-windows`, and `/guides/portable-document-viewer` appearing in `Pages.csv` with non-zero impressions.
- US, UK, and Canada average positions improving from **18.7–21.9** toward **top 10**.
