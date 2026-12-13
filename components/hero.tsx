"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen, Code, PlayCircle } from "lucide-react"
import { motion, useReducedMotion } from "framer-motion"
import { DemoModal } from "@/components/demo-modal"
import { DemoChatPanel } from "@/components/demo-chat-panel"
import { ShortPlayer } from "@/components/short-player"

// LEARN_LANDING_REPOSITION §1.3: the hero says what the site is now (an open platform to learn from).
const TOUR_URL = "https://github.com/randallgann/llmexpert-platform/blob/main/docs/learn/00-tour.md"

const contentTypes = [
  { icon: Code, label: "Read the code", color: "text-blue-400" },
  { icon: BookOpen, label: "Follow the walkthroughs", color: "text-purple-400" },
  { icon: PlayCircle, label: "Try it live", color: "text-green-400" },
]

export function Hero() {
  const shouldReduceMotion = useReducedMotion()

  // Demo modal + chat panel state
  const [demoModalOpen, setDemoModalOpen] = useState(false)
  const [activeDemoWidgetId, setActiveDemoWidgetId] = useState<string | null>(null)
  const [activeDemoChannelName, setActiveDemoChannelName] = useState('')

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
        {/* LEARN_LANDING_VIDEOS §1.2 R1: one centred column below lg; from lg, copy left and the tour short right. */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12 lg:items-center lg:text-left">
          <div>
            <motion.h1
              initial={shouldReduceMotion ? {} : fadeUp.initial}
              animate={fadeUp.animate}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-display text-balance mb-6 leading-[1.1]"
            >
              <span className="text-foreground">An open, running RAG platform</span>
              <br />
              <span className="text-gradient-blue">to read, run and learn from</span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? {} : fadeUp.initial}
              animate={fadeUp.animate}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0 mb-8 text-pretty leading-relaxed px-2"
            >
              I built llmexpert.io alone and run it on one server: YouTube videos and documents in, answers with timestamps out, a
              versioned API and an MCP server for agents. Since December 2026 it exists to teach. The code is public, this site is the
              reference deployment, and the walkthroughs explain how each part was planned, built and shipped.
            </motion.p>

            {/* Content type badges */}
            <motion.div
              initial={shouldReduceMotion ? {} : fadeUp.initial}
              animate={fadeUp.animate}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8"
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
              className="flex items-center justify-center lg:justify-start gap-2 text-muted-foreground/40 mb-6 pointer-events-none select-none"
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
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3"
            >
              <Button asChild size="xl" rounded="full" className="gap-2 w-full sm:w-auto">
                <a href={TOUR_URL}>
                  Start with the tour
                  <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
              {/* /talks is served by api-service, not this static export: a plain <a> (#53 §1). */}
              <Button asChild variant="outline" size="xl" rounded="full" className="gap-2 bg-transparent w-full sm:w-auto">
                <a href="/talks">
                  Try the talks search
                  <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
            </motion.div>

            {/* Demo CTA (Surface 1A). The "Paste your YouTube URL" button stays hidden until the paste-URL
                demo ships: it needs <PasteUrlForm /> (id="paste-demo") rendered in app/page.tsx and a Button
                here with onClick={handlePasteUrlScroll}. */}
            <motion.div
              initial={shouldReduceMotion ? {} : fadeUp.initial}
              animate={fadeUp.animate}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mt-4"
            >
              <Button
                size="xl"
                rounded="full"
                className="gap-2 w-full sm:w-auto"
                onClick={() => setDemoModalOpen(true)}
              >
                Try a Sample Channel
              </Button>
            </motion.div>
          </div>

          {/* D3 / R2: the architecture-tour short, muted and looping, with a caption and the tour link. */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mx-auto mt-10 w-48 lg:mt-0 lg:w-full"
          >
            <ShortPlayer mode="loop" src="/learn/l00-system.mp4" poster="/learn/l00-system.jpg" title="00. The architecture tour" />
            <p className="mt-3 text-center text-sm text-muted-foreground">
              The whole system in 50 seconds.{" "}
              <a href={TOUR_URL} className="text-primary hover:underline">
                Read the tour
              </a>
            </p>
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
