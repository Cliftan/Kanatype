import type {
  AppSettings,
  StorageData,
  TestResult,
  ProgressData,
  DailyChallengeState,
  TestMode,
  TestDuration,
} from '../types'
import { getBestKey, getTodayString } from './words'

const STORAGE_KEY = 'kanatype-data'

const DEFAULT_SETTINGS: AppSettings = {
  mode: 'hiragana',
  duration: 30,
  soundEnabled: true,
}

const DEFAULT_PROGRESS: ProgressData = {
  totalTests: 0,
  totalChars: 0,
  totalTimeSeconds: 0,
  streakDays: 0,
  lastPlayedDate: '',
}

const DEFAULT_DAILY: DailyChallengeState = {
  date: '',
  completed: false,
}

function getDefaultData(): StorageData {
  return {
    settings: { ...DEFAULT_SETTINGS },
    results: [],
    personalBests: {},
    dailyChallenge: { ...DEFAULT_DAILY },
    progress: { ...DEFAULT_PROGRESS },
  }
}

export function loadStorage(): StorageData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return getDefaultData()
    const parsed = JSON.parse(raw) as StorageData
    return {
      ...getDefaultData(),
      ...parsed,
      settings: { ...DEFAULT_SETTINGS, ...parsed.settings },
      progress: { ...DEFAULT_PROGRESS, ...parsed.progress },
    }
  } catch {
    return getDefaultData()
  }
}

export function saveStorage(data: StorageData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export function updateSettings(settings: Partial<AppSettings>): AppSettings {
  const data = loadStorage()
  data.settings = { ...data.settings, ...settings }
  saveStorage(data)
  return data.settings
}

export function saveTestResult(result: TestResult): {
  isPersonalBest: boolean
  personalBest: number
} {
  const data = loadStorage()
  const key = getBestKey(result.mode, result.duration)
  const currentBest = data.personalBests[key] ?? 0
  const isPersonalBest = result.wpm > currentBest

  if (isPersonalBest) {
    data.personalBests[key] = result.wpm
  }

  data.results.unshift(result)
  // Keep last 100 results
  if (data.results.length > 100) {
    data.results = data.results.slice(0, 100)
  }

  // Update progress
  const today = getTodayString()
  const progress = data.progress
  progress.totalTests++
  progress.totalChars += result.totalChars
  progress.totalTimeSeconds += typeof result.duration === 'number' ? result.duration : 60

  if (progress.lastPlayedDate !== today) {
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    const yesterdayStr = yesterday.toISOString().split('T')[0]
    progress.streakDays =
      progress.lastPlayedDate === yesterdayStr ? progress.streakDays + 1 : 1
    progress.lastPlayedDate = today
  }

  // Daily challenge
  if (result.isDaily) {
    data.dailyChallenge = {
      date: today,
      completed: true,
      wpm: result.wpm,
      accuracy: result.accuracy,
    }
  }

  saveStorage(data)
  return { isPersonalBest, personalBest: Math.max(currentBest, result.wpm) }
}

export function getPersonalBest(mode: TestMode, duration: TestDuration): number {
  const data = loadStorage()
  return data.personalBests[getBestKey(mode, duration)] ?? 0
}

export function getResults(): TestResult[] {
  return loadStorage().results
}

export function getProgress(): ProgressData {
  return loadStorage().progress
}

export function getDailyChallengeState(): DailyChallengeState {
  const data = loadStorage()
  const today = getTodayString()
  if (data.dailyChallenge.date !== today) {
    return { date: today, completed: false }
  }
  return data.dailyChallenge
}

export function getSettings(): AppSettings {
  return loadStorage().settings
}
