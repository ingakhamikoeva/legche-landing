// Яндекс.Метрика: подключение и цели воронки (раздел 6 ТЗ).
// YM_ID — номер счётчика Яндекс.Метрики. Если поставить 0, счётчик
// выключается и события уходят в console (удобно для отладки).

export const YM_ID = 111314472;

// Имена целей. Их же нужно создать в интерфейсе Метрики (тип: JavaScript-событие).
export const GOALS = {
  INPUT_INTERACT: 'input_interact',   // цель 2: фокус в поле ввода
  CHIP_CLICK: 'chip_click',           // цель 2: клик по чипсу
  RESULT_RECIPE: 'result_recipe',     // цель 3: показ карточки — рецепт найден
  RESULT_AI: 'result_ai',             // цель 3: показ карточки — AI-совет / вне базы
  CTA_TRIAL: 'cta_trial_click',       // цель 4: клики «Попробовать» / «Начать бесплатно» (параметр place)
  SEARCH_SUBMIT: 'search_submit',     // кнопка «Хочу легче» и Enter
  LOGIN_CLICK: 'login_click',         // вход в приложение
  NAV_CLICK: 'navigation_click',      // логотип / переход на главную
  SOCIAL_CLICK: 'social_click',       // соцсети, параметр network
  LEGAL_CLICK: 'legal_click',         // документы, параметр document
  CONTACT_CLICK: 'contact_click',     // почта и телефон
  COOKIE_ACCEPT: 'cookie_accept',     // подтверждение согласия на аналитику
  // цель 1 (визит с UTM) Метрика считает сама;
  // цели 5–6 (регистрация, дневник, возврат дня 3) — на стороне приложения.
} as const;

declare global {
  interface Window { ym?: (id: number, action: string, ...args: unknown[]) => void }
}

export function initMetrika(): void {
  if (!YM_ID || typeof window === 'undefined' || window.ym) return;
  // Только после согласия: сначала создаём очередь, чтобы ранние клики не терялись.
  const w = window as unknown as Record<string, unknown>;
  w.ym = function (...args: unknown[]) {
    ((w.ym as { a?: unknown[][] }).a = (w.ym as { a?: unknown[][] }).a || []).push(args);
  };
  (w.ym as { l?: number }).l = Date.now();
  window.ym!(YM_ID, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true });

  // Скрипт загружаем отложенно, как и прежде; не создаём второй экземпляр.
  const load = () => {
    if (document.querySelector('script[data-legche-metrika]')) return;
    const s = document.createElement('script');
    s.async = true;
    s.dataset.legcheMetrika = '1';
    s.src = 'https://mc.yandex.ru/metrika/tag.js';
    document.head.appendChild(s);
  };
  if ('requestIdleCallback' in window) requestIdleCallback(load, { timeout: 3000 });
  else setTimeout(load, 1500);
}

export function reachGoal(goal: string, params?: Record<string, unknown>): void {
  if (YM_ID && window.ym) window.ym(YM_ID, 'reachGoal', goal, params);
  else console.info('[metrika:stub]', goal, params ?? '');
}
