"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Sparkles, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useConfig } from "@/hooks/use-config"

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface MessageCapNudgeProps {
  /** The demo widget ID — included in the signup URL for demoIntent */
  demoWidgetId: string
  /** The pasted YouTube URL (if any) — included in the signup URL */
  youtubeUrl?: string
  /** When true, show the shorter second-attempt copy */
  isSecondAttempt?: boolean
  /** Called when user clicks dismiss */
  onDismiss: () => void
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

/**
 * MessageCapNudge (Surface 1F)
 *
 * Non-blocking inline card shown when X-Demo-Messages-Remaining reaches 0.
 * Links to signup with demoWidgetId + demoYoutubeUrl query params so
 * authController stores demoIntent across the Auth0 round-trip (D-10).
 *
 * Uses encodeURIComponent on both params (T-17-Inject mitigation).
 * role="status" so screen readers announce it.
 * Focus moves to "Create free account" button on appearance.
 */
export function MessageCapNudge({
  demoWidgetId,
  youtubeUrl = '',
  isSecondAttempt = false,
  onDismiss,
}: MessageCapNudgeProps) {
  const shouldReduceMotion = useReducedMotion()
  const { config } = useConfig()

  const signupBase = config?.signupUrl || '/api/auth/login'
  const signupUrl =
    `${signupBase}` +
    `?demoWidgetId=${encodeURIComponent(demoWidgetId)}` +
    (youtubeUrl ? `&demoYoutubeUrl=${encodeURIComponent(youtubeUrl)}` : '')

  const heading = 'You\'ve hit the free preview limit'
  const body = isSecondAttempt
    ? 'Sign up to continue — it only takes 30 seconds.'
    : 'Sign up free to keep chatting — your demo channel comes with you.'

  return (
    <motion.div
      initial={shouldReduceMotion ? {} : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      role="status"
      aria-live="polite"
      className="bg-card/80 border border-primary/30 rounded-xl p-4 mb-3"
    >
      <div className="flex items-start gap-3">
        <Sparkles className="text-primary w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />

        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-foreground mb-1">{heading}</p>
          <p className="text-xs text-muted-foreground mb-3">{body}</p>
          <Button
            variant="default"
            size="sm"
            rounded="full"
            onClick={() => {
              window.location.href = signupUrl
            }}
            autoFocus={!isSecondAttempt}
          >
            Create free account
          </Button>
        </div>

        {/* Dismiss — only available on first appearance */}
        {!isSecondAttempt && (
          <button
            onClick={onDismiss}
            className="text-muted-foreground hover:text-foreground transition-colors shrink-0"
            aria-label="Dismiss signup prompt"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </motion.div>
  )
}
