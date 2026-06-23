const SHORTCUTS = [
  { keys: '任意のキー', action: 'テスト開始' },
  { keys: 'a–z', action: 'ローマ字入力' },
  { keys: 'Space', action: '単語間のスペース' },
  { keys: 'Backspace', action: '1文字削除' },
  { keys: 'Tab', action: 'テストをリスタート' },
  { keys: 'Esc', action: 'テストをリスタート' },
  { keys: 'Ctrl + Enter', action: 'テストをリスタート' },
  { keys: '?', action: 'ショートカット一覧' },
]

export function ShortcutsPage() {
  return (
    <div className="max-w-lg mx-auto px-4 py-8 animate-fade-in">
      <h1 className="text-2xl font-semibold text-center text-text mb-2">キーボードショートカット</h1>
      <p className="text-center text-text-dim text-sm mb-8">Keyboard shortcuts</p>

      <div className="space-y-2">
        {SHORTCUTS.map((s) => (
          <div
            key={s.keys}
            className="flex items-center justify-between p-3 rounded-lg bg-bg-secondary"
          >
            <kbd className="px-2 py-1 rounded bg-bg-tertiary text-accent text-sm font-mono">
              {s.keys}
            </kbd>
            <span className="text-text text-sm">{s.action}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
