"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, FileText, Image, Video, Youtube, Headphones } from "lucide-react"
import { motion, useReducedMotion } from "framer-motion"
import { useConfig } from "@/hooks/use-config"

const trustedLogos = [
  { name: "TechCrunch", text: "TechCrunch" },
  { name: "Forbes", text: "Forbes" },
  { name: "Wired", text: "WIRED" },
  { name: "The Verge", text: "The Verge" },
  { name: "Product Hunt", text: "Product Hunt" },
]

const contentTypes = [
  { icon: FileText, label: "Documents", color: "text-blue-400" },
  { icon: Image, label: "Images", color: "text-purple-400" },
  { icon: Video, label: "Videos", color: "text-red-400" },
  { icon: Youtube, label: "YouTube", color: "text-red-500" },
  { icon: Headphones, label: "Audio", color: "text-green-400" },
]

export function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const { config } = useConfig()

  const handleGetStarted = () => {
    if (config?.signupUrl) {
      window.location.href = config.signupUrl
    }
  }

  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  }

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Hero glow effect */}
      <div className="absolute inset-0 hero-glow pointer-events-none" />

      <div className="flex-1 flex items-center justify-center pt-28 lg:pt-32 pb-40 sm:pb-32">
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={shouldReduceMotion ? {} : fadeUp.initial}
            animate={fadeUp.animate}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-display text-balance mb-6 leading-[1.1]"
          >
            <span className="text-gradient-blue">Build Your Personal</span>
            <br />
            <span className="text-foreground">AI Assistant</span>
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? {} : fadeUp.initial}
            animate={fadeUp.animate}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty leading-relaxed px-2"
          >
            Upload documents, photos, audio, video and YouTube channels to create your own AI-powered knowledge base.
            Query your content with natural language and get instant, accurate answers.
          </motion.p>

          {/* Content type badges */}
          <motion.div
            initial={shouldReduceMotion ? {} : fadeUp.initial}
            animate={fadeUp.animate}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-3 mb-8"
          >
            {contentTypes.map((type) => (
              <div
                key={type.label}
                className="flex items-center gap-2 px-3 py-1.5 bg-card/50 border border-border/50 rounded-full text-sm"
              >
                <type.icon className={`w-4 h-4 ${type.color}`} />
                <span className="text-muted-foreground">{type.label}</span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center justify-center gap-2 text-muted-foreground/40 mb-6 pointer-events-none select-none"
            aria-hidden="true"
          >
            <span>✕</span>
            <span>◇</span>
            <span>✕</span>
            <span>◇</span>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? {} : fadeUp.initial}
            animate={fadeUp.animate}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mb-6"
          >
            <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-2">
              Start with <span className="text-gradient-blue">10 free documents</span>
            </p>
            <p className="text-muted-foreground text-xs sm:text-sm">No credit card required</p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? {} : fadeUp.initial}
            animate={fadeUp.animate}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <Button size="xl" rounded="full" className="gap-2 w-full sm:w-auto" onClick={handleGetStarted}>
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="xl"
              rounded="full"
              className="gap-2 bg-transparent w-full sm:w-auto"
              onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
            >
              Learn More
              <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="absolute bottom-0 left-0 right-0 py-6 sm:py-8 border-t border-border/30 bg-background/80 backdrop-blur-sm"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs sm:text-sm text-muted-foreground/60 mb-4 sm:mb-6 text-center">
            Trusted by innovative teams worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-12 gap-y-3 sm:gap-y-4">
            {trustedLogos.map((logo) => (
              <span
                key={logo.name}
                className="text-base sm:text-lg md:text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground/80 transition-colors"
              >
                {logo.text}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
