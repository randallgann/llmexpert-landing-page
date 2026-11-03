"use client"

import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, Search } from "lucide-react"
import { Button } from "@/components/ui/button"

// Issue #53 (ISSUE_53 §1.2): the door to the public Conference Talks search at /talks (rag-widget #51).
// /talks is served by api-service, not this static export, so every link is a plain <a> (next/link would try a
// client-side route the landing bundle doesn't have). Facts from the live page (rag-widget 3d5d310): ?q= runs the
// search on arrival, ?conference=<slug> preselects that filter; the questions are the page's own examples; the
// numbers are ISSUE_51 §2 (10 free a day without an account; $5 and 20 a day with one; $0.02 after).
const TALKS_PATH = "/talks"

const conferences = [
  { slug: "ai-engineer-worlds-fair", label: "AI Engineer World's Fair" },
  { slug: "ai-engineer-europe", label: "AI Engineer Europe" },
  { slug: "kubecon-eu", label: "KubeCon + CloudNativeCon EU" },
  { slug: "google-cloud-next", label: "Google Cloud Next" },
  { slug: "microsoft-build", label: "Microsoft Build" },
  { slug: "pycon-us", label: "PyCon US" },
  { slug: "google-io", label: "Google I/O" },
  { slug: "code-with-claude", label: "Code with Claude" },
  { slug: "openai-devday", label: "OpenAI DevDay" },
]

const examples: { question: string; conference?: string }[] = [
  { question: "How should you evaluate AI coding agents?", conference: "ai-engineer-worlds-fair" },
  { question: "What are the trade-offs of MCP versus plain function calling?" },
  { question: "How do teams run LLM inference on Kubernetes?", conference: "kubecon-eu" },
  { question: "What makes a good eval set for a RAG system?" },
]

/** The /talks link for an example: the question (URL-encoded) and its conference filter, if any. */
function exampleHref({ question, conference }: { question: string; conference?: string }): string {
  return `${TALKS_PATH}?q=${encodeURIComponent(question)}${conference ? `&conference=${encodeURIComponent(conference)}` : ""}`
}

export function TalksSearch() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="talks" className="relative py-24 lg:py-32 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-12"
        >
          <p className="text-xs uppercase tracking-wide text-primary mb-3">Conference Talks 2026</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-display mb-4">Ask 488 talks from 9 conferences of 2026</h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            Answers cite each talk and open the video at the second it was said.
          </p>
        </motion.div>

        <motion.ul
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-10 sm:mb-12"
          aria-label="Conferences"
        >
          {conferences.map((conference) => (
            <li key={conference.slug}>
              <a
                href={`${TALKS_PATH}?conference=${conference.slug}`}
                className="inline-block rounded-full border border-border bg-card/50 px-3 py-1.5 text-sm text-foreground hover:border-primary transition-colors"
              >
                {conference.label}
              </a>
            </li>
          ))}
        </motion.ul>

        <motion.ul
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-4xl mx-auto mb-10"
          aria-label="Example questions"
        >
          {examples.map((example) => (
            <li key={example.question}>
              <a
                href={exampleHref(example)}
                className="flex h-full items-start gap-3 p-4 sm:p-5 rounded-2xl border border-border bg-card/50 text-left text-sm sm:text-base text-foreground hover:border-primary transition-colors"
              >
                <Search className="w-4 h-4 mt-1 shrink-0 text-primary" aria-hidden="true" />
                <span>{example.question}</span>
              </a>
            </li>
          ))}
        </motion.ul>

        <div className="text-center">
          <Button asChild rounded="full" className="gap-2">
            <a href={TALKS_PATH}>
              Search the talks
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </Button>
          <p className="text-sm text-muted-foreground mt-4 max-w-2xl mx-auto">
            10 free searches a day, no account needed. A free account adds $5 of credit and 20 free searches a day; $0.02 per
            search after that.
          </p>
        </div>
      </div>
    </section>
  )
}
