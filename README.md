# KanaType

A Japanese kana typing speed test inspired by [Monkeytype](https://monkeytype.com). Practice reading and typing hiragana and katakana while measuring your speed and accuracy.

## Features

- **Typing modes**: Hiragana, Katakana, Mixed, Character (single kana), Vocabulary
- **Timer options**: 15s, 30s, 60s, 120s, and practice mode (no timer)
- **Live stats**: WPM, accuracy, correct/incorrect characters, time remaining
- **Results tracking**: Personal bests and performance history saved in Local Storage
- **Daily challenge**: Same word set for everyone each day
- **Kana reference chart**: Hiragana, katakana, and yoon combinations
- **Sound effects**: Optional audio feedback for correct/incorrect keystrokes
- **Keyboard shortcuts**: Tab/Esc to restart, `?` for shortcuts

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Local Storage (no backend)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
npm run preview
```

## Deploy (GitHub Pages)

**Live URL:** [https://cliftan.github.io/Kanatype/](https://cliftan.github.io/Kanatype/)

Deploys automatically on every push to `main` via GitHub Actions.

### First-time setup

1. Push to GitHub:
   ```bash
   git add .
   git commit -m "Enable GitHub Pages deployment"
   git push
   ```

2. **Enable Pages** (required — fixes the 404 error):
   - Open [github.com/Cliftan/Kanatype/settings/pages](https://github.com/Cliftan/Kanatype/settings/pages)
   - Under **Build and deployment → Source**, select **GitHub Actions**
   - If you don't see that option, make sure the repo is **Public** (Settings → General → Danger Zone → Change visibility)

3. Re-run the deploy:
   - Go to **Actions** → **Deploy to GitHub Pages** → **Run workflow**

4. Wait ~1–2 minutes for the workflow to finish.

### Troubleshooting

| Error | Fix |
|-------|-----|
| `Failed to create deployment (status: 404)` | Pages isn't enabled yet — complete step 2 above |
| No **GitHub Actions** source option | Repo must be **Public** (free Pages) or you need GitHub Pro for private repos |
| Site loads but is blank | Hard-refresh (`Ctrl+Shift+R`) — assets use the `/Kanatype/` base path |

## How to Type

Words are displayed in Japanese kana. Type the romaji equivalent:

| Display | Type |
|---------|------|
| ねこ いぬ みず | neko inu mizu |
| がっこう | gakkou |
| きゃ | kya |

Standard Hepburn romanization is used: し = shi, ち = chi, つ = tsu, ふ = fu.

## License

MIT
