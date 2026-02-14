"use client"

import { useState } from "react"
import { Heart } from "lucide-react"

export function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false)

  const handleClick = () => {
    // Si se abre la carta, reproducir música a través del elemento de audio de la página
    if (!isOpen) {
      const audio = document.querySelector('audio') as HTMLAudioElement
      if (audio) {
        audio.play().catch(() => console.log('Error al reproducir audio'))
        // Trigger el click del botón de música para actualizar el estado
        const musicButton = document.querySelector('button[aria-label*="Reproducir"]') as HTMLButtonElement
        if (musicButton) {
          musicButton.click()
        }
      }
    }
    setIsOpen(!isOpen)
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <button
        onClick={handleClick}
        className="group relative"
        aria-label={isOpen ? "Cerrar carta" : "Abrir carta de amor"}
      >
        {/* Envelope */}
        <div
          className={`relative w-64 h-44 sm:w-80 sm:h-52 bg-secondary rounded-lg shadow-xl transition-all duration-700 ${
            isOpen ? "scale-95 opacity-70" : "hover:scale-105"
          }`}
        >
          {/* Flap */}
          <div
            className={`absolute inset-x-0 top-0 h-1/2 bg-card rounded-t-lg transition-transform duration-700 origin-top ${
              isOpen ? "[transform:rotateX(180deg)]" : ""
            }`}
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            }}
          />
          {/* Heart seal */}
          <div className="absolute inset-0 flex items-center justify-center">
            <Heart
              className={`h-10 w-10 text-primary fill-primary transition-all duration-500 ${
                isOpen ? "scale-0 opacity-0" : "animate-pulse-heart"
              }`}
            />
          </div>
          {/* Click hint */}
          {!isOpen && (
            <p className="absolute bottom-3 inset-x-0 text-center text-xs text-muted-foreground">
              Toca para abrir
            </p>
          )}
        </div>
      </button>

      {/* Letter content */}
      <div
        className={`transition-all duration-700 overflow-hidden ${
          isOpen
            ? "max-h-[500px] opacity-100 translate-y-0"
            : "max-h-0 opacity-0 translate-y-8"
        }`}
      >
        <div className="bg-card rounded-2xl p-6 sm:p-8 shadow-2xl max-w-md mx-auto border border-border">
          <div className="space-y-4 text-center">
            <Heart className="h-8 w-8 text-primary fill-primary mx-auto animate-pulse-heart" />
            <p className="font-serif text-xl sm:text-2xl text-foreground leading-relaxed">
              cada momento contigo es un regalo.
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed">
             eres una de las personas que mas amo, la persona con la que siempre puedo contar, hablar y reirme te amo como nadie nunca te amara eres mi uchiha fav
            </p>
            <div className="pt-2">
              <p className="font-serif text-lg text-primary italic">
                Con todo mi amor
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
