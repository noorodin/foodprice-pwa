"use client"
import { useEffect, useState, useCallback } from "react"

export function useCountdown(initialSeconds: number = 120) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds)
  const [isActive, setIsActive] = useState(true)

  useEffect(() => {
    if (!isActive || secondsLeft <= 0) return

    const interval = setInterval(() => {
      setSecondsLeft((prev) => prev - 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [isActive, secondsLeft])

  const reset = useCallback(
    (newSeconds?: number) => {
      setSecondsLeft(newSeconds ?? initialSeconds)
      setIsActive(true)
    },
    [initialSeconds]
  )

  const minutes = Math.floor(secondsLeft / 60)
  const seconds = secondsLeft % 60
  const formattedTime = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`

  return {
    secondsLeft,
    formattedTime,
    isFinished: secondsLeft === 0,
    reset,
  }
}
