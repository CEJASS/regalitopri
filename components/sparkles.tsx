"use client"

import { useEffect, useState } from "react"

interface Sparkle {
  id: number
  top: number
  left: number
  size: number
  delay: number
}

export function Sparkles() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([])

  useEffect(() => {
    const items: Sparkle[] = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 8 + 4,
      delay: Math.random() * 4,
    }))
    setSparkles(items)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="absolute animate-sparkle"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            animationDelay: `${s.delay}s`,
          }}
        >
          <svg
            width={s.size}
            height={s.size}
            viewBox="0 0 24 24"
            fill="hsl(var(--accent))"
            aria-hidden="true"
          >
            <path d="M12 0l3.09 8.26L24 9.27l-6.91 5.56L19.18 24 12 18.9 4.82 24l2.09-9.17L0 9.27l8.91-1.01z" />
          </svg>
        </div>
      ))}
    </div>
  )
}
