"use client"

import { useState, useEffect, useRef } from "react"
import { Volume2, VolumeX } from "lucide-react"

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = 0.5
    audio.loop = true

    const handleFirstInteraction = () => {
      if (audio.paused) {
        audio.play().then(() => setIsPlaying(true)).catch(() => {})
      }
    }

    window.addEventListener("click", handleFirstInteraction, { once: true })
    window.addEventListener("touchstart", handleFirstInteraction, { once: true })
    window.addEventListener("keydown", handleFirstInteraction, { once: true })

    return () => {
      window.removeEventListener("click", handleFirstInteraction)
      window.removeEventListener("touchstart", handleFirstInteraction)
      window.removeEventListener("keydown", handleFirstInteraction)
    }
  }, [])

  const toggleMusic = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {})
    }
  }

  return (
    <>
      <audio ref={audioRef} src="/music/background.mp3.mp3" preload="auto" />
      <button
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-primary-foreground shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
        aria-label={isPlaying ? "Silenciar musica" : "Reproducir musica"}
      >
        {isPlaying ? (
          <>
            <Volume2 className="h-5 w-5" />
            <span className="text-sm font-medium hidden sm:inline">Sonando</span>
            <span className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="inline-block w-0.5 bg-primary-foreground rounded-full"
                  style={{
                    height: "12px",
                    animation: `pulse-heart 0.8s ease-in-out ${i * 0.2}s infinite`,
                  }}
                />
              ))}
            </span>
          </>
        ) : (
          <>
            <VolumeX className="h-5 w-5" />
            <span className="text-sm font-medium hidden sm:inline">Reproducir</span>
          </>
        )}
      </button>
    </>
  )
}
