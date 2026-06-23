import type { Page } from '../types'

interface HeaderProps {
  currentPage: Page
  soundEnabled: boolean
  onNavigate: (page: Page) => void
  onToggleSound: () => void
  onRestart: () => void
}

export function Header({
  currentPage,
  soundEnabled,
  onNavigate,
  onToggleSound,
  onRestart,
}: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-4 sm:px-8 py-4">
      <button
        onClick={() => onNavigate('test')}
        className="flex items-center gap-2 cursor-pointer group"
      >
        <span className="text-accent text-2xl font-bold tracking-tight group-hover:text-accent-hover transition-colors">
          かな
        </span>
        <span className="text-text text-2xl font-bold tracking-tight group-hover:text-accent transition-colors">
          Type
        </span>
      </button>

      <nav className="flex items-center gap-1 sm:gap-2">
        <NavButton
          active={currentPage === 'test'}
          onClick={() => onNavigate('test')}
          label="テスト"
        />
        <NavButton
          active={currentPage === 'chart'}
          onClick={() => onNavigate('chart')}
          label="チャート"
        />
        <NavButton
          active={currentPage === 'history'}
          onClick={() => onNavigate('history')}
          label="履歴"
        />
        <NavButton
          active={currentPage === 'shortcuts'}
          onClick={() => onNavigate('shortcuts')}
          label="?"
        />

        <div className="w-px h-5 bg-surface mx-1 hidden sm:block" />

        <IconButton
          onClick={onToggleSound}
          title={soundEnabled ? 'サウンド OFF' : 'サウンド ON'}
          label={soundEnabled ? '🔊' : '🔇'}
        />
        <IconButton
          onClick={onRestart}
          title="リスタート (Tab)"
          label="↻"
        />
      </nav>
    </header>
  )
}

function NavButton({
  active,
  onClick,
  label,
}: {
  active: boolean
  onClick: () => void
  label: string
}) {
  return (
    <button
      onClick={onClick}
      className={`
        px-2 sm:px-3 py-1.5 rounded text-sm transition-colors cursor-pointer
        ${active
          ? 'text-accent bg-accent/10'
          : 'text-text-dim hover:text-text hover:bg-surface'
        }
      `}
    >
      {label}
    </button>
  )
}

function IconButton({
  onClick,
  title,
  label,
}: {
  onClick: () => void
  title: string
  label: string
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="w-8 h-8 flex items-center justify-center rounded
                 text-text-dim hover:text-text hover:bg-surface
                 transition-colors cursor-pointer text-sm"
    >
      {label}
    </button>
  )
}
