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
  const still = mode === "loop" && shouldReduceMotion === true

  // R4: the static HTML carries autoplay before hydration knows the visitor's motion setting. If the visitor asks
  // for reduced motion, stop it and reset to the poster. Hydration does not patch a mismatched attribute, so the
  // exported autoplay/loop stay on the element and must be cleared here, or load() would start it again.
  // load() is the reset: with preload="none" it fetches nothing.
  useEffect(() => {
    const video = videoRef.current
    if (!video || !still) return
    video.autoplay = false
    video.loop = false
    video.pause()
    video.load()
  }, [still])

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
          autoPlay={!still}
          loop={!still}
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
