import type { TypingStats, TestDuration } from '../types'

interface StatsBarProps {
  stats: TypingStats
  timeRemaining: number | null
  duration: TestDuration
  isActive: boolean
}

export function StatsBar({ stats, timeRemaining, duration, isActive }: StatsBarProps) {
  const showTimer = duration !== 'practice'

  return (
    <div
      className={`
        flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm
        transition-opacity duration-300
        ${isActive ? 'opacity-100' : 'opacity-60'}
      `}
    >
      <Stat label="WPM" value={stats.wpm} highlight />
      <Stat label="精度" value={`${stats.accuracy}%`} sublabel="acc" />
      <Stat label="正解" value={stats.correctChars} />
      <Stat label="誤り" value={stats.incorrectChars} error={stats.incorrectChars > 0} />
      {showTimer && (
        <Stat
          label="残り"
          value={timeRemaining ?? duration}
          sublabel="sec"
          highlight={isActive && (timeRemaining ?? 0) <= 10}
        />
      )}
      {!showTimer && isActive && (
        <Stat label="経過" value={stats.timeElapsed} sublabel="sec" />
      )}
    </div>
  )
}

function Stat({
  label,
  value,
  sublabel,
  highlight,
  error,
}: {
  label: string
  value: string | number
  sublabel?: string
  highlight?: boolean
  error?: boolean
}) {
  return (
    <div className="flex items-baseline gap-1.5">
      <span className="text-text-dim text-xs uppercase tracking-wider">{label}</span>
      <span
        className={`
          font-semibold tabular-nums text-base
          ${error ? 'text-incorrect' : highlight ? 'text-accent' : 'text-text'}
        `}
      >
        {value}
      </span>
      {sublabel && <span className="text-text-dim text-xs">{sublabel}</span>}
    </div>
  )
}
