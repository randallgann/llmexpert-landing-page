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

const usageNotes = [
  "1-minute minimum per video",
  "quote is free: see the exact price before you transcribe",
  "The same prices through the API, the MCP server and x402",
]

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
            <span className="text-gradient-blue">Pay as you go</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            One prepaid balance for everything: top up $10, $25 or $100; it never expires. New accounts start with $5.
          </p>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="p-6 sm:p-8 rounded-2xl border bg-card border-primary/50"
        >
          <h3 className="text-base sm:text-lg font-semibold text-foreground mb-6">Transcription API &amp; MCP</h3>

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

          <Button size="lg" rounded="full" className="w-full sm:w-auto gap-2" onClick={handleLogin}>
            Log In / Sign Up
            <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
