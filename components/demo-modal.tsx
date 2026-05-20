"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { SampleChannelCard, type SampleChannel } from "@/components/sample-channel-card"

// ---------------------------------------------------------------------------
// Sample channel data (pre-processed by seed-demo-channels.ts)
//
// demoWidgetId values are populated at runtime from the seeded demo widgets.
// In development without a seeded DB, these will be placeholder values that
// gracefully fail (widget init will error, which is non-fatal).
//
// In production / SIT, replace these IDs with the actual widget UUIDs produced
// by running `npx ts-node scripts/seed-demo-channels.ts`.
// ---------------------------------------------------------------------------

const SAMPLE_CHANNELS: SampleChannel[] = [
  {
    id: 'freecodecamp',
    name: 'freeCodeCamp.org',
    tagline: 'Learn Python – Full Course for Beginners',
    avatarInitials: 'FC',
    avatarColor: 'bg-blue-600',
    demoWidgetId: process.env.NEXT_PUBLIC_DEMO_WIDGET_FREECODECAMP || 'demo-freecodecamp',
  },
  {
    id: 'crashcourse',
    name: 'CrashCourse',
    tagline: 'Intro to Psychology — Crash Course #1',
    avatarInitials: 'CC',
    avatarColor: 'bg-purple-600',
    demoWidgetId: process.env.NEXT_PUBLIC_DEMO_WIDGET_CRASHCOURSE || 'demo-crashcourse',
  },
  {
    id: '3blue1brown',
    name: '3Blue1Brown',
    tagline: 'But what is a neural network?',
    avatarInitials: '3B',
    avatarColor: 'bg-amber-600',
    demoWidgetId: process.env.NEXT_PUBLIC_DEMO_WIDGET_3BLUE1BROWN || 'demo-3blue1brown',
  },
  {
    id: 'lex-fridman',
    name: 'Lex Fridman Podcast',
    tagline: 'Long-form AI & science conversations',
    avatarInitials: 'LF',
    avatarColor: 'bg-green-700',
    demoWidgetId: process.env.NEXT_PUBLIC_DEMO_WIDGET_LEX_FRIDMAN || 'demo-lex-fridman',
  },
]

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

interface DemoModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Called when a channel card is selected — parent transitions to chat panel */
  onChannelSelected: (demoWidgetId: string, channelName: string) => void
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

/**
 * DemoModal (Surface 1B)
 *
 * shadcn Dialog containing the sample-channel selector grid.
 * On card click: calls onChannelSelected and closes the modal.
 * Focus trap + aria-modal provided by Radix Dialog automatically.
 */
export function DemoModal({ open, onOpenChange, onChannelSelected }: DemoModalProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const handleSelect = (demoWidgetId: string, channelName: string) => {
    setSelectedId(demoWidgetId)
    onChannelSelected(demoWidgetId, channelName)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-lg"
        aria-label="Sample channel selector"
      >
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            Chat with a real channel
          </DialogTitle>
          <DialogDescription className="text-base text-muted-foreground">
            Pick a topic — no account needed.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
          {SAMPLE_CHANNELS.map((channel) => (
            <SampleChannelCard
              key={channel.id}
              channel={channel}
              isSelected={selectedId === channel.demoWidgetId}
              onSelect={handleSelect}
            />
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
