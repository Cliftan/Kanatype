import type { TestMode, TestDuration } from '../types'

export const MODE_OPTIONS: { value: TestMode; label: string; description: string }[] = [
  { value: 'hiragana', label: 'ひらがな', description: 'Hiragana only' },
  { value: 'katakana', label: 'カタカナ', description: 'Katakana only' },
  { value: 'mixed', label: '混合', description: 'Mixed kana' },
  { value: 'character', label: '文字', description: 'Single characters' },
  { value: 'vocabulary', label: '単語', description: 'Vocabulary words' },
]

export const DURATION_OPTIONS: { value: TestDuration; label: string }[] = [
  { value: 15, label: '15' },
  { value: 30, label: '30' },
  { value: 60, label: '60' },
  { value: 120, label: '120' },
  { value: 'practice', label: '∞' },
]

interface ModeSelectorProps {
  mode: TestMode
  duration: TestDuration
  disabled?: boolean
  onModeChange: (mode: TestMode) => void
  onDurationChange: (duration: TestDuration) => void
}

export function ModeSelector({
  mode,
  duration,
  disabled,
  onModeChange,
  onDurationChange,
}: ModeSelectorProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      {/* Duration selector */}
      <div className="flex items-center gap-1">
        {DURATION_OPTIONS.map((opt) => (
          <button
            key={String(opt.value)}
            disabled={disabled}
            onClick={() => onDurationChange(opt.value)}
            className={`
              px-3 py-1.5 rounded text-sm font-medium transition-all duration-200
              ${duration === opt.value
                ? 'bg-accent/20 text-accent'
                : 'text-text-dim hover:text-text hover:bg-surface'
              }
              ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            {opt.label}
          </button>
        ))}
        <span className="text-text-dim text-xs ml-1">sec</span>
      </div>

      {/* Mode selector */}
      <div className="flex flex-wrap items-center justify-center gap-1">
        {MODE_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            disabled={disabled}
            onClick={() => onModeChange(opt.value)}
            title={opt.description}
            className={`
              px-3 py-1.5 rounded text-sm transition-all duration-200
              ${mode === opt.value
                ? 'bg-accent/20 text-accent'
                : 'text-text-dim hover:text-text hover:bg-surface'
              }
              ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}
