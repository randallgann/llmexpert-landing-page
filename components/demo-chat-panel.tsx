"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { MessageCapNudge } from "@/components/message-cap-nudge"
import { samplePromptsFor } from "@/components/demo-modal"

// ---------------------------------------------------------------------------
// Widget global type declaration (UMD bundle loaded via <script>)
// ---------------------------------------------------------------------------

declare global {
  interface Window {
    RAGChatWidget?: {
      init: (config: RAGChatWidgetConfig) => RAGChatWidgetHandle
      destroy: () => void
      getInstance?: () => RAGChatWidgetHandle | null | undefined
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
  sendMessage?: (message: string) => unknown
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

// The widget is a chat bubble fixed to the corner of the page (not an iframe in this panel), so
// the panel drives it through the instance the bundle exposes.
function widgetInstance(): RAGChatWidgetHandle | null {
  try {
    return window.RAGChatWidget?.getInstance?.() ?? null
  } catch {
    return null
  }
}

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
          if (destroyed) return
          setWidgetReady(true)
          // On a wide screen, open the chat so the visitor sees it without hunting for the
          // bubble. On a phone the open chat covers the page, so a question button opens it.
          if (window.matchMedia('(min-width: 768px)').matches) widgetInstance()?.open()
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
    const widget = widgetInstance()
    if (!widget?.sendMessage) return
    setShowPrompts(false)
    widget.open()
    void Promise.resolve(widget.sendMessage(prompt)).catch(() => undefined)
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
  const prompts = samplePromptsFor(demoWidgetId)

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
        <p className="hidden md:block text-sm text-muted-foreground mt-2">
          The chat is open at the bottom right. Ask anything about the video
          {showPrompts && prompts.length > 0 ? ', or start with one of these.' : '.'}
        </p>
        <p className="md:hidden text-sm text-muted-foreground mt-2">
          {showPrompts && prompts.length > 0
            ? 'Tap a question to open the chat.'
            : 'The chat bubble is at the bottom right.'}
        </p>
      </div>

      {/* Suggested prompts (disappear after first message) */}
      {showPrompts && (
        <div className="flex flex-wrap gap-2 justify-center mb-4">
          {prompts.map((prompt) => (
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

      {/* The chat itself is the widget's bubble at the corner of the page; the empty frame that
          used to sit here never held it. */}
    </motion.div>
  )
}
