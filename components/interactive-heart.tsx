"use client"

import { useState } from "react"

export function InteractiveHeart() {
  const [clicks, setClicks] = useState(0)
  const [bursts, setBursts] = useState<{ id: number; x: number; y: number }[]>([])

  const messages = [
    "Te amo",
    "Eres especial",
    "Mi vida",
    "mi mejor amiga",
    "Te adoro",
    "la mejor del mundo mundial",
    "Eres increible",
    "la unica que me entiende",
    "mi uchiha fav",
    "eres lo mejor que me ha pasado",
  ]

  const handleClick = (e: React.MouseEvent) => {
    setClicks((prev) => prev + 1)

    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const newBurst = { id: Date.now(), x, y }
    setBursts((prev) => [...prev, newBurst])

    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== newBurst.id))
    }, 1500)
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative cursor-pointer select-none" onClick={handleClick}>
        <svg
          viewBox="0 0 24 24"
          className="w-28 h-28 sm:w-36 sm:h-36 transition-transform duration-200 active:scale-90"
          style={{
            filter: `drop-shadow(0 0 ${Math.min(clicks * 2, 30)}px hsl(var(--primary) / 0.5))`,
            transform: `scale(${1 + Math.min(clicks * 0.02, 0.3)})`,
          }}
          aria-hidden="true"
        >
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            fill="hsl(var(--primary))"
          />
        </svg>

        {/* Mini hearts burst */}
        {bursts.map((burst) => (
          <div
            key={burst.id}
            className="absolute pointer-events-none"
            style={{ left: burst.x, top: burst.y }}
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                className="absolute text-primary"
                style={{
                  fontSize: "14px",
                  animation: `float-up 1.2s ease-out forwards`,
                  transform: `rotate(${i * 60}deg) translateY(-${20 + Math.random() * 30}px)`,
                  opacity: 0,
                  animationDelay: `${i * 0.05}s`,
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="hsl(var(--primary))"
                  width="14"
                  height="14"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>

      <p className="text-sm text-muted-foreground">Toca el corazon muchas veces, cada toque es un te amo</p>

      {clicks > 0 && (
        <p
          className="font-serif text-xl sm:text-2xl text-primary animate-fade-in-up text-center"
          key={clicks}
        >
          {messages[clicks % messages.length]}
        </p>
      )}

      {clicks > 0 && (
        <div className="flex items-center gap-1 text-muted-foreground text-xs">
          <svg
            viewBox="0 0 24 24"
            fill="hsl(var(--primary))"
            width="12"
            height="12"
            aria-hidden="true"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <span>{`x${clicks}`}</span>
        </div>
      )}
    </div>
  )
}
