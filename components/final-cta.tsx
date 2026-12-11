"use client"

import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

// LEARN_LANDING_REPOSITION §1.3: the closing section is an invitation to read, not to sign up.
const TOUR_URL = "https://github.com/randallgann/llmexpert-platform/blob/main/docs/learn/00-tour.md"

export function FinalCTA() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div
        className="relative max-w-5xl mx-auto bg-background rounded-3xl overflow-hidden py-16 lg:py-24 px-6 sm:px-12"
        style={{
          border: "1px dashed",
          borderColor: "oklch(0.55 0.18 250 / 0.4)",
        }}
      >
        <div className="relative max-w-3xl mx-auto text-center">
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-display mb-6 text-foreground">
              Read it, then run it
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
              Four public repos, the plans and packets behind every change, and this site to compare against. Start with the tour; a new
              walkthrough lands every week.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="xl" rounded="full" className="gap-2 min-w-[200px]">
                <a href={TOUR_URL}>
                  Start with the tour
                  <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="xl"
                rounded="full"
                className="gap-2 min-w-[200px] bg-transparent"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Contact me
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
