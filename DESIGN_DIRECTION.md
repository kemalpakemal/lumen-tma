# Lumen — unified Mini App visual direction

## Reference synthesis

The interface combines the shared ideas across both Pinterest search pages and all nine individual pins. It does not reproduce any one image or screen.

- **Content first:** large readable learning prompts, short lesson summaries, clear next actions, and progress numbers that can be understood at a glance.
- **Light, tactile canvas:** a soft lilac off-white foundation with white raised surfaces and small warm gradients.
- **Expressive contrast:** deep plum lesson and streak panels hold the focus; lavender, mint, coral, and amber are reserved for distinct progress, social, and reward signals.
- **Modular game progress:** a vertical route, daily completion ring, weekly calendar, XP track, and earned badges keep progress visible without adding a mascot or emoji UI.
- **Visual lesson card:** the featured lesson reads like a compact media cover, with the phrase being learned as its own high contrast content.
- **Human partner cards:** restrained pastel avatar tiles and simple topic chips add variety without flag emoji or stock faces.
- **Stable navigation:** the four labeled destinations keep their place at the bottom while the content area scrolls independently.

## Token roles

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| Canvas | `#F5F2F8` | `#14111A` | Screen background |
| Raised surface | `#FFFFFF` | `#211D29` | Cards and answer choices |
| Primary action | `#6848D5` | `#8C72F4` | Main CTA, active navigation, focus |
| Progress | `#36B892` | `#36B892` | Completion ring, correct answer, finished route nodes |
| Reward | `#F4B94F` | `#F4B94F` | Streak marker and reward details |
| Social | `#EF8374` | `#EF8374` | Partner topics and profile accents |
| Main text | `#241D32` | `#F7F3FB` | Headings and answer copy |
| Supporting text | `#686377` | `#C0B9CA` | Descriptions and metadata |

## Telegram-specific behavior

- The Telegram Web App script loads in the document head before React and `TelegramUI` so appearance and platform are available on first render.
- `TelegramUI` `AppRoot` and `Button` provide Telegram-aware appearance and pressed feedback for the Mini App's primary actions.
- Telegram's `themeChanged`, `safeAreaChanged`, and `contentSafeAreaChanged` events update native bar colors and device/Telegram safe areas independently, so their insets can be combined where both apply.
- The app container and onboarding flow follow Telegram's stable viewport height. Main content and longer onboarding steps scroll inside the app; the labeled bottom navigation remains available.
- The Telegram Main Button remains the lesson's next-step action when an answer is correct.

## Interaction, readability, and motion

- Keep one clear primary action per screen; secondary actions use text or quiet outlined controls.
- Buttons and navigation remain at least 44 px tall, with visible keyboard focus.
- Color always appears with text, position, shape, or an icon so state does not rely on color alone.
- Respect reduced motion. Keep reward movement short, calm, and tied to progress.
- Keep the four tab labels visible on narrow screens and allow long content to scroll above the bar.

## References reviewed

Pinterest searches: [game UI](https://de.pinterest.com/search/pins/?q=ui%20ux%20design%20game&rs=ac&len=16&source_id=ac_LZKhZ45f&eq=ui%20ux%20design%20gam&etslf=4372), [UI/UX inspiration](https://de.pinterest.com/search/pins/?q=ui%20ux%20design%20inspiration&rs=ac&len=12&source_id=ac_zicOkC97&eq=ui%20ux%20design&etslf=2280).

Pinterest pins: [learning progress and course screens](https://de.pinterest.com/pin/286260120063667081/), [tactile journal and chats](https://de.pinterest.com/pin/509258670390338909/), [pastel metric dashboard](https://de.pinterest.com/pin/863424559859554703/), [dark media library](https://de.pinterest.com/pin/166773992448904738/), [violet dashboard cards](https://de.pinterest.com/pin/1101904233865054147/), [dark music discovery](https://de.pinterest.com/pin/257197828717458789/), [gradient reading insights](https://de.pinterest.com/pin/805581452136543141/), [color-coded content collection](https://de.pinterest.com/pin/1092052609682916202/), [mint and dark floating cards](https://de.pinterest.com/pin/636203884884274167/).

Telegram sources: [Telegram Mini Apps UI Kit 2.1.13](https://www.figma.com/community/file/1685259446853820942/telegram-ui-2-1-13-mini-apps-ui-kit), [TelegramUI React components](https://github.com/telegram-mini-apps-dev/TelegramUI), [official Mini App documentation](https://core.telegram.org/bots/webapps).
