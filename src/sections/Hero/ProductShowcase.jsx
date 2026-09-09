import { PhoneFrame, LaptopFrame, TabletFrame } from '../../components/devices/DeviceFrames'

/**
 * Layered device composition for Hero.
 * Laptop sits center; phone + tablet peek clearly on both sides (tablet was
 * previously buried under an oversized laptop).
 */
export default function ProductShowcase() {
  return (
    <div className="relative flex w-full items-center justify-center" aria-hidden="true">
      <div className="relative mx-auto h-[clamp(13rem,46vh,28rem)] w-full max-w-[40rem]">
        <div
          className="absolute top-[58%] left-[2%] z-30 -translate-y-1/2 sm:left-[4%]"
          data-slot="phone"
        >
          <div data-spin-in data-spin="phone" style={{ transformStyle: 'preserve-3d' }}>
            <div data-float>
              <PhoneFrame variant="customer-app" />
            </div>
          </div>
        </div>

        <div
          className="absolute top-[48%] left-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
          data-slot="laptop"
        >
          <div data-spin-in data-spin="laptop" style={{ transformStyle: 'preserve-3d' }}>
            <div data-float>
              <LaptopFrame variant="store-dashboard" />
            </div>
          </div>
        </div>

        <div
          className="absolute top-[36%] right-[1%] z-[25] -translate-y-1/2 sm:right-[3%]"
          data-slot="tablet"
        >
          <div data-spin-in data-spin="tablet" style={{ transformStyle: 'preserve-3d' }}>
            <div data-float>
              <TabletFrame variant="delivery-dashboard" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
