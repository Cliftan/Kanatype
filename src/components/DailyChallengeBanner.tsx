import { getDailyChallengeState } from '../utils/storage'

interface DailyChallengeBannerProps {
  onStart: () => void
}

export function DailyChallengeBanner({ onStart }: DailyChallengeBannerProps) {
  const state = getDailyChallengeState()
  const completed = state.completed

  return (
    <div className="mx-4 sm:mx-auto max-w-2xl mb-6">
      <button
        onClick={onStart}
        className={`
          w-full p-4 rounded-xl border transition-all duration-200 cursor-pointer
          flex items-center justify-between gap-4
          ${completed
            ? 'border-correct/30 bg-correct/5 hover:bg-correct/10'
            : 'border-accent/30 bg-accent/5 hover:bg-accent/10'
          }
        `}
      >
        <div className="text-left">
          <p className="text-sm font-medium text-text">
            {completed ? '✓ デイリーチャレンジ完了' : '★ デイリーチャレンジ'}
          </p>
          <p className="text-text-dim text-xs mt-0.5">
            {completed
              ? `WPM ${state.wpm} · 精度 ${state.accuracy}%`
              : '今日のチャレンジに挑戦しよう！同じ単語セットで競争'}
          </p>
        </div>
        <span className="text-accent text-sm font-medium shrink-0">
          {completed ? '再挑戦' : '開始 →'}
        </span>
      </button>
    </div>
  )
}
