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
// Sample channel data
//
// Each demoWidgetId is a permanent sample widget in production, created by rag-widget's
// seeder (`node dist/scripts/seed-demo-channels.js`, which prints these ids). A
// NEXT_PUBLIC_DEMO_WIDGET_* build arg overrides one, e.g. for another environment.
// ---------------------------------------------------------------------------

const SAMPLE_CHANNELS: SampleChannel[] = [
  {
    id: 'freecodecamp',
    name: 'freeCodeCamp.org',
    tagline: 'Learn JSON – Full Crash Course for Beginners',
    avatarInitials: 'FC',
    avatarColor: 'bg-blue-600',
    demoWidgetId: process.env.NEXT_PUBLIC_DEMO_WIDGET_FREECODECAMP || '44a71537-20e6-4135-a06b-6e0194a50aab',
    prompts: ['What is JSON?', 'What data types does JSON support?', 'How do I parse JSON in JavaScript?'],
  },
  {
    id: 'crashcourse',
    name: 'CrashCourse',
    tagline: 'Intro to Psychology — Crash Course #1',
    avatarInitials: 'CC',
    avatarColor: 'bg-purple-600',
    demoWidgetId: process.env.NEXT_PUBLIC_DEMO_WIDGET_CRASHCOURSE || 'd3ed1946-2cef-4c94-9fdd-f2743f77cabf',
    prompts: ['What is psychology?', 'Who was Sigmund Freud?', 'What is behaviorism?'],
  },
  {
    id: '3blue1brown',
    name: '3Blue1Brown',
    tagline: 'But what is a neural network?',
    avatarInitials: '3B',
    avatarColor: 'bg-amber-600',
    demoWidgetId: process.env.NEXT_PUBLIC_DEMO_WIDGET_3BLUE1BROWN || '475c93f4-2504-4f71-b042-c1c31ab1b9e8',
    prompts: ['What is a neural network?', 'What does a single neuron hold?', 'Why is the network built in layers?'],
  },
  {
    id: 'lex-fridman',
    name: 'Lex Fridman Podcast',
    tagline: 'Timeline for AGI, with Demis Hassabis',
    avatarInitials: 'LF',
    avatarColor: 'bg-green-700',
    demoWidgetId: process.env.NEXT_PUBLIC_DEMO_WIDGET_LEX_FRIDMAN || '57b0b11d-9228-4630-a86f-80716b4032c8',
    prompts: ['When does Demis Hassabis expect AGI?', 'How does Demis Hassabis define AGI?', 'What would show that a system is AGI?'],
  },
]

/** The one-click questions for a sample widget (none for a widget that is not a sample). */
export function samplePromptsFor(demoWidgetId: string): string[] {
  return SAMPLE_CHANNELS.find((c) => c.demoWidgetId === demoWidgetId)?.prompts ?? []
}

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
