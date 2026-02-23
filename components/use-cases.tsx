"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Brain, Paintbrush, BarChart3, Layers } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "RAG-Powered Answers",
    description:
      "Every answer is pulled from your own content — not generic AI. Visitors get accurate, sourced responses based on the docs and pages you've published.",
  },
  {
    icon: Paintbrush,
    title: "Customizable Branding",
    description:
      "Match the widget to your site's look and feel. Set colors, logo, and greeting message to create a seamless experience for your visitors.",
  },
  {
    icon: BarChart3,
    title: "Visitor Analytics",
    description:
      "See exactly what your visitors are asking. Spot knowledge gaps, improve your content, and understand what questions drive your audience.",
  },
  {
    icon: Layers,
    title: "Multi-Collection Support",
    description:
      "Segment your content by topic, product, or audience. Serve different knowledge bases from a single widget or across multiple sites.",
  },
]

export function UseCases() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="features" className="relative py-24 lg:py-32 border-t border-border">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-display mb-4">
            Everything your site needs to{" "}
            <span className="text-gradient-blue">answer visitors</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Built for website owners who want real answers from their own content, not generic chatbot responses
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-6 bg-card border border-border rounded-xl transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_30px_-5px] hover:shadow-primary/20 hover:-translate-y-1"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
