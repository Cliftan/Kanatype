import { useEffect } from 'react'

interface ShortcutHandlers {
  onRestart?: () => void
  onTab?: () => void
  onEscape?: () => void
  onShowShortcuts?: () => void
}

export function useKeyboardShortcuts(handlers: ShortcutHandlers, enabled = true) {
  useEffect(() => {
    if (!enabled) return

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore when typing in inputs (except our hidden input handled elsewhere)
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return
      }

      if (e.key === 'Tab') {
        e.preventDefault()
        handlers.onTab?.()
        handlers.onRestart?.()
      }

      if (e.key === 'Escape') {
        handlers.onEscape?.()
        handlers.onRestart?.()
      }

      if (e.ctrlKey && e.key === 'Enter') {
        e.preventDefault()
        handlers.onRestart?.()
      }

      if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault()
        handlers.onShowShortcuts?.()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handlers, enabled])
}
