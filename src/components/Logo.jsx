import { cn } from './cn'

/** ApnaCart wordmark + mark. White-bg asset — sit on light chip when on dark UI. */
export default function Logo({ className = '', imgClassName = '', chip = true }) {
  const img = (
    <img
      src="/apnacart-logo.png"
      alt="ApnaCart"
      width={160}
      height={160}
      decoding="async"
      className={cn('h-full w-auto object-contain object-center', imgClassName)}
    />
  )
  if (!chip) return <span className={cn('inline-flex', className)}>{img}</span>
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center overflow-hidden rounded-md bg-white',
        className,
      )}
    >
      {img}
    </span>
  )
}
