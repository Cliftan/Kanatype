import { getResults, getProgress } from '../utils/storage'
import { MODE_OPTIONS, DURATION_OPTIONS } from './ModeSelector'

export function HistoryPage() {
  const results = getResults()
  const progress = getProgress()

  const modeLabel = (mode: string) =>
    MODE_OPTIONS.find((m) => m.value === mode)?.label ?? mode

  const durationLabel = (dur: string | number) =>
    DURATION_OPTIONS.find((d) => String(d.value) === String(dur))?.label ?? String(dur)

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-fade-in">
      <h1 className="text-2xl font-semibold text-center text-text mb-8">進捗と履歴</h1>

      {/* Progress summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        <ProgressCard label="テスト回数" value={progress.totalTests} />
        <ProgressCard label="総文字数" value={progress.totalChars.toLocaleString()} />
        <ProgressCard
          label="練習時間"
          value={`${Math.round(progress.totalTimeSeconds / 60)}分`}
        />
        <ProgressCard label="連続日数" value={`${progress.streakDays}日`} />
      </div>

      {/* Results table */}
      <h2 className="text-lg font-medium text-text mb-4">最近の結果</h2>

      {results.length === 0 ? (
        <p className="text-center text-text-dim py-12">
          まだテスト結果がありません。テストを始めましょう！
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-text-dim border-b border-surface">
                <th className="text-left py-2 px-2 font-medium">日付</th>
                <th className="text-left py-2 px-2 font-medium">モード</th>
                <th className="text-right py-2 px-2 font-medium">WPM</th>
                <th className="text-right py-2 px-2 font-medium">精度</th>
                <th className="text-right py-2 px-2 font-medium">時間</th>
              </tr>
            </thead>
            <tbody>
              {results.slice(0, 20).map((r) => (
                <tr
                  key={r.id}
                  className="border-b border-surface/50 hover:bg-surface/30 transition-colors"
                >
                  <td className="py-2.5 px-2 text-text-dim">
                    {new Date(r.date).toLocaleDateString('ja-JP', {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>
                  <td className="py-2.5 px-2">
                    <span className="text-text">{modeLabel(r.mode)}</span>
                    {r.isDaily && (
                      <span className="ml-1 text-accent text-xs">★</span>
                    )}
                  </td>
                  <td className="py-2.5 px-2 text-right font-semibold text-accent tabular-nums">
                    {r.wpm}
                  </td>
                  <td className="py-2.5 px-2 text-right tabular-nums">{r.accuracy}%</td>
                  <td className="py-2.5 px-2 text-right text-text-dim tabular-nums">
                    {durationLabel(r.duration)}s
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

function ProgressCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="p-4 rounded-lg bg-bg-secondary text-center">
      <p className="text-text-dim text-xs uppercase tracking-wider mb-1">{label}</p>
      <p className="text-xl font-semibold text-text tabular-nums">{value}</p>
    </div>
  )
}
