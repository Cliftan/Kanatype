import { useState, useCallback, useEffect, useRef, useMemo } from 'react'
import type { TestMode, TestDuration, TypingStats, DisplayChar, WordUnit } from '../types'
import { generateWords, buildExpectedRomaji, getDailyChallengeWords, dateToSeed, getTodayString } from '../utils/words'
import { calculateWpm, calculateAccuracy } from '../utils/romaji'
import { buildDisplayChars } from '../utils/display'

const INITIAL_WORD_COUNT = 30
const LOAD_MORE_AT_REMAINING = 80 // load more when fewer than this many romaji chars left

export interface TypingEngineState {
  words: WordUnit[]
  typedInput: string
  expectedRomaji: string
  isActive: boolean
  isFinished: boolean
  timeRemaining: number | null
  timeElapsed: number
  correctChars: number
  incorrectChars: number
  mistakes: number
  displayChars: DisplayChar[]
  stats: TypingStats
}

export interface UseTypingEngineOptions {
  mode: TestMode
  duration: TestDuration
  isDaily?: boolean
  onFinish?: (stats: TypingStats) => void
  onCorrectChar?: () => void
  onIncorrectChar?: () => void
}

export function useTypingEngine({
  mode,
  duration,
  isDaily = false,
  onFinish,
  onCorrectChar,
  onIncorrectChar,
}: UseTypingEngineOptions) {
  const [words, setWords] = useState<WordUnit[]>(() =>
    isDaily ? getDailyChallengeWords() : generateWords(mode, INITIAL_WORD_COUNT),
  )
  const [typedInput, setTypedInput] = useState('')
  const [isActive, setIsActive] = useState(false)
  const [isFinished, setIsFinished] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState<number | null>(
    duration === 'practice' ? null : duration,
  )
  const [timeElapsed, setTimeElapsed] = useState(0)
  const [correctChars, setCorrectChars] = useState(0)
  const [incorrectChars, setIncorrectChars] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [lastError, setLastError] = useState(false)

  // Refs avoid stale closures when keys are pressed faster than React re-renders
  const typedInputRef = useRef('')
  const wordsRef = useRef(words)
  const isFinishedRef = useRef(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const onFinishRef = useRef(onFinish)
  const onCorrectRef = useRef(onCorrectChar)
  const onIncorrectRef = useRef(onIncorrectChar)
  const correctRef = useRef(0)
  const incorrectRef = useRef(0)
  const mistakesRef = useRef(0)
  const timeElapsedRef = useRef(0)
  const loadMoreSeedRef = useRef(1)
  const modeRef = useRef(mode)
  const durationRef = useRef(duration)
  const isDailyRef = useRef(isDaily)

  wordsRef.current = words
  modeRef.current = mode
  durationRef.current = duration
  isDailyRef.current = isDaily
  isFinishedRef.current = isFinished
  onFinishRef.current = onFinish
  onCorrectRef.current = onCorrectChar
  onIncorrectRef.current = onIncorrectChar
  correctRef.current = correctChars
  incorrectRef.current = incorrectChars
  mistakesRef.current = mistakes
  timeElapsedRef.current = timeElapsed

  const expectedRomaji = useMemo(() => buildExpectedRomaji(words), [words])
  const expectedRomajiRef = useRef(expectedRomaji)
  expectedRomajiRef.current = expectedRomaji

  const stats: TypingStats = useMemo(() => {
    const elapsed =
      duration === 'practice'
        ? timeElapsed
        : typeof duration === 'number'
          ? duration - (timeRemaining ?? duration)
          : 0
    return {
      wpm: calculateWpm(correctChars, elapsed || timeElapsed || 1),
      accuracy: calculateAccuracy(correctChars, incorrectChars),
      correctChars,
      incorrectChars,
      mistakes,
      totalChars: correctChars + incorrectChars,
      timeElapsed: elapsed || timeElapsed,
    }
  }, [correctChars, incorrectChars, mistakes, timeElapsed, timeRemaining, duration])

  const displayChars = useMemo(
    () => buildDisplayChars(words, typedInput.length, lastError),
    [words, typedInput, lastError],
  )

  const finishTest = useCallback(() => {
    if (isFinishedRef.current) return
    isFinishedRef.current = true
    setIsFinished(true)
    setIsActive(false)
    if (timerRef.current) clearInterval(timerRef.current)

    const elapsed =
      duration === 'practice'
        ? timeElapsedRef.current
        : typeof duration === 'number'
          ? duration
          : timeElapsedRef.current

    const finalStats: TypingStats = {
      wpm: calculateWpm(correctRef.current, elapsed || 1),
      accuracy: calculateAccuracy(correctRef.current, incorrectRef.current),
      correctChars: correctRef.current,
      incorrectChars: incorrectRef.current,
      mistakes: mistakesRef.current,
      totalChars: correctRef.current + incorrectRef.current,
      timeElapsed: elapsed,
    }
    onFinishRef.current?.(finalStats)
  }, [duration])

  // Timer countdown
  useEffect(() => {
    if (!isActive || isFinished || duration === 'practice') return

    timerRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev === null || prev <= 1) {
          finishTest()
          return 0
        }
        return prev - 1
      })
      setTimeElapsed((prev) => prev + 1)
    }, 1000)

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [isActive, isFinished, duration, finishTest])

  // Practice mode elapsed timer
  useEffect(() => {
    if (!isActive || isFinished || duration !== 'practice') return

    timerRef.current = setInterval(() => {
      setTimeElapsed((prev) => prev + 1)
    }, 1000)

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [isActive, isFinished, duration])

  const loadMoreWords = useCallback(() => {
    const currentMode = modeRef.current
    const currentDaily = isDailyRef.current
    setWords((prev) => {
      let newWords: WordUnit[]
      if (currentDaily) {
        const seed = dateToSeed(getTodayString()) + loadMoreSeedRef.current++
        newWords = generateWords('mixed', INITIAL_WORD_COUNT, seed)
      } else {
        newWords = generateWords(currentMode, INITIAL_WORD_COUNT)
      }
      const combined = [...prev, ...newWords]
      wordsRef.current = combined
      expectedRomajiRef.current = buildExpectedRomaji(combined)
      return combined
    })
  }, [])

  const handleInput = useCallback(
    (char: string) => {
      if (isFinishedRef.current) return

      if (!isActive) {
        setIsActive(true)
      }

      const currentInput = typedInputRef.current
      const expected = expectedRomajiRef.current
      const pos = currentInput.length

      if (pos >= expected.length) {
        loadMoreWords()
        // Retry with updated expected string after loading more words
        const updatedExpected = expectedRomajiRef.current
        if (pos < updatedExpected.length && char === updatedExpected[pos]) {
          const newInput = currentInput + char
          typedInputRef.current = newInput
          setTypedInput(newInput)
          setCorrectChars((c) => c + 1)
          setLastError(false)
          onCorrectRef.current?.()
        }
        return
      }

      if (char === expected[pos]) {
        const newInput = currentInput + char
        typedInputRef.current = newInput
        setTypedInput(newInput)
        setCorrectChars((c) => c + 1)
        setLastError(false)
        onCorrectRef.current?.()

        const remaining = expectedRomajiRef.current.length - newInput.length
        if (remaining < LOAD_MORE_AT_REMAINING) {
          loadMoreWords()
        }
      } else {
        setIncorrectChars((c) => c + 1)
        setMistakes((m) => m + 1)
        setLastError(true)
        onIncorrectRef.current?.()
      }
    },
    [isActive, loadMoreWords],
  )

  const handleBackspace = useCallback(() => {
    if (isFinishedRef.current || typedInputRef.current.length === 0) return
    const newInput = typedInputRef.current.slice(0, -1)
    typedInputRef.current = newInput
    setTypedInput(newInput)
    setCorrectChars((c) => Math.max(0, c - 1))
    setLastError(false)
  }, [])

  const restart = useCallback((options?: {
    daily?: boolean
    mode?: TestMode
    duration?: TestDuration
  }) => {
    if (timerRef.current) clearInterval(timerRef.current)
    const daily = options?.daily ?? isDailyRef.current
    const activeMode = options?.mode ?? modeRef.current
    const activeDuration = options?.duration ?? durationRef.current
    loadMoreSeedRef.current = 1
    const newWords = daily
      ? getDailyChallengeWords()
      : generateWords(activeMode, INITIAL_WORD_COUNT)
    wordsRef.current = newWords
    typedInputRef.current = ''
    expectedRomajiRef.current = buildExpectedRomaji(newWords)
    isFinishedRef.current = false
    if (options?.mode) modeRef.current = options.mode
    if (options?.duration) durationRef.current = options.duration
    if (options?.daily !== undefined) isDailyRef.current = options.daily
    setWords(newWords)
    setTypedInput('')
    setIsActive(false)
    setIsFinished(false)
    setTimeRemaining(activeDuration === 'practice' ? null : activeDuration)
    setTimeElapsed(0)
    setCorrectChars(0)
    setIncorrectChars(0)
    setMistakes(0)
    setLastError(false)
  }, [])

  return {
    words,
    typedInput,
    expectedRomaji,
    isActive,
    isFinished,
    timeRemaining,
    timeElapsed,
    correctChars,
    incorrectChars,
    mistakes,
    displayChars,
    stats,
    handleInput,
    handleBackspace,
    restart,
    finishTest,
  }
}
