"use client"

import { motion, useReducedMotion } from "framer-motion"
import { useConfig } from "@/hooks/use-config"

export function ProductWalkthrough() {
  const shouldReduceMotion = useReducedMotion()
  const { config } = useConfig()
  const videoId = config?.walkthroughVideoId

  return (
    <section className="relative py-16 sm:py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-display mb-4">
            Watch it <span className="text-gradient-blue">in action</span>
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
            A founder-narrated walkthrough of the full channel-to-widget flow.
          </p>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="max-w-4xl mx-auto"
        >
          {videoId ? (
            <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-border">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`}
                title="Product walkthrough"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="relative w-full aspect-video rounded-xl bg-card border border-border flex items-center justify-center">
              <p className="text-sm text-muted-foreground">Walkthrough coming soon</p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
