"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Youtube, GraduationCap, Mic } from "lucide-react"

const useCases = [
  {
    icon: Youtube,
    title: "Course Creators",
    description:
      "Fans ask questions between lessons; the widget answers from your video library so you don't repeat yourself in every comment thread.",
  },
  {
    icon: GraduationCap,
    title: "Educators & Teachers",
    description:
      "Students get instant answers grounded in your lectures and course materials — available 24/7, in the student's own words.",
  },
  {
    icon: Mic,
    title: "Podcasters with a Channel",
    description:
      "Listeners explore your back catalogue through conversation instead of search — every episode becomes discoverable by topic.",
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
            Built for <span className="text-gradient-blue">creators</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            For anyone with a YouTube channel and an audience that keeps asking the same questions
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
