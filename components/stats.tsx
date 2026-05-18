"use client"

import { motion, useReducedMotion } from "framer-motion"

const stats = [
  { value: "Channel-Native", label: "Transcribes and indexes your videos automatically — no manual uploads" },
  { value: "RAG-Grounded", label: "Answers come from your videos, not generic AI training data" },
  { value: "One Script Tag", label: "Embed on any site in under 5 minutes" },
]

export function Stats() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="relative py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-display mb-4">
            Why <span className="text-gradient-blue">LLMExpert</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Real capabilities, not vanity metrics
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.value}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <p className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gradient-blue mb-3">{stat.value}</p>
              <p className="text-sm text-muted-foreground max-w-[200px] mx-auto">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
