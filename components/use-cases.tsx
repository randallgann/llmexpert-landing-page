"use client"

import { motion, useReducedMotion } from "framer-motion"
import { ShoppingCart, BookOpen, Headphones } from "lucide-react"

const useCases = [
  {
    icon: ShoppingCart,
    title: "E-Commerce Stores",
    description:
      "Answer product questions instantly. Help shoppers find the right size, check shipping policies, or get order help — without leaving your store.",
  },
  {
    icon: BookOpen,
    title: "Documentation Sites",
    description:
      "Turn your docs into a searchable conversation. Visitors get instant, accurate answers from your actual documentation — no digging required.",
  },
  {
    icon: Headphones,
    title: "SaaS Help Centers",
    description:
      "Deflect support tickets before they're submitted. Let your knowledge base answer common questions 24/7 so your team handles only what matters.",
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
            See how <span className="text-gradient-blue">your site</span> can use it
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Website owners across industries use LLMExpert to turn their content into instant, AI-powered answers for visitors
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <motion.div
              key={useCase.title}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-6 bg-card border border-border rounded-xl transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_30px_-5px] hover:shadow-primary/20 hover:-translate-y-1"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 mb-4 group-hover:bg-primary/20 transition-colors">
                <useCase.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {useCase.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {useCase.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
