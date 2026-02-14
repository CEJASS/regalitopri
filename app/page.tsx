"use client"

import { useState, useEffect } from "react"
import { FloatingHearts } from "@/components/floating-hearts"
import { Sparkles } from "@/components/sparkles"
import { MusicPlayer } from "@/components/music-player"
import { LoveLetter } from "@/components/love-letter"
import { InteractiveHeart } from "@/components/interactive-heart"
import { ChevronDown } from "lucide-react"

export default function ValentinePage() {
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <FloatingHearts />
      <Sparkles />
      <MusicPlayer />

      {/* Hero Section */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <div
          className={`space-y-6 transition-all duration-1000 ${
            showContent
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          {/* Decorative top heart */}
          <div className="flex justify-center">
            <svg
              viewBox="0 0 24 24"
              className="w-12 h-12 sm:w-16 sm:h-16 animate-pulse-heart"
              fill="hsl(var(--primary))"
              aria-hidden="true"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>

          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl text-foreground text-balance leading-tight">
            Feliz San
            <br />
            <span className="text-primary">Valentin</span>
          </h1>

          <p
            className={`text-muted-foreground text-lg sm:text-xl max-w-md mx-auto leading-relaxed transition-all duration-1000 delay-500 ${
              showContent
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            Hoy celebramos el amor que nos une y nos hace mejores cada dia
          </p>

          <div
            className={`transition-all duration-1000 delay-1000 ${
              showContent ? "opacity-100" : "opacity-0"
            }`}
          >
            <a
              href="#carta"
              className="inline-flex items-center gap-2 text-primary text-sm hover:gap-3 transition-all duration-300"
            >
              Descubre mas
              <ChevronDown className="h-4 w-4 animate-bounce" />
            </a>
          </div>
        </div>
      </section>

      {/* Love Letter Section */}
      <section
        id="carta"
        className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-20"
      >
        <div className="space-y-8 text-center">
          <h2 className="font-serif text-3xl sm:text-5xl text-foreground text-balance animate-fade-in-up">
            Una carta para ti
          </h2>
          <p
            className="text-muted-foreground max-w-sm mx-auto animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            te amo, este es mi regalo para ti
          </p>
          <LoveLetter />
        </div>
      </section>

      {/* Interactive Section */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-20">
        <div className="space-y-8 text-center">
          <h2 className="font-serif text-3xl sm:text-5xl text-foreground text-balance animate-fade-in-up">
            dale click al corazon y mira que pasa
          </h2>
          <InteractiveHeart />
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 text-center">
        <div className="space-y-3">
          <div className="flex items-center justify-center gap-2">
            <div className="h-px w-12 bg-border" />
            <svg
              viewBox="0 0 24 24"
              fill="hsl(var(--primary))"
              width="16"
              height="16"
              aria-hidden="true"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <div className="h-px w-12 bg-border" />
          </div>
          <p className="text-sm text-muted-foreground">
            Hecho con amor, para mi mejor amiga
          </p>
          <p className="text-xs text-muted-foreground/60">
            by el mejor de la historia 
          </p>
        </div>
      </footer>
    </main>
  )
}
