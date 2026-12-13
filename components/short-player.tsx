"use client"

import { useEffect, useRef } from "react"
import { useReducedMotion } from "framer-motion"
import { Play } from "lucide-react"
import { Button } from "@/components/ui/button"

// LEARN_LANDING_VIDEOS §1.2 R3-R5: one 9:16 player for the walkthrough shorts, self-hosted under /learn/.
// The shorts carry burned-in captions, so there is no <track> (R9).
type ShortPlayerProps = {
  src: string
  poster: string
  title: string
  mode: "loop" | "click"
  active?: boolean
  onActivate?: () => void
  onEnded?: () => void
}

export function ShortPlayer({ src, poster, title, mode, active = false, onActivate, onEnded }: ShortPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const shouldReduceMotion = useReducedMotion()

  // R4b: no autoplay or loop in the markup, so a visitor who asks for reduced motion downloads no mp4 at all
  // (preload="none" and the poster only). Only when the motion setting is known and is exactly false does the
  // hero start, muted, from here. null (not yet known, the server render) and true do nothing.
  useEffect(() => {
    const video = videoRef.current
    if (!video || mode !== "loop" || shouldReduceMotion !== false) return
    video.loop = true
    video.play().catch(() => {
      // A refused autoplay leaves the poster, which is the reduced-motion view anyway.
    })
  }, [mode, shouldReduceMotion])

  // R5: the card owns which slug plays. Becoming active plays with sound (still inside the click's user activation);
  // losing it pauses and resets to the poster. currentTime = 0 alone would leave the first frame showing, so load().
  useEffect(() => {
    const video = videoRef.current
    if (!video || mode !== "click") return
    if (active) {
      video.muted = false
      video.play().catch(() => {
        // A refused play() leaves the native controls on screen, so the visitor can start it there.
      })
    } else if (video.currentTime > 0 || !video.paused) {
      video.pause()
      video.load()
    }
  }, [active, mode])

  const frame = "relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-border bg-card/50"

  if (mode === "loop") {
    return (
      <div className={frame}>
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src={src}
          poster={poster}
          aria-label={title}
          preload="none"
          playsInline
          muted
        />
      </div>
    )
  }

  return (
    <div className={frame}>
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        src={src}
        poster={poster}
        aria-label={title}
        preload="none"
        playsInline
        controls={active}
        onEnded={onEnded}
      />
      {!active && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Button
            type="button"
            size="icon"
            rounded="full"
            className="size-14 shadow-lg"
            aria-label={`Play ${title}`}
            onClick={onActivate}
          >
            <Play className="h-6 w-6 fill-current" aria-hidden="true" />
          </Button>
        </div>
      )}
    </div>
  )
}
