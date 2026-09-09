import { memo } from 'react'
import { cn } from '../cn'
import { DeviceUI } from './DeviceUIs'

/**
 * Screen slot — real screenshot via `src`, else themed CSS UI via `variant`.
 */
export const DeviceScreen = memo(function DeviceScreen({
  src,
  alt = '',
  variant = 'customer-app',
}) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0b0b0b]">
      {src ? (
        <img
          className="block h-full w-full object-cover object-top"
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <DeviceUI variant={variant} />
      )}
    </div>
  )
})

export const PhoneFrame = memo(function PhoneFrame({
  src,
  alt,
  className = '',
  variant = 'customer-app',
}) {
  return (
    <div
      className={cn('relative z-30 w-[clamp(4.75rem,11vw,8.25rem)]', className)}
      data-device="phone"
    >
      {/* Side buttons — reads as a real handset, not a rounded card */}
      <span
        className="absolute top-[18%] -left-[2px] z-20 h-[9%] w-[2px] rounded-l-sm bg-[#3a3a3a]"
        aria-hidden="true"
      />
      <span
        className="absolute top-[28%] -left-[2px] z-20 h-[6%] w-[2px] rounded-l-sm bg-[#3a3a3a]"
        aria-hidden="true"
      />
      <span
        className="absolute top-[22%] -right-[2px] z-20 h-[12%] w-[2px] rounded-r-sm bg-[#3a3a3a]"
        aria-hidden="true"
      />

      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.55rem] border border-white/[0.12] bg-gradient-to-b from-[#2e2e2e] via-[#151515] to-[#080808] p-[0.28rem] shadow-[0_30px_60px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.14)]">
        <div
          className="absolute top-[0.38rem] left-1/2 z-10 h-[0.42rem] w-[34%] -translate-x-1/2 rounded-full bg-black shadow-[0_0_0_1px_rgba(255,255,255,0.05)]"
          aria-hidden="true"
        />
        <div className="relative h-full overflow-hidden rounded-[1.28rem]">
          <DeviceScreen src={src} alt={alt} variant={variant} />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-1.5 z-10 flex justify-center"
            aria-hidden="true"
          >
            <span className="h-[0.18rem] w-[28%] rounded-full bg-white/25" />
          </div>
        </div>
      </div>
    </div>
  )
})

export const LaptopFrame = memo(function LaptopFrame({
  src,
  alt,
  className = '',
  variant = 'store-dashboard',
}) {
  return (
    <div className={cn('relative z-20 w-[clamp(11rem,30vw,22rem)]', className)} data-device="laptop">
      <div className="relative aspect-[16/10.1] overflow-hidden rounded-t-[0.7rem] rounded-b-[0.15rem] border border-white/[0.09] bg-gradient-to-b from-[#2c2c2c] via-[#151515] to-[#0c0c0c] p-[0.55rem] pb-[0.7rem] shadow-[0_40px_80px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.1)]">
        <div className="h-full overflow-hidden rounded-[0.2rem]">
          <DeviceScreen src={src} alt={alt} variant={variant} />
        </div>
      </div>
      <div
        className="relative mx-[-3%] h-[0.55rem] rounded-b-[0.5rem] border border-t-0 border-white/[0.06] bg-gradient-to-b from-[#1c1c1c] to-[#0e0e0e] shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
        aria-hidden="true"
      >
        <div className="absolute top-0 left-1/2 h-[0.16rem] w-[18%] -translate-x-1/2 rounded-b-[0.2rem] bg-[#252525]" />
      </div>
    </div>
  )
})

export const TabletFrame = memo(function TabletFrame({
  src,
  alt,
  className = '',
  variant = 'delivery-dashboard',
}) {
  return (
    <div className={cn('relative z-10 w-[clamp(5.5rem,14vw,10.5rem)]', className)} data-device="tablet">
      <div className="relative aspect-[3/4] overflow-hidden rounded-[1.05rem] border border-white/[0.1] bg-gradient-to-b from-[#2a2a2a] via-[#141414] to-[#0a0a0a] p-[0.4rem] shadow-[0_28px_55px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)]">
        <div
          className="absolute top-[0.48rem] left-1/2 z-10 h-[0.24rem] w-[0.24rem] -translate-x-1/2 rounded-full bg-[#1a1a1a] shadow-[0_0_0_1px_rgba(255,255,255,0.06)]"
          aria-hidden="true"
        />
        <div className="h-full overflow-hidden rounded-[0.62rem]">
          <DeviceScreen src={src} alt={alt} variant={variant} />
        </div>
      </div>
    </div>
  )
})
