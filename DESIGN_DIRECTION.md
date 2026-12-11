# Lumen visual direction — steps 1–2

## 1. Emotion map

| Journey stage | Desired emotion | Color direction | Why it fits |
| --- | --- | --- | --- |
| Onboarding | Curiosity and safety | Soft neutral canvas with indigo | Indigo gives the plan a clear identity while the quiet background keeps setup low pressure. |
| Lesson | Calm focus | Neutral surfaces; indigo for the current step | Keeps attention on the sentence and answer choices instead of decorative color. |
| Correct answer | Reward and a brief lift | Mint success, with a small gold accent for earned XP | Green confirms progress; gold marks the reward. A short celebration ends quickly so the lesson stays focused. |
| Incorrect answer | Support without shame | Warm tinted surface with readable red-brown text | The error is clear, but the screen does not turn red and the message can lead with a hint. |
| Streak at risk | Gentle urgency and forgiveness | Amber | Warm amber signals a time-sensitive choice without borrowing the visual language of danger. Pair it with a recovery option. |
| Practice with people | Warmth and trust | Coral-rose as a secondary social accent | Adds a human tone to partner and tutor surfaces while the main action stays consistent. |
| Payment | Calm confidence | Neutral comparison surfaces and one indigo action | Gives plan details room to breathe and avoids pressure, false timers, or a competing reward color. |

## 2. Palette and usage

The active direction is **Indigo + Mint + Amber**. Keep the 60/30/10 balance: neutral canvas and whitespace first, raised surfaces second, accents last. Use one saturated accent for the main action or state on a screen. Color always appears with a label, shape, icon, or position cue.

| Token | Light / dark | Association and role | Use | Avoid | WCAG contrast |
| --- | --- | --- | --- | --- | --- |
| Primary text | `#1D1D1F` / `#F5F5F7` | Legibility and trust | Titles and essential copy | Muted metadata | Light: 15.46:1 on canvas; dark: 15.63:1 on card (AAA) |
| Secondary text | `#6E6E73` / `#A1A1A6` | Quiet hierarchy | Supporting copy and metadata | Disabled-looking critical instructions | Light: 4.66:1 on canvas; dark: 6.61:1 on card (AA) |
| Primary indigo | `#5856D6` / `#5E5CE6` | Curiosity, intelligence, focus | Main CTA, active step, focus ring | Full-screen backgrounds or several competing controls | White button text: 5.65:1 light, 5.06:1 dark (AA) |
| Success mint | `#34C759` / `#30D158` | Progress and correctness | Rings, completed nodes, answer feedback | Generic primary actions or small light-mode text | Light mint alone: 2.04:1 on canvas (fails text contrast); use ink `#1F7A38` at 4.95:1. Dark mint: 8.42:1 on card. |
| Streak amber | `#FF9500` / `#FF9F0A` | Energy and a gentle reminder | Streak count, recovery choice, flame mark | Error state or every CTA | Light amber alone: 2.02:1 on canvas; use ink `#8F5200` at 5.71:1. Dark amber: 8.28:1 on card. |
| Reward gold | `#FFCC00` / `#FFD60A` | XP and earned rewards | Coin, badge, brief success accent | Body text or large text-heavy panels | Light gold alone: 1.39:1 on canvas; use ink `#7A5700` at 6.04:1. Dark gold: 12.05:1 on card. |
| Social coral-rose | `#FF5C8A` / `#FF6B97` | Warmth and human connection | Partner/tutor markers and social details | Error copy or the main action | Light coral alone: 2.70:1 on canvas; use ink `#B42350` at 5.85:1. Dark coral: 6.32:1 on card. |
| Error | `#FF3B30` / `#FF453A` | Clear correction, never punishment | Critical system errors; tinted learning feedback | Full-screen fills or shame language | Light red alone: 3.26:1 on canvas; use ink `#C41E16` at 5.44:1. Dark red: 4.99:1 on card. |

Light and dark neutrals are `#F5F5F7` / `#000000` for the canvas and `#FFFFFF` / `#1C1C1E` for cards. Accent fills that do not meet text contrast are paired with strong ink tokens and are not used as standalone labels or progress marks in light mode.

### A/B-ready primary accents

Keep the supporting semantic colors constant and compare only the primary hue:

- **A — Violet:** `#6D4BD0` light, `#765DE0` dark; white button text contrast is 5.89:1 and 4.76:1.
- **B — Plum:** `#744675` light, `#82538C` dark; white button text contrast is 7.30:1 and 5.89:1.

The current Indigo direction remains active until a later screen review chooses otherwise. Premium and onboarding gradients stay decorative; put text on a solid surface or a verified scrim, never directly over an untested gradient.

### Components and motion

- One filled indigo primary button per screen; secondary actions use a quiet surface or outline. Controls are 48px high with a 16px radius and at least a 44×44px hit area.
- Cards use 24px corners; sheets use 28px corners. Use an 8pt spacing base with a 4px half-step: 4, 8, 16, 24, 32, 40, 48px.
- Typography follows SF Pro with the system font fallback: Large Title 34/700, Title 28/600, section 22/600, body 17/400, supporting 15/400, footnote 13/400, button 16/600. Use tabular numerals for streak and XP.
- Use a 160ms ease-out for control feedback. A success celebration may use the requested 380ms spring-like motion, with reduced-motion support. Haptics are reserved for meaningful actions.
- Liquid Glass is limited to the tab bar, compact headers, and sheets, with a solid-surface fallback and readable contrast.

## A/B hypotheses for the first screen batch

1. **Primary button hue:** compare Indigo with the Violet and Plum options while keeping button size and copy fixed. Measure onboarding-to-first-lesson start rate; require WCAG AA contrast in both themes.
2. **Daily goal choice:** compare a gentle 5-minute starting suggestion with an unselected choice. Measure onboarding completion and the share of learners who reach their chosen goal during the first week.
3. **Streak treatment:** compare the current amber streak mark with a number-only treatment. Measure weekly return rate and reminder opt-outs; keep the recovery path equally visible in both versions.
4. **Correct-answer reward:** compare mint feedback alone with mint feedback plus a brief gold XP accent. Measure continuation to the next lesson step and lesson completion.
5. **Reminder preference:** compare the time-of-day choices with “Без напоминаний” preselected against no preselection. Measure next-day return and the rate of users who later turn reminders off; do not increase the one-per-day limit.
