# Lumen

Mobile-first Telegram Mini App for short English speaking practice. Lumen uses a focused indigo, mint, and amber palette, quiet surfaces, line icons, and an iOS-inspired layout.

## Start locally

Use Node.js 20 or newer. In PowerShell, first change into the project folder, then install dependencies and start Vite:

```powershell
Set-Location -LiteralPath 'D:\ChatGPT CODEX\Lumen'
npm install
npm run dev
```

Open the `Local` URL printed by Vite, usually `http://localhost:5173/`. Running `npm` from `C:\Users\Kemal` will not find this project's `package.json`.

For a one-click local start on Windows, double-click `start-lumen.bat` in this folder and open the `Local` URL shown in its window.

## What is included

- Five-step onboarding with a daily goal and reminder preference, plus two short conversation scenarios.
- Home dashboard with daily progress ring and lesson path, active lesson, streak calendar and XP screen, and a language-partner discovery screen.
- Responsive light and dark themes with Telegram theme synchronization.
- Answer feedback, optional speech playback and browser speech recognition, Telegram haptic feedback, and a theme-matched Telegram MainButton.
- Keyboard-operable controls, visible focus, live feedback, reduced-motion support, and safe-area spacing.

XP, streak, lesson completion, and onboarding are stored in browser storage so the screens can be tried without a backend. Client-side progress is not authoritative. The partner cards are sample profiles and their chat action is a preview notice. Telegram `initData` verification, persistent accounts, Stars payments, referrals, and the PostgreSQL API from the supplied specification remain to be connected.
