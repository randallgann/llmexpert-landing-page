"use client"

import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, BookOpen } from "lucide-react"

// LEARN_LANDING_REPOSITION §1.2 D2: the published walkthroughs, hard-coded. The source of truth is docs/learn/ in
// llmexpert-platform (https://github.com/randallgann/llmexpert-platform/tree/main/docs/learn); add one entry here per
// merged walkthrough. GitHub links are plain <a>: this static export has no route for them.
const LEARN_BASE = "https://github.com/randallgann/llmexpert-platform/blob/main/docs/learn/"
const LEARN_INDEX = "https://github.com/randallgann/llmexpert-platform/tree/main/docs/learn"

const walkthroughs = [
  {
    file: "00-tour.md",
    title: "00. The architecture tour",
    line: "The system in one screen, the four request paths, and where to read next. Twenty minutes.",
  },
  {
    file: "01-url-to-answer.md",
    title: "01. A YouTube URL becomes a timestamped answer",
    line: "Ingest, transcription, chunks and vectors, and the citation that opens the video at the second it was said.",
  },
  {
    file: "02-mcp-call-to-metered-query.md",
    title: "02. An MCP tool call becomes a metered query",
    line: "The shim, the gateway, API keys, the prepaid balance, the free allowances and paying in USDC without an account.",
  },
]

export function Learn() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="learn" className="relative py-24 lg:py-32 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-12"
        >
          <p className="text-xs uppercase tracking-wide text-primary mb-3">Walkthroughs</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-display mb-4">
            One pattern a week, from the code that runs this site
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            Each walkthrough is written for a developer who has never seen the system, and every code reference is a link to a line
            at a pinned commit. The reviewer reads it cold before it is published.
          </p>
        </motion.div>

        <motion.ul
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10"
          aria-label="Walkthroughs"
        >
          {walkthroughs.map((walkthrough) => (
            <li key={walkthrough.file}>
              <a
                href={`${LEARN_BASE}${walkthrough.file}`}
                className="flex h-full flex-col gap-3 p-5 sm:p-6 rounded-2xl border border-border bg-card/50 text-left hover:border-primary transition-colors"
              >
                <BookOpen className="w-5 h-5 text-primary" aria-hidden="true" />
                <span className="text-base sm:text-lg font-semibold text-foreground">{walkthrough.title}</span>
                <span className="text-sm text-muted-foreground">{walkthrough.line}</span>
              </a>
            </li>
          ))}
        </motion.ul>

        <div className="text-center">
          <a href={LEARN_INDEX} className="inline-flex items-center gap-2 text-sm text-primary hover:underline">
            More every week.
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
