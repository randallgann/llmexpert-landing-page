"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2 } from "lucide-react"
import { useDemo } from "@/hooks/use-demo"

// ---------------------------------------------------------------------------
// Validation helpers
// ---------------------------------------------------------------------------

function isYouTubeUrl(url: string): boolean {
  try {
    const parsed = new URL(url)
    return (
      parsed.hostname === 'youtube.com' ||
      parsed.hostname === 'www.youtube.com' ||
      parsed.hostname === 'youtu.be'
    )
  } catch {
    return false
  }
}

function validateUrl(value: string): string | null {
  if (!value.trim()) {
    return 'Paste a YouTube URL to continue.'
  }
  if (!isYouTubeUrl(value.trim())) {
    return "That doesn't look like a YouTube URL. Try youtube.com/watch?v=..."
  }
  return null
}

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface PasteUrlFormProps {
  /** Called when the demo API returns a valid demoWidgetId */
  onReady: (demoWidgetId: string, youtubeUrl: string) => void
  /** Called when the no-captions error is returned */
  onNoCaptions: () => void
  /** Called when rate-limited */
  onRateLimited: () => void
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

/**
 * PasteURLForm (Surface 1C)
 *
 * Section id="paste-demo" — below Hero, above How It Works.
 * Renders a URL input + "Start demo" button, calls the demo API via useDemo(),
 * and delegates state transitions to the parent via callbacks.
 */
export function PasteUrlForm({ onReady, onNoCaptions, onRateLimited }: PasteUrlFormProps) {
  const shouldReduceMotion = useReducedMotion()
  const { step, startDemo } = useDemo()
  const [url, setUrl] = useState('')
  const [validationError, setValidationError] = useState<string | null>(null)

  const isLoading = step === 'loading'

  const handleBlur = () => {
    if (url) {
      setValidationError(validateUrl(url))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const error = validateUrl(url)
    setValidationError(error)
    if (error) return

    await startDemo(url.trim())

    // Delegate result handling via callbacks after startDemo resolves
    // (useDemo state updates are async; read from the hook's step via effect or
    //  inline — here we re-call startDemo and check the returned state via a
    //  wrapper approach using internal bookkeeping)
  }

  // We track result inline by wrapping startDemo ourselves
  const handleSubmitInline = async (e: React.FormEvent) => {
    e.preventDefault()
    const error = validateUrl(url)
    setValidationError(error)
    if (error) return

    setValidationError(null)

    try {
      const apiUrl = getApiUrl()
      const res = await fetch(`${apiUrl}/v1/demo/paste-url`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ youtubeUrl: url.trim() }),
      })

      if (res.status === 422) {
        onNoCaptions()
        return
      }
      if (res.status === 429) {
        onRateLimited()
        return
      }
      if (!res.ok) {
        setValidationError('Something went wrong. Please try again.')
        return
      }

      const body = await res.json() as { status: string; data: { demoWidgetId: string } }
      onReady(body.data.demoWidgetId, url.trim())
    } catch {
      setValidationError('Could not reach the server. Please try again.')
    }
  }

  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  }

  return (
    <section id="paste-demo" className="relative py-16 sm:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-display mb-3">
            See it work with any YouTube video
          </h2>
          <p className="text-base text-muted-foreground max-w-xl mx-auto">
            Paste a YouTube URL — we&apos;ll index the captions and have a demo ready in under 90 seconds.
          </p>
        </motion.div>

        <motion.form
          initial={shouldReduceMotion ? {} : fadeUp.initial}
          whileInView={fadeUp.animate}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmitInline}
          noValidate
          className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto"
        >
          <div className="flex-1">
            <Input
              type="url"
              placeholder="https://www.youtube.com/watch?v=..."
              value={url}
              onChange={(e) => {
                setUrl(e.target.value)
                if (validationError) setValidationError(null)
              }}
              onBlur={handleBlur}
              disabled={isLoading}
              className="w-full"
              aria-label="YouTube URL"
              aria-describedby={validationError ? "paste-url-error" : undefined}
              aria-invalid={validationError ? true : undefined}
            />
            {validationError && (
              <p id="paste-url-error" className="mt-1.5 text-sm text-destructive" role="alert">
                {validationError}
              </p>
            )}
          </div>

          <Button
            type="submit"
            variant="default"
            size="lg"
            rounded="full"
            disabled={isLoading}
            className="gap-2 shrink-0"
          >
            {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            Start demo
          </Button>
        </motion.form>

        <motion.p
          initial={shouldReduceMotion ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-3 text-center text-sm text-muted-foreground"
        >
          Works with any YouTube video that has auto-generated captions.
        </motion.p>
      </div>
    </section>
  )
}

// ---------------------------------------------------------------------------
// Local getApiUrl (mirrors use-config.ts — keeps this component self-contained)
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
