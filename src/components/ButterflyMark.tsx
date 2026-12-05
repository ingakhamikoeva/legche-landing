import butterfly from '../assets/butterfly-glass.webp';

/** Decorative transparent butterfly. Each wing is a separate composited layer
 * for subtle perspective flapping; the center of the butterfly stays steady.
 * Falls back to a motionless mark when reduced motion is requested. */
export default function ButterflyMark({ size = 'logo' }: { size?: 'logo' | 'hero' }) {
  return (
    <span className={`legche-butterfly legche-butterfly--${size}`} aria-hidden="true">
      <img className="legche-wing legche-wing--left" src={butterfly} alt="" decoding="async" />
      <img className="legche-wing legche-wing--right" src={butterfly} alt="" decoding="async" />
      <img className="legche-butterfly-body" src={butterfly} alt="" decoding="async" />
    </span>
  );
}
