"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useConfig } from "@/hooks/use-config"

// Source of truth: rag-widget src/services/pricing/pricingService.ts DEFAULT_PRICING (owner rate card
// of 2026-10-21, Issue #16). This static site cannot import it, so keep these in step with it.
const usagePrices = [
  { label: "Standard transcription", price: "$0.01", unit: "per minute" },
  { label: "Whisper transcription", price: "$0.03", unit: "per minute" },
  { label: "API or MCP query", price: "$0.02", unit: "flat, channel or collection" },
  { label: "Widget or dashboard chat answer", price: "$0.02", unit: "per message, paid by the site owner" },
]

// LEARN_LANDING_REPOSITION §1.3: the metering is shown as the live demonstration it is, not as a plan to buy.
const usageNotes = [
  "10 talks searches a day with no account, 20 with a free one, $0.02 each after that",
  "quote is free: the exact price before any transcription",
  "No API key? transcribe, collection queries and the talks search take USDC on Base over x402",
  "New accounts start with $5 of credit",
]

const WALKTHROUGH_02_URL = "https://github.com/randallgann/llmexpert-platform/blob/main/docs/learn/02-mcp-call-to-metered-query.md"

export function Pricing() {
  const shouldReduceMotion = useReducedMotion()
  const { config } = useConfig()

  const handleLogin = () => {
    window.location.href = config?.loginUrl || "/api/auth/login"
  }

  return (
    <section id="pricing" className="relative py-16 sm:py-24 lg:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-display mb-4">
            How the API is <span className="text-gradient-blue">metered</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Every call is priced before it runs, counted after, and refused when the money is not there. This is the live metering
            code the walkthroughs explain, not a plan to pick.
          </p>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="p-6 sm:p-8 rounded-2xl border bg-card border-primary/50"
        >
          <h3 className="text-base sm:text-lg font-semibold text-foreground mb-6">Prices</h3>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
            {usagePrices.map((item) => (
              <div key={item.label} className="p-4 rounded-xl border border-border bg-background/50">
                <dt className="text-xs sm:text-sm text-muted-foreground mb-2">{item.label}</dt>
                <dd>
                  <span className="text-3xl sm:text-4xl font-bold text-foreground">{item.price}</span>
                  <span className="block text-muted-foreground text-xs sm:text-sm mt-1">{item.unit}</span>
                </dd>
              </div>
            ))}
          </dl>

          <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
            {usageNotes.map((note) => (
              <li key={note} className="flex items-start gap-2 sm:gap-3">
                <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-muted-foreground">{note}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <Button asChild size="lg" rounded="full" className="w-full sm:w-auto gap-2">
              <a href={WALKTHROUGH_02_URL}>
                Read how it works: walkthrough 02
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
            <Button variant="ghost" size="lg" rounded="full" className="w-full sm:w-auto" onClick={handleLogin}>
              Log in
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
