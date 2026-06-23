import { useRef, useEffect } from 'react'
import type { DisplayChar } from '../types'
import { getCurrentCharIndex } from '../utils/display'

interface TypingAreaProps {
  displayChars: DisplayChar[]
  isActive: boolean
  isFinished: boolean
  onInput: (char: string) => void
  onBackspace: () => void
  onFocus?: () => void
}

export function TypingArea({
  displayChars,
  isActive,
  isFinished,
  onInput,
  onBackspace,
  onFocus,
}: TypingAreaProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const charRefs = useRef<(HTMLSpanElement | null)[]>([])

  // Keep hidden input focused for capturing keystrokes
  useEffect(() => {
    if (!isFinished) {
      inputRef.current?.focus()
    }
  }, [isFinished])

  // Scroll the current character into view as the user types
  useEffect(() => {
    const currentIndex = getCurrentCharIndex(displayChars)
    const el = charRefs.current[currentIndex]
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' })
    }
  }, [displayChars])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (isFinished) return

    if (e.key === 'Backspace') {
      e.preventDefault()
      onBackspace()
      return
    }

    if (e.key.length === 1 && /^[a-z ]$/.test(e.key)) {
      e.preventDefault()
      onInput(e.key)
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-4xl mx-auto cursor-text"
      onClick={() => inputRef.current?.focus()}
    >
      <input
        ref={inputRef}
        type="text"
        className="absolute opacity-0 w-0 h-0 pointer-events-none"
        onKeyDown={handleKeyDown}
        onFocus={onFocus}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        aria-label="Typing input"
      />

      <div
        className={`
          font-jp text-3xl sm:text-4xl md:text-5xl leading-relaxed
          flex flex-wrap justify-center gap-x-3 gap-y-2
          max-h-[40vh] overflow-y-auto scroll-smooth px-2
          transition-opacity duration-300
          ${!isActive && !isFinished ? 'opacity-50' : 'opacity-100'}
        `}
        aria-live="polite"
      >
        {displayChars.map((dc, i) => (
          <span
            key={i}
            ref={(el) => { charRefs.current[i] = el }}
            className={`${getCharClasses(dc)}${dc.isSpace ? ' w-4 sm:w-6' : ''}`}
          >
            {dc.isSpace ? '' : dc.char}
          </span>
        ))}
      </div>

      {!isActive && !isFinished && (
        <p className="text-center text-text-dim text-sm mt-8 animate-fade-in">
          タイピングを開始するには何かキーを押してください
        </p>
      )}
    </div>
  )
}

function getCharClasses(dc: DisplayChar): string {
  const base = 'transition-colors duration-100 rounded-sm px-0.5'

  switch (dc.status) {
    case 'correct':
      return `${base} text-correct`
    case 'incorrect':
      return `${base} text-incorrect bg-incorrect/15 underline decoration-incorrect decoration-2`
    case 'current':
      return `${base} text-current animate-cursor border-b-2 border-current`
    default:
      return `${base} text-text-dimmer`
  }
}
