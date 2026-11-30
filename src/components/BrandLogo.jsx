import { Link } from 'react-router-dom'

const ASSETS = {
  wordmark: '/brand/logo-wordmark-light.svg',
  mark: '/brand/logo-mark-dark.svg',
}

/**
 * Orchestrix Labs logo.
 * - nav/footer: the brand mark plus the name set as live text, so it stays sharp at nav size
 *   (the exported wordmark SVG has wide padding and hairline details that blur below ~60px tall)
 * - mark: icon only (compact / admin)
 */
export default function BrandLogo({
  variant = 'nav',
  to = '/',
  className = '',
  imgClassName = '',
  link = true,
}) {
  const isMark = variant === 'mark'
  const content = isMark ? (
    <img
      src={ASSETS.mark}
      alt="Orchestrix Labs"
      width={36}
      height={36}
      className={`h-9 w-9 shrink-0 object-contain ${imgClassName}`}
      decoding="async"
    />
  ) : (
    <span className="inline-flex items-center gap-2.5">
      <img
        src={ASSETS.mark}
        alt=""
        aria-hidden="true"
        width={36}
        height={33}
        className={`h-8 w-auto shrink-0 ${imgClassName}`}
        decoding="async"
      />
      <span className="text-[1.0625rem] font-semibold tracking-[-0.01em] text-navy-primary">
        Orchestrix <span className="font-normal text-navy-secondary">Labs</span>
      </span>
    </span>
  )

  if (!link) {
    return <span className={`inline-flex items-center ${className}`}>{content}</span>
  }

  return (
    <Link
      to={to}
      className={`inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-accent ${className}`}
      aria-label="Orchestrix Labs home"
    >
      {content}
    </Link>
  )
}

export { ASSETS as BRAND_LOGO_ASSETS }
