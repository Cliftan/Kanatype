export type TestMode = 'hiragana' | 'katakana' | 'mixed' | 'character' | 'vocabulary'

export type TestDuration = 15 | 30 | 60 | 120 | 'practice'

export type Page = 'test' | 'chart' | 'history' | 'shortcuts'

export interface KanaSegment {
  kana: string
  romaji: string
}

export interface WordUnit {
  display: string
  segments: KanaSegment[]
  romaji: string
}

export interface TypingStats {
  wpm: number
  accuracy: number
  correctChars: number
  incorrectChars: number
  mistakes: number
  totalChars: number
  timeElapsed: number
}

export interface TestResult {
  id: string
  date: string
  mode: TestMode
  duration: TestDuration
  wpm: number
  accuracy: number
  mistakes: number
  totalChars: number
  isDaily?: boolean
}

export interface AppSettings {
  mode: TestMode
  duration: TestDuration
  soundEnabled: boolean
}

export interface ProgressData {
  totalTests: number
  totalChars: number
  totalTimeSeconds: number
  streakDays: number
  lastPlayedDate: string
}

export interface DailyChallengeState {
  date: string
  completed: boolean
  wpm?: number
  accuracy?: number
}

export interface StorageData {
  settings: AppSettings
  results: TestResult[]
  personalBests: Record<string, number>
  dailyChallenge: DailyChallengeState
  progress: ProgressData
}

export type CharStatus = 'pending' | 'correct' | 'incorrect' | 'current'

export interface DisplayChar {
  char: string
  status: CharStatus
  isSpace?: boolean
}
