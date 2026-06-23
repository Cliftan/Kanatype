import { useRef, useCallback } from 'react'

/** Web Audio API sound effects for typing feedback */
export function useSound(enabled: boolean) {
  const ctxRef = useRef<AudioContext | null>(null)

  const getContext = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext()
    }
    return ctxRef.current
  }, [])

  const playTone = useCallback(
    (frequency: number, duration: number, type: OscillatorType = 'sine') => {
      if (!enabled) return
      try {
        const ctx = getContext()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.type = type
        osc.frequency.value = frequency
        gain.gain.setValueAtTime(0.08, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)
        osc.start(ctx.currentTime)
        osc.stop(ctx.currentTime + duration)
      } catch {
        // Audio not available
      }
    },
    [enabled, getContext],
  )

  const playCorrect = useCallback(() => playTone(800, 0.05), [playTone])
  const playError = useCallback(() => playTone(200, 0.1, 'square'), [playTone])
  const playComplete = useCallback(() => {
    playTone(600, 0.1)
    setTimeout(() => playTone(800, 0.15), 100)
  }, [playTone])

  return { playCorrect, playError, playComplete }
}
