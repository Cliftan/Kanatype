import type { TypingStats } from '../types'

interface ResultsModalProps {
  stats: TypingStats
  personalBest: number
  isPersonalBest: boolean
  isDaily?: boolean
  onRestart: () => void
  onClose: () => void
}

export function ResultsModal({
  stats,
  personalBest,
  isPersonalBest,
  isDaily,
  onRestart,
  onClose,
}: ResultsModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-bg-secondary rounded-xl p-8 max-w-md w-full shadow-2xl border border-surface">
        {isPersonalBest && (
          <div className="text-center mb-4">
            <span className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent text-sm font-medium">
              🎉 新記録!
            </span>
          </div>
        )}

        {isDaily && (
          <p className="text-center text-text-dim text-sm mb-2">デイリーチャレンジ完了</p>
        )}

        <h2 className="text-center text-2xl font-semibold text-text mb-6">結果</h2>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <ResultItem label="WPM" value={stats.wpm} large />
          <ResultItem label="精度" value={`${stats.accuracy}%`} large />
          <ResultItem label="ミス" value={stats.mistakes} />
          <ResultItem label="総文字数" value={stats.totalChars} />
          <ResultItem label="正解" value={stats.correctChars} />
          <ResultItem label="誤り" value={stats.incorrectChars} />
          <ResultItem label="自己ベスト" value={personalBest} highlight />
          <ResultItem label="時間" value={`${stats.timeElapsed}s`} />
        </div>

        <div className="flex gap-3">
          <button
            onClick={onRestart}
            className="flex-1 py-3 rounded-lg bg-accent text-bg font-semibold
                       hover:bg-accent-hover transition-colors cursor-pointer"
          >
            もう一度
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-lg bg-surface text-text
                       hover:bg-surface-hover transition-colors cursor-pointer"
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  )
}

function ResultItem({
  label,
  value,
  large,
  highlight,
}: {
  label: string
  value: string | number
  large?: boolean
  highlight?: boolean
}) {
  return (
    <div className="text-center p-3 rounded-lg bg-bg-tertiary">
      <p className="text-text-dim text-xs uppercase tracking-wider mb-1">{label}</p>
      <p
        className={`
          font-semibold tabular-nums
          ${large ? 'text-3xl' : 'text-xl'}
          ${highlight ? 'text-accent' : 'text-text'}
        `}
      >
        {value}
      </p>
    </div>
  )
}
