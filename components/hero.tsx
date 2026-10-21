"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, MessageSquare, Paintbrush, Code, BarChart3 } from "lucide-react"
import { motion, useReducedMotion } from "framer-motion"
import { useConfig } from "@/hooks/use-config"
import { DemoModal } from "@/components/demo-modal"
import { DemoChatPanel } from "@/components/demo-chat-panel"

const contentTypes = [
  { icon: MessageSquare, label: "Auto-Ingest Channel", color: "text-blue-400" },
  { icon: Paintbrush, label: "Branded Chat", color: "text-purple-400" },
  { icon: Code, label: "Embed Anywhere", color: "text-green-400" },
  { icon: BarChart3, label: "See What Fans Ask", color: "text-amber-400" },
]

export function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const { config } = useConfig()

  // Demo modal + chat panel state
  const [demoModalOpen, setDemoModalOpen] = useState(false)
  const [activeDemoWidgetId, setActiveDemoWidgetId] = useState<string | null>(null)
  const [activeDemoChannelName, setActiveDemoChannelName] = useState('')

  const handleGetStarted = () => {
    if (config?.signupUrl) {
      window.location.href = config.signupUrl
    }
  }

  const handleChannelSelected = (demoWidgetId: string, channelName: string) => {
    setActiveDemoWidgetId(demoWidgetId)
    setActiveDemoChannelName(channelName)
  }

  const handlePasteUrlScroll = () => {
    document.getElementById('paste-demo')?.scrollIntoView({ behavior: 'smooth' })
  }

  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  }

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Hero glow effect */}
      <div className="absolute inset-0 hero-glow pointer-events-none" />

      <div className="flex-1 flex items-center justify-center pt-28 lg:pt-32 pb-16 sm:pb-20">
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={shouldReduceMotion ? {} : fadeUp.initial}
            animate={fadeUp.animate}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-display text-balance mb-6 leading-[1.1]"
          >
            <span className="text-foreground">Turn your YouTube channel into an </span><span className="text-gradient-blue">AI knowledge base</span>
            {/* Frozen string (TRUST-02 / D-05): Turn your YouTube channel into an AI knowledge base */}
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? {} : fadeUp.initial}
            animate={fadeUp.animate}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty leading-relaxed px-2"
          >
            Turn YouTube videos, channels and playlists into searchable, cited knowledge — for your visitors with an embeddable chat widget, and for AI agents with the Transcription API and MCP server.{" "}
            <a
              href="#developers"
              className="text-primary hover:underline whitespace-nowrap"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById("developers")?.scrollIntoView({ behavior: "smooth" })
              }}
            >
              For developers →
            </a>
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
              Now in <span className="text-gradient-blue">early access</span>
            </p>
            <p className="text-muted-foreground text-xs sm:text-sm">Be among the first to add AI chat to your site — free during early access</p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? {} : fadeUp.initial}
            animate={fadeUp.animate}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <Button size="xl" rounded="full" className="gap-2 w-full sm:w-auto" onClick={handleGetStarted}>
              Get Started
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

          {/* Demo CTAs — Surface 1A (delay 0.7, one step after existing buttons) */}
          <motion.div
            initial={shouldReduceMotion ? {} : fadeUp.initial}
            animate={fadeUp.animate}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-4"
          >
            <Button
              size="xl"
              rounded="full"
              className="gap-2 w-full sm:w-auto"
              onClick={() => setDemoModalOpen(true)}
            >
              Try a Sample Channel
            </Button>
            <Button
              variant="outline"
              size="xl"
              rounded="full"
              className="gap-2 bg-transparent w-full sm:w-auto"
              onClick={handlePasteUrlScroll}
            >
              Paste your YouTube URL
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Demo modal (sample channel selector) */}
      <DemoModal
        open={demoModalOpen}
        onOpenChange={setDemoModalOpen}
        onChannelSelected={handleChannelSelected}
      />

      {/* Inline demo chat panel — shown after sample channel selection */}
      {activeDemoWidgetId && (
        <div className="px-4">
          <DemoChatPanel
            demoWidgetId={activeDemoWidgetId}
            channelName={activeDemoChannelName}
          />
        </div>
      )}
    </section>
  )
}
