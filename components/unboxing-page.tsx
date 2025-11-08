"use client"

import type React from "react"
import { useState, useRef, useCallback } from "react"
import { GiftBox } from "./gift-box"
import { ResetButton } from "./reset-button"

export const UnboxingPage: React.FC = () => {
  const [hasOpened, setHasOpened] = useState(false)
  const giftBoxRef = useRef<{ reset: () => void }>(null)

  const handleBoxOpen = () => {
    setHasOpened(true)
  }

  const handleReset = useCallback(() => {
    setHasOpened(false)
    giftBoxRef.current?.reset()
  }, [])

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800 p-4">
      <ResetButton onReset={handleReset} />

      <div className="max-w-4xl w-full flex flex-col items-center justify-center gap-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground text-balance">Unbox Your Gift</h1>
          <p className="text-lg text-muted-foreground text-balance">
            An interactive experience with smooth animations and accessibility
          </p>
        </div>

        {/* Gift Box Component */}
        <div className="w-full flex items-center justify-center py-12">
          <GiftBox ref={giftBoxRef} onOpen={handleBoxOpen} />
        </div>

        {/* Additional info */}
        <div className="text-center text-sm text-muted-foreground">
          {!hasOpened ? (
            <p>This experience respects your motion preferences.</p>
          ) : (
            <p>Share the joy with someone special!</p>
          )}
        </div>
      </div>
    </main>
  )
}
