"use client"

import { motion, useReducedMotion } from "framer-motion"

function DocumentQueryIllustration() {
  return (
    <svg viewBox="0 0 400 225" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="400" height="225" fill="oklch(0.11 0 0)" />
      {/* Document stack */}
      <motion.g
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <rect x="40" y="50" width="100" height="130" rx="8" fill="oklch(0.18 0 0)" stroke="oklch(0.25 0 0)" />
        <rect x="50" y="65" width="60" height="6" rx="3" fill="oklch(0.35 0 0)" />
        <rect x="50" y="80" width="80" height="4" rx="2" fill="oklch(0.25 0 0)" />
        <rect x="50" y="90" width="70" height="4" rx="2" fill="oklch(0.25 0 0)" />
        <rect x="50" y="100" width="75" height="4" rx="2" fill="oklch(0.25 0 0)" />
        <rect x="50" y="120" width="60" height="6" rx="3" fill="oklch(0.35 0 0)" />
        <rect x="50" y="135" width="80" height="4" rx="2" fill="oklch(0.25 0 0)" />
        <rect x="50" y="145" width="65" height="4" rx="2" fill="oklch(0.25 0 0)" />
      </motion.g>
      {/* AI processing animation */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        <circle cx="200" cy="112" r="30" fill="oklch(0.55 0.18 250 / 0.2)" />
        <motion.circle
          cx="200"
          cy="112"
          r="25"
          fill="none"
          stroke="oklch(0.55 0.18 250)"
          strokeWidth="3"
          strokeDasharray="100"
          animate={{ strokeDashoffset: [100, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
        <text x="190" y="117" fill="oklch(0.55 0.18 250)" fontSize="14" fontFamily="sans-serif" fontWeight="bold">
          AI
        </text>
      </motion.g>
      {/* Answer bubble */}
      <motion.g
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <rect x="260" y="60" width="120" height="100" rx="12" fill="oklch(0.55 0.18 250)" />
        <rect x="275" y="80" width="90" height="6" rx="3" fill="oklch(0.98 0 0 / 0.3)" />
        <rect x="275" y="95" width="80" height="5" rx="2.5" fill="oklch(0.98 0 0 / 0.2)" />
        <rect x="275" y="108" width="85" height="5" rx="2.5" fill="oklch(0.98 0 0 / 0.2)" />
        <rect x="275" y="121" width="70" height="5" rx="2.5" fill="oklch(0.98 0 0 / 0.2)" />
        <rect x="275" y="140" width="50" height="10" rx="5" fill="oklch(0.98 0 0 / 0.3)" />
      </motion.g>
      {/* Connecting arrows */}
      <motion.path
        d="M145 112 L165 112"
        stroke="oklch(0.55 0.18 250 / 0.6)"
        strokeWidth="2"
        strokeDasharray="4 4"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      />
      <motion.path
        d="M235 112 L255 112"
        stroke="oklch(0.55 0.18 250 / 0.6)"
        strokeWidth="2"
        strokeDasharray="4 4"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, delay: 0.7 }}
      />
    </svg>
  )
}

function MediaProcessingIllustration() {
  return (
    <svg viewBox="0 0 400 225" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="400" height="225" fill="oklch(0.11 0 0)" />
      {/* Media cards */}
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {/* Image card */}
        <rect x="30" y="30" width="80" height="70" rx="8" fill="oklch(0.18 0 0)" stroke="oklch(0.25 0 0)" />
        <rect x="38" y="38" width="64" height="40" rx="4" fill="oklch(0.25 0 0)" />
        <circle cx="52" cy="52" r="8" fill="oklch(0.55 0.18 250 / 0.5)" />
        <path d="M50 68 L60 58 L70 65 L90 52" stroke="oklch(0.4 0 0)" strokeWidth="2" fill="none" />
        <text x="40" y="95" fill="oklch(0.5 0 0)" fontSize="8" fontFamily="sans-serif">Images</text>
      </motion.g>
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {/* Video card */}
        <rect x="130" y="30" width="80" height="70" rx="8" fill="oklch(0.18 0 0)" stroke="oklch(0.25 0 0)" />
        <rect x="138" y="38" width="64" height="40" rx="4" fill="oklch(0.25 0 0)" />
        <circle cx="170" cy="58" r="12" fill="oklch(0.55 0.18 250 / 0.3)" />
        <path d="M166 53 L176 58 L166 63 Z" fill="oklch(0.55 0.18 250)" />
        <text x="145" y="95" fill="oklch(0.5 0 0)" fontSize="8" fontFamily="sans-serif">Videos</text>
      </motion.g>
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {/* Audio card */}
        <rect x="230" y="30" width="80" height="70" rx="8" fill="oklch(0.18 0 0)" stroke="oklch(0.25 0 0)" />
        <rect x="238" y="38" width="64" height="40" rx="4" fill="oklch(0.25 0 0)" />
        {/* Waveform */}
        <path d="M248 58 L253 50 L258 66 L263 48 L268 70 L273 52 L278 58 L283 54 L288 62 L293 56"
          stroke="oklch(0.55 0.18 250)" strokeWidth="2" fill="none" />
        <text x="248" y="95" fill="oklch(0.5 0 0)" fontSize="8" fontFamily="sans-serif">Audio</text>
      </motion.g>
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        {/* YouTube card */}
        <rect x="330" y="30" width="50" height="70" rx="8" fill="oklch(0.18 0 0)" stroke="oklch(0.25 0 0)" />
        <rect x="338" y="42" width="34" height="24" rx="4" fill="#FF0000" />
        <path d="M350 50 L360 54 L350 58 Z" fill="white" />
        <text x="332" y="95" fill="oklch(0.5 0 0)" fontSize="8" fontFamily="sans-serif">YouTube</text>
      </motion.g>
      {/* Processing visualization */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <rect x="80" y="130" width="240" height="60" rx="12" fill="oklch(0.15 0 0)" stroke="oklch(0.25 0 0)" />
        <text x="95" y="150" fill="oklch(0.5 0 0)" fontSize="10" fontFamily="sans-serif">Processing your content...</text>
        <rect x="95" y="162" width="210" height="12" rx="6" fill="oklch(0.25 0 0)" />
        <motion.rect
          x="95"
          y="162"
          height="12"
          rx="6"
          fill="oklch(0.55 0.18 250)"
          initial={{ width: 0 }}
          animate={{ width: [0, 180, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.g>
    </svg>
  )
}

function KnowledgeBaseIllustration() {
  return (
    <svg viewBox="0 0 400 225" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect width="400" height="225" fill="oklch(0.11 0 0)" />
      {/* Central knowledge graph */}
      <motion.g
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <circle cx="200" cy="112" r="40" fill="oklch(0.55 0.18 250 / 0.2)" stroke="oklch(0.55 0.18 250)" strokeWidth="2" />
        <text x="178" y="108" fill="oklch(0.55 0.18 250)" fontSize="10" fontFamily="sans-serif" fontWeight="bold">
          Knowledge
        </text>
        <text x="190" y="122" fill="oklch(0.55 0.18 250)" fontSize="10" fontFamily="sans-serif" fontWeight="bold">
          Base
        </text>
      </motion.g>
      {/* Connection lines */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.4 }}>
        <line x1="160" y1="112" x2="80" y2="60" stroke="oklch(0.55 0.18 250 / 0.4)" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="160" y1="112" x2="80" y2="165" stroke="oklch(0.55 0.18 250 / 0.4)" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="240" y1="112" x2="320" y2="60" stroke="oklch(0.55 0.18 250 / 0.4)" strokeWidth="2" strokeDasharray="4 4" />
        <line x1="240" y1="112" x2="320" y2="165" stroke="oklch(0.55 0.18 250 / 0.4)" strokeWidth="2" strokeDasharray="4 4" />
      </motion.g>
      {/* Surrounding nodes */}
      <motion.g
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.5 }}
      >
        <circle cx="80" cy="60" r="25" fill="oklch(0.18 0 0)" stroke="oklch(0.3 0 0)" strokeWidth="1" />
        <text x="60" y="65" fill="oklch(0.5 0 0)" fontSize="9" fontFamily="sans-serif">PDFs</text>
      </motion.g>
      <motion.g
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.6 }}
      >
        <circle cx="80" cy="165" r="25" fill="oklch(0.18 0 0)" stroke="oklch(0.3 0 0)" strokeWidth="1" />
        <text x="60" y="170" fill="oklch(0.5 0 0)" fontSize="9" fontFamily="sans-serif">Notes</text>
      </motion.g>
      <motion.g
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.7 }}
      >
        <circle cx="320" cy="60" r="25" fill="oklch(0.18 0 0)" stroke="oklch(0.3 0 0)" strokeWidth="1" />
        <text x="300" y="65" fill="oklch(0.5 0 0)" fontSize="9" fontFamily="sans-serif">Videos</text>
      </motion.g>
      <motion.g
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.8 }}
      >
        <circle cx="320" cy="165" r="25" fill="oklch(0.18 0 0)" stroke="oklch(0.3 0 0)" strokeWidth="1" />
        <text x="300" y="170" fill="oklch(0.5 0 0)" fontSize="9" fontFamily="sans-serif">Audio</text>
      </motion.g>
      {/* Pulse effect */}
      <motion.circle
        cx="200"
        cy="112"
        r="40"
        fill="none"
        stroke="oklch(0.55 0.18 250)"
        strokeWidth="2"
        initial={{ scale: 1, opacity: 0.5 }}
        animate={{ scale: 1.5, opacity: 0 }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
      />
    </svg>
  )
}

const demos = [
  {
    title: "Document Query Demo",
    description: "See how AI extracts answers from your documents",
    Illustration: DocumentQueryIllustration,
  },
  {
    title: "Media Processing",
    description: "Watch AI process images, videos, and audio",
    Illustration: MediaProcessingIllustration,
  },
  {
    title: "Chat Widget",
    description: "See your chat widget answering visitor questions",
    Illustration: KnowledgeBaseIllustration,
  },
]

export function VideoGallery() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="relative py-16 sm:py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-display mb-4">
            See <span className="text-gradient-blue">llmexpert.io</span> in action
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
            See how the chat widget answers visitor questions from your own content
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {demos.map((demo, index) => (
            <motion.div
              key={demo.title}
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-xl overflow-hidden border border-border bg-card"
            >
              <div className="aspect-video relative overflow-hidden">
                <demo.Illustration />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-foreground mb-1">{demo.title}</h3>
                <p className="text-sm text-muted-foreground">{demo.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
