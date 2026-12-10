"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface SampleChannel {
  /** Unique key for this channel */
  id: string
  /** Display name */
  name: string
  /** Short use-case tagline */
  tagline: string
  /** Avatar initials (1-2 chars) rendered as a coloured circle */
  avatarInitials: string
  /** Tailwind bg color class for the avatar */
  avatarColor: string
  /** Pre-processed demo widget ID (from seed script) */
  demoWidgetId: string
  /** Questions this channel's sample video answers, offered as one-click prompts */
  prompts?: string[]
}

interface SampleChannelCardProps {
  channel: SampleChannel
  isSelected: boolean
  onSelect: (demoWidgetId: string, channelName: string) => void
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

/**
 * SampleChannelCard (Surface 1B)
 *
 * Presentational card: avatar/name/tagline + "Chat now" Button.
 * Selected state: border-primary/50 bg-primary/5.
 */
export function SampleChannelCard({ channel, isSelected, onSelect }: SampleChannelCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.15 }}
      className={`
        bg-card/50 border rounded-xl p-4 cursor-pointer transition-colors
        ${isSelected
          ? 'border-primary/50 bg-primary/5'
          : 'border-border hover:border-border/80'
        }
      `}
      onClick={() => onSelect(channel.demoWidgetId, channel.name)}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(channel.demoWidgetId, channel.name)
        }
      }}
    >
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-semibold text-white ${channel.avatarColor}`}
          aria-hidden="true"
        >
          {channel.avatarInitials}
        </div>

        {/* Name + tagline */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-foreground truncate">{channel.name}</p>
          <p className="text-xs text-muted-foreground truncate">{channel.tagline}</p>
        </div>

        {/* CTA */}
        <Button
          variant="secondary"
          size="sm"
          rounded="full"
          onClick={(e) => {
            e.stopPropagation()
            onSelect(channel.demoWidgetId, channel.name)
          }}
          aria-label={`Chat now with ${channel.name}`}
        >
          Chat now
        </Button>
      </div>
    </motion.div>
  )
}
