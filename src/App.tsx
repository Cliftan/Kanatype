import { useState, useCallback, useRef } from 'react'
import type { Page, TestMode, TestDuration, TypingStats, TestResult } from './types'
import { Header } from './components/Header'
import { ModeSelector } from './components/ModeSelector'
import { StatsBar } from './components/StatsBar'
import { TypingArea } from './components/TypingArea'
import { ResultsModal } from './components/ResultsModal'
import { KanaChartPage } from './components/KanaChartPage'
import { HistoryPage } from './components/HistoryPage'
import { ShortcutsPage } from './components/ShortcutsPage'
import { DailyChallengeBanner } from './components/DailyChallengeBanner'
import { useTypingEngine } from './hooks/useTypingEngine'
import { useSound } from './hooks/useSound'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'
import {
  getSettings,
  updateSettings,
  saveTestResult,
  getPersonalBest,
} from './utils/storage'

function App() {
  const [page, setPage] = useState<Page>('test')
  const [settings, setSettings] = useState(getSettings)
  const [isDaily, setIsDaily] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [finalStats, setFinalStats] = useState<TypingStats | null>(null)
  const [personalBest, setPersonalBest] = useState(0)
  const [isNewBest, setIsNewBest] = useState(false)

  const resultSaved = useRef(false)

  const { playCorrect, playError, playComplete } = useSound(settings.soundEnabled)

  const handleFinish = useCallback(
    (stats: TypingStats) => {
      if (resultSaved.current) return
      resultSaved.current = true

      playComplete()

      const result: TestResult = {
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        mode: settings.mode,
        duration: settings.duration,
        wpm: stats.wpm,
        accuracy: stats.accuracy,
        mistakes: stats.mistakes,
        totalChars: stats.totalChars,
        isDaily,
      }

      const { isPersonalBest, personalBest: best } = saveTestResult(result)
      setFinalStats(stats)
      setPersonalBest(best)
      setIsNewBest(isPersonalBest)
      setShowResults(true)
    },
    [settings.mode, settings.duration, isDaily, playComplete],
  )

  const engine = useTypingEngine({
    mode: settings.mode,
    duration: settings.duration,
    isDaily,
    onFinish: handleFinish,
    onCorrectChar: playCorrect,
    onIncorrectChar: playError,
  })

  const handleRestart = useCallback(() => {
    resultSaved.current = false
    setShowResults(false)
    setFinalStats(null)
    engine.restart()
  }, [engine])

  const handleModeChange = useCallback(
    (mode: TestMode) => {
      const updated = updateSettings({ mode })
      setSettings(updated)
      resultSaved.current = false
      setShowResults(false)
      engine.restart({ mode, daily: false })
    },
    [engine],
  )

  const handleDurationChange = useCallback(
    (duration: TestDuration) => {
      const updated = updateSettings({ duration })
      setSettings(updated)
      resultSaved.current = false
      setShowResults(false)
      engine.restart({ duration })
    },
    [engine],
  )

  const handleToggleSound = useCallback(() => {
    const updated = updateSettings({ soundEnabled: !settings.soundEnabled })
    setSettings(updated)
  }, [settings.soundEnabled])

  const handleStartDaily = useCallback(() => {
    setIsDaily(true)
    resultSaved.current = false
    setShowResults(false)
    setPage('test')
    engine.restart({ daily: true })
  }, [engine])

  useKeyboardShortcuts({
    onRestart: handleRestart,
    onShowShortcuts: () => setPage('shortcuts'),
  })

  return (
    <div className="flex flex-col min-h-dvh">
      <Header
        currentPage={page}
        soundEnabled={settings.soundEnabled}
        onNavigate={setPage}
        onToggleSound={handleToggleSound}
        onRestart={handleRestart}
      />

      <main className="flex-1 flex flex-col">
        {page === 'test' && (
          <div className="flex-1 flex flex-col items-center justify-center px-4 pb-12">
            <DailyChallengeBanner onStart={handleStartDaily} />

            <div className="mb-8">
              <ModeSelector
                mode={settings.mode}
                duration={settings.duration}
                disabled={engine.isActive && !engine.isFinished}
                onModeChange={(mode) => {
                  setIsDaily(false)
                  handleModeChange(mode)
                }}
                onDurationChange={(duration) => {
                  setIsDaily(false)
                  handleDurationChange(duration)
                }}
              />
            </div>

            <div className="mb-8">
              <StatsBar
                stats={engine.stats}
                timeRemaining={engine.timeRemaining}
                duration={settings.duration}
                isActive={engine.isActive}
              />
            </div>

            <TypingArea
              displayChars={engine.displayChars}
              isActive={engine.isActive}
              isFinished={engine.isFinished}
              onInput={engine.handleInput}
              onBackspace={engine.handleBackspace}
            />

            {isDaily && (
              <p className="text-accent text-xs mt-6">デイリーチャレンジモード</p>
            )}
          </div>
        )}

        {page === 'chart' && <KanaChartPage />}
        {page === 'history' && <HistoryPage />}
        {page === 'shortcuts' && <ShortcutsPage />}
      </main>

      <footer className="text-center text-text-dimmer text-xs py-4">
        KanaType — 日本語かなタイピング練習
      </footer>

      {showResults && finalStats && (
        <ResultsModal
          stats={finalStats}
          personalBest={personalBest || getPersonalBest(settings.mode, settings.duration)}
          isPersonalBest={isNewBest}
          isDaily={isDaily}
          onRestart={handleRestart}
          onClose={() => setShowResults(false)}
        />
      )}
    </div>
  )
}

export default App
