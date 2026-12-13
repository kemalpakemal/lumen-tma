import type { TelegramWebApp } from '../types/telegram';

function getSupportedHaptics(tg?: TelegramWebApp) {
  const webApp = tg ?? (typeof window !== 'undefined' ? window.Telegram?.WebApp : undefined);
  if (!webApp) return null;
  const inTelegram = Boolean(webApp.platform && webApp.platform !== 'unknown') || Boolean(webApp.initData);
  if (!inTelegram || !webApp.isVersionAtLeast?.('6.1')) return null;
  return webApp.HapticFeedback ?? null;
}

export function hapticSelection(tg?: TelegramWebApp): void {
  getSupportedHaptics(tg)?.selectionChanged?.();
}

export function hapticImpact(style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft', tg?: TelegramWebApp): void {
  getSupportedHaptics(tg)?.impactOccurred?.(style);
}

export function hapticNotification(type: 'error' | 'success' | 'warning', tg?: TelegramWebApp): void {
  getSupportedHaptics(tg)?.notificationOccurred?.(type);
}
