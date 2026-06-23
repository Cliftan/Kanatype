import type { DisplayChar, WordUnit } from '../types'

/** Index of the display char that should be scrolled into view */
export function getCurrentCharIndex(chars: DisplayChar[]): number {
  const current = chars.findIndex((c) => c.status === 'current' || c.status === 'incorrect')
  return current >= 0 ? current : 0
}

/** Map typed romaji progress to per-kana display status */
export function buildDisplayChars(
  words: WordUnit[],
  typedLength: number,
  lastError: boolean,
): DisplayChar[] {
  const chars: DisplayChar[] = []
  let romajiPos = 0

  for (let wi = 0; wi < words.length; wi++) {
    if (wi > 0) {
      const spacePos = romajiPos
      let spaceStatus: DisplayChar['status'] = 'pending'
      if (typedLength > spacePos) spaceStatus = 'correct'
      else if (typedLength === spacePos) spaceStatus = lastError ? 'incorrect' : 'current'
      chars.push({ char: ' ', status: spaceStatus, isSpace: true })
      romajiPos++
    }

    for (const seg of words[wi].segments) {
      const segStart = romajiPos
      const segEnd = romajiPos + seg.romaji.length

      let status: DisplayChar['status'] = 'pending'
      if (typedLength >= segEnd) {
        status = 'correct'
      } else if (typedLength >= segStart) {
        status = lastError && typedLength === segStart ? 'incorrect' : 'current'
      }

      for (const kanaChar of seg.kana) {
        chars.push({ char: kanaChar, status })
      }
      romajiPos += seg.romaji.length
    }
  }

  return chars
}
