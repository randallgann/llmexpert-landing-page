"use client"

import { useState, useEffect } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { Loader2, Check, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type ProgressStep = 'fetching' | 'indexing' | 'ready'

interface StepConfig {
  id: ProgressStep
  label: string
  progressValue: number
}

const STEPS: StepConfig[] = [
  { id: 'fetching', label: 'Fetching captions…',   progressValue: 33  },
  { id: 'indexing', label: 'Indexing your video…', progressValue: 66  },
  { id: 'ready',    label: 'Almost ready…',         progressValue: 100 },
]

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface DemoProgressCardProps {
  demoWidgetId: string
  /** Called once the widget config endpoint signals the widget is ready */
  onReady: (demoWidgetId: string) => void
  /** Called when "no captions" error forces reset to paste form */
  onReset: () => void
  /** Called when user chooses "pick a sample channel" on the error card */
  onPickSample: () => void
}

// ---------------------------------------------------------------------------
// API URL helper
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

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

/**
 * DemoProgressCard (Surface 1D)
 *
 * Shows a 3-step staged progress indicator while the demo processes.
 * Polls GET /api/v1/widget/:demoWidgetId/config every 2s until
 * kernelStatus === 'created', then calls onReady.
 * Shows no-captions error state if the widget config returns 422.
 */
export function DemoProgressCard({
  demoWidgetId,
  onReady,
  onReset,
  onPickSample,
}: DemoProgressCardProps) {
  const shouldReduceMotion = useReducedMotion()
  const [currentStep, setCurrentStep] = useState<ProgressStep>('fetching')
  const [completedSteps, setCompletedSteps] = useState<Set<ProgressStep>>(new Set())
  const [progressValue, setProgressValue] = useState(0)
  const [isError, setIsError] = useState(false)

  // Advance through steps on a timer to create the staged UX
  useEffect(() => {
    const step1Timer = setTimeout(() => {
      setCompletedSteps(prev => new Set([...prev, 'fetching']))
      setCurrentStep('indexing')
      setProgressValue(33)
    }, 3000)

    const step2Timer = setTimeout(() => {
      setCompletedSteps(prev => new Set([...prev, 'indexing']))
      setCurrentStep('ready')
      setProgressValue(66)
    }, 6000)

    return () => {
      clearTimeout(step1Timer)
      clearTimeout(step2Timer)
    }
  }, [])

  // Poll widget config until kernelStatus === 'created'
  useEffect(() => {
    const apiUrl = getApiUrl()
    let stopped = false

    const poll = setInterval(async () => {
      try {
        const res = await fetch(`${apiUrl}/v1/widget/${demoWidgetId}/config`)

        if (res.status === 422 || res.status === 404) {
          clearInterval(poll)
          if (!stopped) setIsError(true)
          return
        }

        if (res.ok) {
          const data = await res.json() as { data?: { kernelStatus?: string } }
          const kernelStatus = data?.data?.kernelStatus
          if (kernelStatus === 'created') {
            clearInterval(poll)
            if (!stopped) {
              setCompletedSteps(new Set<ProgressStep>(['fetching', 'indexing', 'ready']))
              setProgressValue(100)
              // Brief pause so user sees 100% before transition
              setTimeout(() => {
                if (!stopped) onReady(demoWidgetId)
              }, 500)
            }
          }
        }
      } catch {
        // Network error — keep polling; don't error out
      }
    }, 2000)

    return () => {
      stopped = true
      clearInterval(poll)
    }
  }, [demoWidgetId, onReady])

  const fadeIn = {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
  }

  // -------------------------------------------------------------------------
  // No-captions error card
  // -------------------------------------------------------------------------
  if (isError) {
    return (
      <motion.div
        initial={shouldReduceMotion ? {} : fadeIn.initial}
        animate={fadeIn.animate}
        transition={{ duration: 0.4 }}
        className="max-w-xl mx-auto px-4 sm:px-6"
      >
        <div className="bg-card border border-border rounded-2xl p-6 text-center">
          <AlertCircle className="text-destructive w-8 h-8 mx-auto mb-3" />
          <h3 className="text-xl font-semibold mb-2">This video isn&apos;t demo-able</h3>
          <p className="text-base text-muted-foreground mb-6">
            Auto-generated captions aren&apos;t available for this video. Try a different one, or pick a sample channel below.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              variant="outline"
              size="lg"
              rounded="full"
              onClick={onReset}
            >
              Try another URL
            </Button>
            <button
              onClick={onPickSample}
              className="text-sm text-primary hover:underline self-center"
            >
              Or pick a sample channel
            </button>
          </div>
        </div>
      </motion.div>
    )
  }

  // -------------------------------------------------------------------------
  // Progress card
  // -------------------------------------------------------------------------
  return (
    <motion.div
      initial={shouldReduceMotion ? {} : fadeIn.initial}
      animate={fadeIn.animate}
      transition={{ duration: 0.4 }}
      className="max-w-xl mx-auto px-4 sm:px-6"
    >
      <div className="bg-card border border-border rounded-2xl p-6">
        <div className="space-y-3 mb-4">
          {STEPS.map((step) => {
            const isComplete = completedSteps.has(step.id)
            const isActive = currentStep === step.id && !isComplete

            return (
              <div
                key={step.id}
                className="flex items-center gap-3"
                style={{ height: '40px' }}
              >
                <div className="w-4 h-4 flex items-center justify-center shrink-0">
                  {isActive && (
                    <Loader2 className="w-4 h-4 animate-spin text-primary" />
                  )}
                  {isComplete && (
                    <Check className="w-4 h-4 text-primary" />
                  )}
                </div>
                <span
                  className={
                    isActive || isComplete
                      ? 'text-foreground text-sm'
                      : 'text-muted-foreground text-sm'
                  }
                >
                  {step.label}
                </span>
              </div>
            )
          })}
        </div>

        <Progress
          value={progressValue}
          className="transition-all duration-700 mb-3"
        />

        <p className="text-sm text-muted-foreground">
          This usually takes under 90 seconds.
        </p>
      </div>
    </motion.div>
  )
}
