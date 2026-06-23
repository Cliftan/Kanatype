import type { TestMode } from '../types'
import { VOCABULARY, HIRAGANA_CHARS } from '../data/vocabulary'
import { toKatakana } from './romaji'
import type { WordUnit } from '../types'
import { parseKanaToSegments, kanaToRomaji } from './romaji'

/** Seeded pseudo-random number generator for daily challenge consistency */
export function seededRandom(seed: number): () => number {
  let s = seed
  return () => {
    s = (s * 16807 + 0) % 2147483647
    return (s - 1) / 2147483646
  }
}

/** Get numeric seed from date string YYYY-MM-DD */
export function dateToSeed(dateStr: string): number {
  let hash = 0
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash << 5) - hash + dateStr.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

export function getTodayString(): string {
  return new Date().toISOString().split('T')[0]
}

function shuffle<T>(arr: T[], random: () => number): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function createWordUnit(display: string): WordUnit {
  const segments = parseKanaToSegments(display)
  return {
    display,
    segments,
    romaji: kanaToRomaji(display),
  }
}

/** Generate word list based on test mode */
export function generateWords(
  mode: TestMode,
  count: number,
  seed?: number,
): WordUnit[] {
  const random = seed !== undefined ? seededRandom(seed) : Math.random

  let source: string[]

  switch (mode) {
    case 'hiragana':
      source = VOCABULARY.map((v) => v.word)
      break
    case 'katakana':
      source = VOCABULARY.map((v) => toKatakana(v.word))
      break
    case 'mixed':
      source = VOCABULARY.map((v) =>
        random() > 0.5 ? v.word : toKatakana(v.word),
      )
      break
    case 'character':
      source = [...HIRAGANA_CHARS, ...HIRAGANA_CHARS.map(toKatakana)]
      break
    case 'vocabulary':
      source = VOCABULARY.map((v) => v.word)
      break
    default:
      source = VOCABULARY.map((v) => v.word)
  }

  const shuffled = shuffle(source, random)
  const words: WordUnit[] = []

  for (let i = 0; i < count; i++) {
    const word = shuffled[i % shuffled.length]
    words.push(createWordUnit(word))
  }

  return words
}

/** Build the full expected romaji string from word units (space-separated) */
export function buildExpectedRomaji(words: WordUnit[]): string {
  return words.map((w) => w.romaji).join(' ')
}

/** Get daily challenge words — same set for everyone each day */
export function getDailyChallengeWords(): WordUnit[] {
  const today = getTodayString()
  const seed = dateToSeed(today)
  return generateWords('mixed', 50, seed)
}

/** Personal best storage key */
export function getBestKey(mode: TestMode, duration: number | 'practice'): string {
  return `${mode}-${duration}`
}
