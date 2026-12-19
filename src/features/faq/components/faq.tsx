"use client"

import * as Accordion from '@radix-ui/react-accordion'
import { ChevronDown } from "lucide-react"
import { useState } from "react"

const faqs = [
  {
    question: "What should I do first after downloading EleViewer?",
    answer:
      "Open EleViewer, press Ctrl+O, and choose a course file. Open a PDF and press F9 to show Read Aloud, or press Alt+V to set up a local course folder. You can start without an account or an internet connection.",
  },
  {
    question: "What file types can EleViewer open?",
    answer:
      "EleViewer opens DOCX, XLSX, PPTX, PDF, Markdown, CSV, HTML, and TXT files on Windows. You do not need Microsoft Office to view supported Word, Excel, or PowerPoint files.",
  },
  {
    question: "Can I use EleViewer offline, and are my files private?",
    answer:
      "Yes. EleViewer opens local files on your Windows computer without an internet connection, account, or cloud upload.",
  },
  {
    question: "Is EleViewer safe to download? Will it trigger antivirus warnings?",
    answer:
      "EleViewer is open source, so you can review its code on GitHub. Windows may show a SmartScreen warning because the app is not code-signed. Check the source and release details before you choose More info, then Run anyway.",
  },
  {
    question: "Can EleViewer run on a school or university computer without admin rights?",
    answer:
      "The per-user Windows installer does not need administrator rights. School or university security rules may still block installing or running downloaded apps.",
  },
  {
    question: "Can EleViewer read PDFs aloud?",
    answer:
      "Yes. Open a PDF, select a passage if you want to hear only that section, and press F9 to show Read Aloud. EleViewer uses built-in Windows voices, which can work offline.",
  },
  {
    question: "How can I view Word documents without Microsoft Word?",
    answer:
      "Download the per-user Windows installer, then drag a DOCX file onto EleViewer or press Ctrl+O. It is also a free alternative to the discontinued Microsoft Word Viewer. No Office app or admin rights are needed.",
  },
  {
    question: "How do I open an XLSX spreadsheet without Excel?",
    answer:
      "EleViewer opens Excel spreadsheets (.xlsx) for free. It displays the data in a table with column headers and formatting, without requiring Microsoft Office.",
  },
  {
    question: "Is there a free PowerPoint viewer for Windows?",
    answer:
      "Yes. EleViewer opens .pptx presentations on Windows 10 and 11. Slides display in a slide-by-slide view with text and images.",
  },
  {
    question: "Can I browse the web inside EleViewer?",
    answer:
      "Yes. Press Ctrl+T to open the built-in web browser panel beside your documents. Tabs and URLs persist between sessions.",
  },
  {
    question: "Is EleViewer truly free and open source?",
    answer:
      "Yes. EleViewer is free and GPLv3 licensed. The Windows installer works for your user without administrator permissions. A separate portable ZIP is also available.",
  },
  {
    question: "Is a portable download available?",
    answer:
      "Yes. The download page offers a portable ZIP as an alternative. The main Windows download is a per-user installer that does not need administrator permissions.",
  },
  {
    question: "What is the keyboard shortcut to search inside a file in EleViewer?",
    answer:
      "Press Ctrl+F to open Find in any open document. Press Ctrl+H to open Find & Replace.",
  },
  {
    question: "How do I open my course folder in EleViewer?",
    answer:
      "Press Alt+V to show the Vault sidebar, open Settings with Alt+S, and add your course folder. EleViewer keeps supported local files one click away and lets you switch between folders when you change courses.",
  },
  {
    question: "Does EleViewer save my files automatically?",
    answer:
      "Yes. EleViewer has a built-in autosave that runs in the background at a configurable interval. You can adjust the autosave frequency in Settings (Alt+S).",
  },
  {
    question: "Is EleViewer a good alternative to Sumatra PDF?",
    answer:
      "Both are free. EleViewer's main download is a per-user installer; a portable ZIP is also available. Sumatra focuses on PDFs and ebooks, while EleViewer also opens DOCX, XLSX, PPTX, CSV, HTML, and Markdown, with text-to-speech, a file vault, find and replace, and a built-in web browser.",
  },
]

export function FAQ() {
  const [showAllQuestions, setShowAllQuestions] = useState(false)
  const visibleFaqs = showAllQuestions ? faqs : faqs.slice(0, 7)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  }

  return (
    <section id="faq" className="mx-auto max-w-5xl px-5 py-16 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-2xl">
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">
          FAQ
        </p>
        <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground">
          Start using EleViewer with confidence
        </h2>
        <p className="mt-4 text-pretty text-[15px] leading-relaxed text-muted-foreground">
          The short answers to the questions that come up before your first study session.
        </p>
      </div>
      <Accordion.Root id="faq-questions" type="single" collapsible className="mt-10 grid gap-4 sm:grid-cols-2">
        {visibleFaqs.map((faq, i) => (
          <Accordion.Item key={faq.question} value={`item-${i}`} className="rounded-3xl border border-border bg-panel p-2">
            <Accordion.Header className="flex">
              <Accordion.Trigger className="group flex min-h-11 flex-1 items-center justify-between gap-4 rounded-lg p-4 text-left text-sm font-semibold text-foreground transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2">
                {faq.question}
                <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden text-sm leading-relaxed text-muted-foreground data-[state=closed]:hidden">
              <div className="px-4 pb-4 pt-1">{faq.answer}</div>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
      <button
        type="button"
        aria-expanded={showAllQuestions}
        aria-controls="faq-questions"
        onClick={() => setShowAllQuestions((show) => !show)}
        className="mt-6 inline-flex min-h-11 items-center rounded-lg border border-border bg-transparent px-4 text-sm font-medium text-foreground transition-colors hover:bg-panel focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[3px]"
      >
        {showAllQuestions
          ? "Show fewer questions"
          : `Show more questions (${faqs.length - 7})`}
      </button>
    </section>
  )
}
