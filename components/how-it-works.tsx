"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Upload, Paintbrush, Code } from "lucide-react"

const steps = [
  {
    icon: Upload,
    title: "Upload Your Content",
    description:
      "Add your docs, FAQs, and product pages to a Qdrant collection. Paste URLs or upload files directly — your content becomes the knowledge base for the chat widget.",
  },
  {
    icon: Paintbrush,
    title: "Customize Your Widget",
    description:
      "Set the bubble color, logo, greeting message, and conversation behavior to match your brand. Preview changes in real time — no design experience needed.",
  },
  {
    icon: Code,
    title: "Embed on Your Site",
    description:
      "Copy one script tag and paste it before your closing </body> tag. The chat bubble goes live immediately on any website or CMS.",
  },
]

export function HowItWorks() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="how-it-works" className="relative py-24 lg:py-32 border-t border-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-display mb-4">
            How it <span className="text-gradient-blue">works</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Go from content to live chat widget in minutes</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative text-center"
            >
              <div className="relative inline-block mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20">
                  <step.icon className="w-7 h-7 text-primary" />
                </div>
                <div className="absolute -top-2 -left-2 w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                  {index + 1}
                </div>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
