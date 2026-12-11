"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

// Anchor id for the usage-pricing answer (kept stable for existing #faq-token-plans links).
// Its prices mirror components/pricing.tsx.
const TOKEN_PLANS_ANCHOR_ID = "faq-token-plans"

interface FAQ {
  question: string
  answer: string
  id?: string
}

const faqs: FAQ[] = [
  {
    question: "How does the widget answer from my videos?",
    answer:
      "The widget uses retrieval-augmented generation (RAG). When a fan asks a question, it searches the transcripts of your indexed videos and generates an answer grounded in your own teaching — it never makes things up from general AI training data.",
  },
  {
    question: "Will it slow down my website?",
    answer:
      "No. The chat bubble loads asynchronously via a single lightweight script tag. It has no effect on your page's initial load time or Core Web Vitals scores.",
  },
  {
    question: "Can I control how it looks on my site?",
    answer:
      "Yes. You can set the widget's colors, icon, position, and greeting message to match your brand. No design skills required — changes apply instantly from your dashboard.",
  },
  {
    question: "What if the AI gives a wrong answer?",
    answer:
      "The widget only answers from videos you've explicitly indexed. It won't speculate outside that scope. You can review conversation logs in your analytics dashboard and re-index or remove specific videos to improve accuracy over time.",
  },
  {
    question: "How do I add it to my site?",
    answer:
      "Copy one script tag from your dashboard and paste it before the closing </body> tag on your site. Works with any platform — WordPress, Webflow, Shopify, custom HTML — no developer needed.",
  },
  {
    question: "Does this only work for YouTube channels? What if I have docs or a website?",
    answer:
      "YouTube channels are the primary focus, but it still works. It also takes docs/PDFs/TXT uploads and URL crawls — the same widget answers from whichever sources you provide.",
  },
  {
    question: "If the project is free, why is the API metered?",
    answer:
      "Because the metering is part of what there is to learn. Every /v1 and MCP call is priced before it runs ($0.02 a query, $0.01 or $0.03 a transcribed minute), counted against a prepaid dollar balance or a daily free allowance, and payable in USDC over x402 without an account. The gates stay on so the walkthroughs describe running code, not a diagram. Walkthrough 02 follows one call through all of it.",
    id: "faq-token-plans",
  },
]

export function FAQ() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="relative py-24 lg:py-32 border-t border-border">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-display mb-4">
            Frequently asked <span className="text-gradient-blue">questions</span>
          </h2>
          <p className="text-muted-foreground">Common questions</p>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                id={faq.id || undefined}
                className="border border-border rounded-xl px-6 bg-card/30"
              >
                <AccordionTrigger className="text-left text-foreground hover:text-primary hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
