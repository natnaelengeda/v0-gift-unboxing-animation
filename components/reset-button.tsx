"use client"

import type React from "react"
import { useState, useCallback } from "react"

interface ResetButtonProps {
  onReset: () => void
  prefersReducedMotion?: boolean
}

export const ResetButton: React.FC<ResetButtonProps> = ({ onReset, prefersReducedMotion = false }) => {
  const [isSpinning, setIsSpinning] = useState(false)

  const handleReset = useCallback(() => {
    setIsSpinning(true)

    // Reset the spinning state after animation completes
    const timeoutDuration = prefersReducedMotion ? 0 : 600
    const timeout = setTimeout(() => {
      setIsSpinning(false)
    }, timeoutDuration)

    // Trigger the reset callback
    onReset()

    return () => clearTimeout(timeout)
  }, [onReset, prefersReducedMotion])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        handleReset()
      }
    },
    [handleReset],
  )

  return (
    <button
      onClick={handleReset}
      onKeyDown={handleKeyDown}
      aria-label="Reset gift box animation"
      className="fixed top-6 right-6 z-50 p-2 rounded-full bg-muted hover:bg-muted/80 text-foreground transition-all duration-200 hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
      style={{
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
      }}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          transform: isSpinning ? "rotate(360deg)" : "rotate(0deg)",
          transition: prefersReducedMotion ? "none" : "transform 600ms cubic-bezier(0.68, -0.55, 0.265, 1.55)",
        }}
      >
        <polyline points="23 4 23 10 17 10"></polyline>
        <path d="M20.49 15a9 9 0 1 1-2.12-9.88"></path>
      </svg>
    </button>
  )
}
