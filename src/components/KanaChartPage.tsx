import { useState } from 'react'
import { HIRAGANA_CHART, KATAKANA_CHART, YOON_CHART } from '../data/vocabulary'

type ChartTab = 'hiragana' | 'katakana' | 'yoon'

export function KanaChartPage() {
  const [tab, setTab] = useState<ChartTab>('hiragana')

  const charts = {
    hiragana: HIRAGANA_CHART,
    katakana: KATAKANA_CHART,
    yoon: YOON_CHART,
  }

  const chart = charts[tab]

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-fade-in">
      <h1 className="text-2xl font-semibold text-center text-text mb-2">かなチャート</h1>
      <p className="text-center text-text-dim text-sm mb-8">Kana reference chart with romaji</p>

      <div className="flex justify-center gap-2 mb-8">
        {(['hiragana', 'katakana', 'yoon'] as ChartTab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`
              px-4 py-2 rounded text-sm transition-colors cursor-pointer
              ${tab === t
                ? 'bg-accent/20 text-accent'
                : 'text-text-dim hover:text-text hover:bg-surface'
              }
            `}
          >
            {t === 'hiragana' ? 'ひらがな' : t === 'katakana' ? 'カタカナ' : '拗音'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-5 gap-2 sm:gap-3">
        {chart.map((entry) => (
          <div
            key={entry.kana}
            className="flex flex-col items-center p-3 sm:p-4 rounded-lg bg-bg-secondary
                       hover:bg-surface transition-colors"
          >
            <span className="font-jp text-2xl sm:text-3xl text-text mb-1">{entry.kana}</span>
            <span className="text-text-dim text-xs sm:text-sm">{entry.romaji}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
