"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { MessageCapNudge } from "@/components/message-cap-nudge"

// ---------------------------------------------------------------------------
// Widget global type declaration (UMD bundle loaded via <script>)
// ---------------------------------------------------------------------------

declare global {
  interface Window {
    RAGChatWidget?: {
      init: (config: RAGChatWidgetConfig) => RAGChatWidgetHandle
      destroy: () => void
    }
  }
}

interface RAGChatWidgetConfig {
  widgetId: string
  apiKey: string
  apiBaseUrl: string
  position?: string
  primaryColor?: string
  onReady?: () => void
  onError?: (err: unknown) => void
  onMessage?: (data: { remainingMessages?: number }) => void
}

interface RAGChatWidgetHandle {
  open: () => void
  close: () => void
}

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface DemoChatPanelProps {
  demoWidgetId: string
  /** Channel or video name shown as sub-copy */
  channelName: string
  /** YouTube URL — passed to nudge for signup link */
  youtubeUrl?: string
}

// Suggested prompts shown before first message
const SUGGESTED_PROMPTS = [
  'What are the key concepts covered?',
  'Give me a quick summary',
  'What should I learn next?',
]

// ---------------------------------------------------------------------------
// API URL helpers
// ---------------------------------------------------------------------------

function getApiUrl(): string {
  if (typeof window === 'undefined') {
    return process.env.NEXT_PUBLIC_API_URL || ''
  }
  if (window.location.hostname === 'localhost') {
    return 'http://localhost:3001'
  }
  return `${window.location.origin}/api`
}

/** Returns the api-service host (without /api suffix) for the widget embed */
function getEmbedHost(): string {
  const apiUrl = getApiUrl()
  return apiUrl.endsWith('/api') ? apiUrl.slice(0, -4) : apiUrl
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

/**
 * DemoChatPanel (Surface 1E)
 *
 * Embeds the widget UMD bundle served by api-service at /widget-embed.
 * Uses RAGChatWidget.init({ widgetId, apiKey: '', apiBaseUrl }) — empty apiKey
 * triggers the is_demo bypass in apiKeyAuth (17-02).
 * Does NOT npm-install any widget package (D-04).
 * Does NOT restyle the widget (D-04).
 */
export function DemoChatPanel({ demoWidgetId, channelName, youtubeUrl = '' }: DemoChatPanelProps) {
  const shouldReduceMotion = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const [widgetReady, setWidgetReady] = useState(false)
  const [showPrompts, setShowPrompts] = useState(true)
  const [remainingMessages, setRemainingMessages] = useState<number | null>(null)
  const [nudgeDismissCount, setNudgeDismissCount] = useState(0)
  const [showNudge, setShowNudge] = useState(false)
  const [nudgeAttempts, setNudgeAttempts] = useState(0)

  // Load and init widget UMD bundle once
  useEffect(() => {
    let destroyed = false
    const embedHost = getEmbedHost()
    const scriptSrc = `${embedHost}/widget-embed/rag-widget.umd.js`
    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${scriptSrc}"]`
    )

    const initWidget = () => {
      if (destroyed) return
      if (!window.RAGChatWidget) return

      window.RAGChatWidget.init({
        widgetId: demoWidgetId,
        apiKey: '', // empty string → is_demo bypass fires (17-02)
        apiBaseUrl: embedHost,
        onReady: () => {
          if (!destroyed) setWidgetReady(true)
        },
        onError: () => {
          // Widget load error — non-fatal; container still renders
        },
        onMessage: (data: { remainingMessages?: number }) => {
          if (destroyed) return
          if (typeof data.remainingMessages === 'number') {
            setRemainingMessages(data.remainingMessages)
            setShowPrompts(false)
            if (data.remainingMessages === 0) {
              setShowNudge(true)
            }
          }
        },
      })
    }

    if (existingScript) {
      // Bundle already loaded — init directly
      initWidget()
    } else {
      const script = document.createElement('script')
      script.src = scriptSrc
      script.async = true
      script.onload = initWidget
      document.head.appendChild(script)
    }

    return () => {
      destroyed = true
      try {
        window.RAGChatWidget?.destroy()
      } catch {
        // Ignore destroy errors
      }
    }
  }, [demoWidgetId])

  const handlePromptClick = useCallback((prompt: string) => {
    setShowPrompts(false)
    // Inject prompt into widget via postMessage (standard web widget API)
    const widgetFrame = containerRef.current?.querySelector('iframe')
    if (widgetFrame?.contentWindow) {
      widgetFrame.contentWindow.postMessage(
        { type: 'RAG_CHAT_INJECT_MESSAGE', payload: prompt },
        '*'
      )
    }
  }, [])

  const handleNudgeDismiss = () => {
    setShowNudge(false)
    setNudgeDismissCount(prev => prev + 1)
    setNudgeAttempts(0)
  }

  // Re-show nudge after 2 more message attempts if dismissed
  const handleMessageAttempt = useCallback(() => {
    if (nudgeDismissCount > 0 && !showNudge) {
      setNudgeAttempts(prev => {
        const next = prev + 1
        if (next >= 2) {
          setShowNudge(true)
          return 0
        }
        return next
      })
    }
  }, [nudgeDismissCount, showNudge])

  const fadeIn = {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
  }

  const capReached = remainingMessages === 0

  return (
    <motion.div
      initial={shouldReduceMotion ? {} : fadeIn.initial}
      animate={fadeIn.animate}
      transition={{ duration: 0.4 }}
      className="max-w-[480px] mx-auto px-4 sm:px-0 py-8"
    >
      {/* aria-live: announces when panel is ready */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {widgetReady ? 'Demo chat is ready' : ''}
      </div>

      {/* Heading */}
      <div className="text-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-display mb-1">
          Your AI knowledge base is{' '}
          <span className="text-gradient-blue">ready</span>
        </h2>
        {channelName && (
          <p className="text-sm text-muted-foreground">{channelName}</p>
        )}
      </div>

      {/* Suggested prompts (disappear after first message) */}
      {showPrompts && (
        <div className="flex flex-wrap gap-2 justify-center mb-4">
          {SUGGESTED_PROMPTS.map((prompt) => (
            <Button
              key={prompt}
              variant="secondary"
              size="sm"
              rounded="full"
              onClick={() => handlePromptClick(prompt)}
            >
              {prompt}
            </Button>
          ))}
        </div>
      )}

      {/* Message cap nudge */}
      {showNudge && (
        <MessageCapNudge
          demoWidgetId={demoWidgetId}
          youtubeUrl={youtubeUrl}
          isSecondAttempt={nudgeDismissCount >= 1}
          onDismiss={handleNudgeDismiss}
        />
      )}

      {/* Widget embed frame */}
      <div
        className={`
          rounded-2xl overflow-hidden border border-border
          min-h-[400px] sm:min-h-[300px]
          ${capReached ? 'relative' : ''}
        `}
        ref={containerRef}
        onClick={capReached ? handleMessageAttempt : undefined}
        aria-label="Demo chat widget"
      />
    </motion.div>
  )
}
