import { memo } from 'react'
import { cn } from '../cn'
import { DeviceUI } from '../devices/DeviceUIs'

/** Screen slot — screenshot via `src`, else themed CSS UI via `variant`. */
export const PreviewScreen = memo(function PreviewScreen({
  src,
  alt = '',
  variant = 'customer-app',
  className = '',
}) {
  return (
    <div className={cn('relative h-full w-full overflow-hidden bg-[#090909]', className)}>
      {src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="block h-full w-full object-cover object-top"
        />
      ) : (
        <div className="h-full w-full origin-top scale-[1.05] sm:scale-100 [&_*]:leading-tight">
          <DeviceUI variant={variant} />
        </div>
      )}
    </div>
  )
})

export const PhonePreview = memo(function PhonePreview({
  src,
  alt,
  variant = 'customer-app',
  className = '',
}) {
  return (
    <div className={cn('relative mx-auto w-[min(100%,15.5rem)]', className)}>
      <div className="pointer-events-none absolute -inset-8 rounded-full bg-white/[0.03] blur-3xl" />
      {/* Side buttons */}
      <span
        className="absolute top-[18%] -left-[3px] z-20 h-[8%] w-[3px] rounded-l-sm bg-[#3a3a3a]"
        aria-hidden="true"
      />
      <span
        className="absolute top-[28%] -left-[3px] z-20 h-[5%] w-[3px] rounded-l-sm bg-[#3a3a3a]"
        aria-hidden="true"
      />
      <span
        className="absolute top-[22%] -right-[3px] z-20 h-[11%] w-[3px] rounded-r-sm bg-[#3a3a3a]"
        aria-hidden="true"
      />
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2rem] border border-white/[0.14] bg-[#111] p-[0.38rem] shadow-[0_50px_100px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.12)]">
        <div
          className="absolute top-[0.55rem] left-1/2 z-10 h-[0.5rem] w-[28%] -translate-x-1/2 rounded-full bg-black/90"
          aria-hidden="true"
        />
        <div className="relative h-full overflow-hidden rounded-[1.6rem]">
          <PreviewScreen src={src} alt={alt} variant={variant} />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-2 z-10 flex justify-center"
            aria-hidden="true"
          >
            <span className="h-[0.22rem] w-[30%] rounded-full bg-white/25" />
          </div>
        </div>
      </div>
    </div>
  )
})

export const DashboardPreview = memo(function DashboardPreview({
  src,
  alt,
  variant = 'store-dashboard',
  className = '',
}) {
  return (
    <div className={cn('relative mx-auto w-full max-w-[36rem]', className)}>
      <div className="pointer-events-none absolute -inset-10 rounded-[2rem] bg-white/[0.03] blur-3xl" />
      <div className="relative aspect-[16/10] overflow-hidden rounded-[1rem] border border-white/[0.12] bg-[#111] p-[0.6rem] shadow-[0_50px_100px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.1)]">
        <div className="mb-2 flex items-center gap-1.5 px-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/12" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/12" />
        </div>
        <div className="h-[calc(100%-0.85rem)] overflow-hidden rounded-[0.45rem]">
          <PreviewScreen src={src} alt={alt} variant={variant} />
        </div>
      </div>
    </div>
  )
})

export const TabletPreview = memo(function TabletPreview({
  src,
  alt,
  variant = 'delivery-management',
  className = '',
}) {
  return (
    <div className={cn('relative mx-auto w-[min(100%,19rem)]', className)}>
      <div className="pointer-events-none absolute -inset-8 rounded-full bg-white/[0.03] blur-3xl" />
      <div className="relative aspect-[3/4] overflow-hidden rounded-[1.35rem] border border-white/[0.12] bg-[#111] p-[0.5rem] shadow-[0_45px_90px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)]">
        <div
          className="absolute top-[0.6rem] left-1/2 z-10 h-[0.26rem] w-[0.26rem] -translate-x-1/2 rounded-full bg-white/15"
          aria-hidden="true"
        />
        <div className="h-full overflow-hidden rounded-[0.9rem]">
          <PreviewScreen src={src} alt={alt} variant={variant} />
        </div>
      </div>
    </div>
  )
})

export const FeaturePreview = memo(function FeaturePreview({ type, variant, src, title }) {
  if (type === 'phone') return <PhonePreview src={src} variant={variant} alt={title} />
  if (type === 'tablet') return <TabletPreview src={src} variant={variant} alt={title} />
  return <DashboardPreview src={src} variant={variant} alt={title} />
})
