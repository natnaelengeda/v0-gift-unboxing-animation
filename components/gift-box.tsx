"use client"

import type React from "react"
import { useState, useCallback, useEffect, useRef } from "react"
import confetti from "canvas-confetti"

interface GiftBoxProps {
  onOpen?: () => void
  disableSound?: boolean
  prefersReducedMotion?: boolean
}

export const GiftBox: React.FC<GiftBoxProps> = ({
  onOpen,
  disableSound = false,
  prefersReducedMotion: initialPrefersReducedMotion,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(initialPrefersReducedMotion ?? false)
  const boxRef = useRef<HTMLDivElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)

  // Check for prefers-reduced-motion on mount
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setPrefersReducedMotion(mediaQuery.matches)

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches)
    }

    mediaQuery.addEventListener("change", handleChange)
    return () => mediaQuery.removeEventListener("change", handleChange)
  }, [])

  const triggerConfetti = useCallback(() => {
    if (prefersReducedMotion) return

    // First burst - main celebration
    confetti({
      particleCount: 150,
      spread: 60,
      origin: { x: 0.5, y: 0.6 },
      velocity: 45,
      angle: 90,
      tilt: true,
      decay: 0.9,
    })

    // Second burst - side explosions
    setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 120,
        origin: { x: 0.3, y: 0.5 },
        velocity: 40,
        angle: 45,
        gravity: 0.8,
      })
    }, 100)

    // Third burst - other side
    setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 120,
        origin: { x: 0.7, y: 0.5 },
        velocity: 40,
        angle: 135,
        gravity: 0.8,
      })
    }, 150)

    // Fourth burst - finale with slower particles
    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { x: 0.5, y: 0.3 },
        velocity: 30,
        angle: 90,
        gravity: 0.6,
        decay: 0.85,
      })
    }, 300)

    // Fifth burst - upward particles
    setTimeout(() => {
      confetti({
        particleCount: 50,
        spread: 180,
        origin: { x: 0.5, y: 0.8 },
        velocity: 50,
        angle: 0,
        gravity: 1.2,
      })
    }, 450)
  }, [prefersReducedMotion])

  const playSound = useCallback(() => {
    if (disableSound || prefersReducedMotion || !audioRef.current) return
    audioRef.current.currentTime = 0
    audioRef.current.play().catch(() => {
      // Silently catch audio play errors (common in some browsers)
    })
  }, [disableSound, prefersReducedMotion])

  const handleBoxClick = useCallback(() => {
    if (isOpen) return

    setIsOpen(true)
    playSound()
    triggerConfetti()
    onOpen?.()
  }, [isOpen, playSound, triggerConfetti, onOpen])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if ((e.key === "Enter" || e.key === " ") && !isOpen) {
        e.preventDefault()
        handleBoxClick()
      }
    },
    [isOpen, handleBoxClick],
  )

  const reset = useCallback(() => {
    setIsOpen(false)
  }, [])

  useEffect(() => {
    if (boxRef.current) {
      ;(boxRef.current as any).reset = reset
    }
  }, [reset])

  const animationDuration = prefersReducedMotion ? "0ms" : "1200ms"
  const transitionDuration = prefersReducedMotion ? "0ms" : "800ms"

  return (
    <div className="flex flex-col items-center justify-center gap-6 w-full">
      {/* Hidden audio element for open sound */}
      <audio
        ref={audioRef}
        src="data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAAB9AAACABAAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj=="
        preload="auto"
        aria-hidden="true"
      />

      {/* Gift box */}
      <div
        ref={boxRef}
        onClick={handleBoxClick}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-pressed={isOpen}
        aria-label={isOpen ? "Gift box opened" : "Click to open gift box"}
        className={`relative cursor-pointer transition-transform ${
          !prefersReducedMotion ? "hover:scale-105 active:scale-95" : ""
        }`}
        style={{
          perspective: "1000px",
        }}
      >
        {/* Box container with 3D effect */}
        <div
          className="relative w-64 h-64"
          style={{
            transformStyle: "preserve-3d",
            transform: isOpen ? "rotateY(0deg)" : "rotateY(0deg)",
            transition: `all ${transitionDuration} cubic-bezier(0.68, -0.55, 0.265, 1.55)`,
          }}
        >
          {/* Lid */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-red-500 to-red-700 rounded-lg shadow-xl"
            style={{
              transform: isOpen
                ? prefersReducedMotion
                  ? "rotateX(-90deg) translateY(-32px)"
                  : "rotateX(-90deg) translateY(-32px)"
                : "rotateX(0deg)",
              transformOrigin: "bottom center",
              transformStyle: "preserve-3d",
              transition: `transform ${transitionDuration} cubic-bezier(0.68, -0.55, 0.265, 1.55)`,
            }}
            aria-hidden="true"
          >
            {/* Gold ribbon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-8 bg-gradient-to-r from-yellow-300 to-yellow-400 flex items-center justify-center">
                <div className="w-full h-2 bg-yellow-500" />
              </div>
            </div>
            {/* Bow */}
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 flex gap-2">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-400 shadow-lg transform -skew-y-12" />
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-400 shadow-lg transform skew-y-12" />
            </div>
          </div>

          {/* Box body */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-red-600 to-red-800 rounded-lg shadow-2xl border-4 border-red-700"
            style={{
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
            }}
            aria-hidden="true"
          >
            {/* Side panels for 3D effect */}
            <div className="absolute inset-0 overflow-hidden rounded-lg">
              <div className="absolute top-0 left-0 w-full h-1 bg-red-400 opacity-50" />
              <div className="absolute bottom-0 right-0 w-1 h-full bg-red-900 opacity-50" />
            </div>
          </div>

          {/* Revealed content */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 opacity-0"
            style={{
              opacity: isOpen ? 1 : 0,
              transition: `opacity ${transitionDuration} ease-in-out`,
              transitionDelay: isOpen ? "400ms" : "0ms",
            }}
            aria-live="polite"
          >
            <div className="text-6xl">🎁</div>
            <p className="text-center text-lg font-bold text-foreground">Something special!</p>
          </div>
        </div>
      </div>

      {/* Instruction text */}
      <div
        className="text-center text-muted-foreground transition-opacity"
        style={{
          opacity: isOpen ? 0 : 1,
          transition: `opacity ${transitionDuration} ease-in-out`,
          pointerEvents: isOpen ? "none" : "auto",
        }}
        aria-hidden={isOpen}
      >
        <p className="text-sm md:text-base">
          <span className="hidden md:inline">Click or press Enter to open the gift</span>
          <span className="md:hidden">Tap to open the gift</span>
        </p>
      </div>

      {/* Message after opening */}
      {isOpen && (
        <div
          className="text-center text-lg font-semibold text-foreground animate-pulse"
          style={{
            animation: prefersReducedMotion ? "none" : "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
          }}
          role="status"
          aria-live="assertive"
        >
          🎉 Thank you! 🎉
        </div>
      )}
    </div>
  )
}
