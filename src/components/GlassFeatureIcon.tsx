/* Смысловые иконки в тёплой 3D-glass стилистике приложения.
   Декоративный SVG, без внешних изображений и дополнительных зависимостей. */
export type FeatureIconName = 'plate' | 'diary' | 'chat' | 'headphones';

export default function GlassFeatureIcon({ name }: { name: FeatureIconName }) {
  const glass = `url(#${name}-glass)`;
  const orange = `url(#${name}-orange)`;
  const edge = `url(#${name}-edge)`;

  return (
    <span className="legche-3d-icon" aria-hidden="true">
      <svg viewBox="0 0 48 48" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`${name}-glass`} x1="7" y1="4" x2="37" y2="45" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset=".40" stopColor="#FFF2E5" />
            <stop offset=".75" stopColor="#FFD8B8" />
            <stop offset="1" stopColor="#FFB67E" />
          </linearGradient>
          <linearGradient id={`${name}-orange`} x1="11" y1="7" x2="36" y2="42" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFBE80" />
            <stop offset=".33" stopColor="#FF8227" />
            <stop offset=".72" stopColor="#F66300" />
            <stop offset="1" stopColor="#BE4800" />
          </linearGradient>
          <linearGradient id={`${name}-edge`} x1="9" y1="7" x2="37" y2="41" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FFFFFF" />
            <stop offset=".47" stopColor="#FFE6D0" />
            <stop offset="1" stopColor="#E96B19" />
          </linearGradient>
        </defs>
        {name === 'plate' && (
          <>
            <circle cx="24" cy="24.3" r="18.2" fill={orange} opacity=".16" />
            <circle cx="24" cy="22.8" r="18" fill={glass} stroke={edge} strokeWidth="1.7" />
            <circle cx="24" cy="22.8" r="13.4" fill={orange} stroke="#FFF8EE" strokeWidth="2.4" />
            <circle cx="24" cy="22.8" r="8.5" fill={glass} stroke="#D96C28" strokeWidth="1.6" />
            <path d="M12.5 18C15 12 20 9.5 25 9.5" stroke="white" strokeWidth="2.4" strokeLinecap="round" opacity=".94" />
            <path d="M20 31.7c4.3 2 9 .3 11.6-3.1" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity=".7" />
          </>
        )}
        {name === 'diary' && (
          <>
            <rect x="11" y="6.5" width="28" height="36" rx="7" fill={orange} opacity=".17" />
            <rect x="9.5" y="5" width="28" height="36" rx="6.5" fill={orange} stroke={edge} strokeWidth="1.6" />
            <rect x="14" y="9" width="19" height="28" rx="3.5" fill={glass} stroke="#FFF4E8" strokeWidth="1.2" />
            <path d="M18.5 18h10M18.5 23h10M18.5 28h7" stroke="#DE671E" strokeWidth="2" strokeLinecap="round" />
            <path d="M12.5 10.5v22" stroke="white" strokeWidth="1.8" strokeLinecap="round" opacity=".77" />
            <path d="M16.5 11.5h8" stroke="white" strokeWidth="2.1" strokeLinecap="round" opacity=".9" />
          </>
        )}
        {name === 'chat' && (
          <>
            <path d="M24 7.5C14.3 7.5 7 14.1 7 22.6c0 3.9 1.6 7.2 4.5 9.7L10 40l8.4-3.8c1.8.6 3.6.9 5.6.9 9.8 0 17-6.3 17-14.5S33.8 7.5 24 7.5Z" fill={orange} opacity=".18" transform="translate(0 1.6)" />
            <path d="M24 6.7C14.3 6.7 7 13.3 7 21.8c0 3.9 1.6 7.2 4.5 9.7L10 38l8.4-3.8c1.8.6 3.6.9 5.6.9 9.8 0 17-6.3 17-14.5S33.8 6.7 24 6.7Z" fill={orange} stroke={edge} strokeWidth="1.8" />
            <path d="M15 19.5h18M15 25.3h13" stroke="#FFF7EB" strokeWidth="2.9" strokeLinecap="round" />
            <path d="M13.2 15.5C16 11.9 19.5 10 24 10" stroke="white" strokeWidth="1.9" strokeLinecap="round" opacity=".82" />
          </>
        )}
        {name === 'headphones' && (
          <>
            <path d="M10 28v-5.3C10 14 16.3 8.3 24 8.3S38 14 38 22.7V28" stroke={orange} strokeWidth="7.8" strokeLinecap="round" />
            <path d="M10 27v-4.3C10 14 16.3 8.3 24 8.3S38 14 38 22.7V27" stroke="#FFF1DF" strokeWidth="2.2" strokeLinecap="round" opacity=".86" />
            <rect x="5.7" y="24.2" width="11.5" height="16" rx="5.4" fill={glass} stroke={edge} strokeWidth="2" />
            <rect x="30.8" y="24.2" width="11.5" height="16" rx="5.4" fill={glass} stroke={edge} strokeWidth="2" />
            <path d="M9.8 27.7v6M34.8 27.7v6" stroke="white" strokeWidth="2.4" strokeLinecap="round" opacity=".92" />
          </>
        )}
      </svg>
    </span>
  );
}
