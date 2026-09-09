import { memo } from 'react'
import { cn } from '../cn'

/** Tiny UI chrome shared by mock screens — CSS only, no images. */
function Bar({ className = '' }) {
  return <div className={cn('h-[3px] rounded-full bg-white/15', className)} aria-hidden="true" />
}

function Chip({ children, active }) {
  return (
    <span
      className={cn(
        'rounded px-1.5 py-0.5 text-[0.42rem] font-medium tracking-wide',
        active ? 'bg-white/15 text-white/90' : 'bg-white/[0.06] text-white/45',
      )}
    >
      {children}
    </span>
  )
}

function Row({ title, meta, accent }) {
  return (
    <div className="flex items-center gap-1.5 rounded-md bg-white/[0.04] px-1.5 py-1">
      <span
        className={cn('h-4 w-4 shrink-0 rounded', accent || 'bg-white/10')}
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[0.48rem] font-medium text-white/80">{title}</p>
        {meta ? <p className="truncate text-[0.38rem] text-white/35">{meta}</p> : null}
      </div>
    </div>
  )
}

function ScreenShell({ children, className = '', pad = 'p-2' }) {
  return (
    <div
      className={cn(
        'flex h-full w-full flex-col overflow-hidden bg-[#0c0c0c]',
        'bg-[radial-gradient(ellipse_90%_50%_at_50%_0%,rgba(255,255,255,0.06),transparent_50%)]',
        pad,
        className,
      )}
    >
      {children}
    </div>
  )
}

const CustomerApp = memo(function CustomerApp() {
  return (
    <ScreenShell>
      <div className="mb-1.5 flex items-center justify-between">
        <Bar className="w-[34%]" />
        <span className="text-[0.4rem] text-white/40">ApnaCart</span>
      </div>
      <div className="mb-1.5 h-8 rounded-md bg-gradient-to-br from-white/12 to-white/[0.03]" />
      <div className="mb-1.5 flex gap-1">
        <Chip active>Grocery</Chip>
        <Chip>Dairy</Chip>
        <Chip>Snacks</Chip>
      </div>
      <div className="grid grid-cols-2 gap-1">
        <div className="aspect-square rounded-md bg-white/[0.06]" />
        <div className="aspect-square rounded-md bg-white/[0.06]" />
        <div className="aspect-square rounded-md bg-white/[0.05]" />
        <div className="aspect-square rounded-md bg-white/[0.05]" />
      </div>
      <div className="mt-auto flex items-center justify-between rounded-md bg-white/10 px-1.5 py-1">
        <span className="text-[0.42rem] text-white/70">2 items</span>
        <span className="rounded bg-white/90 px-1.5 py-0.5 text-[0.38rem] font-semibold text-black">
          Cart
        </span>
      </div>
    </ScreenShell>
  )
})

const StoreDashboard = memo(function StoreDashboard() {
  return (
    <ScreenShell pad="p-2.5" className="gap-1.5">
      <div className="flex items-center justify-between">
        <Bar className="w-[22%]" />
        <div className="flex gap-1">
          <Chip active>Live</Chip>
          <Chip>Today</Chip>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {['₹42k', '186', '12m'].map((v, i) => (
          <div key={v} className="rounded-md bg-white/[0.05] px-1.5 py-1.5">
            <p className="text-[0.38rem] text-white/35">{['Sales', 'Orders', 'Avg'][i]}</p>
            <p className="text-[0.62rem] font-medium text-white/85">{v}</p>
          </div>
        ))}
      </div>
      <div className="min-h-0 flex-1 space-y-1 overflow-hidden">
        <Row title="Order #1842" meta="Packed · 4 items" accent="bg-emerald-400/40" />
        <Row title="Order #1841" meta="Preparing" accent="bg-amber-300/35" />
        <Row title="Order #1840" meta="Out for delivery" accent="bg-sky-400/35" />
        <Row title="Order #1839" meta="Delivered" accent="bg-white/15" />
      </div>
    </ScreenShell>
  )
})

const DeliveryDashboard = memo(function DeliveryDashboard() {
  return (
    <ScreenShell>
      <div className="mb-1.5 flex items-center justify-between">
        <Bar className="w-[40%]" />
        <Chip active>Routes</Chip>
      </div>
      <div className="relative mb-1.5 h-16 overflow-hidden rounded-md bg-white/[0.05]">
        <div className="absolute inset-2 rounded border border-dashed border-white/10" />
        <div className="absolute top-1/3 left-1/4 h-1.5 w-1.5 rounded-full bg-sky-300/80" />
        <div className="absolute top-1/2 left-1/2 h-1.5 w-1.5 rounded-full bg-emerald-300/80" />
        <div className="absolute right-1/4 bottom-1/4 h-1.5 w-1.5 rounded-full bg-amber-300/70" />
        <div className="absolute top-[38%] left-[28%] h-px w-[28%] rotate-12 bg-white/25" />
      </div>
      <div className="space-y-1">
        <Row title="Rider · Aman" meta="3 stops · ETA 14m" accent="bg-sky-400/40" />
        <Row title="Rider · Priya" meta="2 stops · ETA 9m" accent="bg-emerald-400/40" />
        <Row title="Hub · Warehouse" meta="8 pending pickups" accent="bg-white/15" />
      </div>
    </ScreenShell>
  )
})

const CustomerDatabase = memo(function CustomerDatabase() {
  return (
    <ScreenShell pad="p-2.5" className="gap-1.5">
      <div className="flex items-center justify-between">
        <Bar className="w-[28%]" />
        <Chip>1,248 customers</Chip>
      </div>
      <div className="flex gap-1">
        <Bar className="h-6 flex-1 rounded-md bg-white/[0.05]" />
        <span className="rounded-md bg-white/10 px-2 text-[0.42rem] leading-6 text-white/70">
          Search
        </span>
      </div>
      <div className="space-y-1">
        <Row title="Neha Sharma" meta="12 orders · VIP" accent="bg-violet-400/35" />
        <Row title="Rahul Verma" meta="Last order 2d ago" accent="bg-white/12" />
        <Row title="Ananya Iyer" meta="WhatsApp linked" accent="bg-emerald-400/30" />
        <Row title="Kabir Singh" meta="New · today" accent="bg-sky-400/30" />
      </div>
    </ScreenShell>
  )
})

const Analytics = memo(function Analytics() {
  return (
    <ScreenShell pad="p-2.5" className="gap-1.5">
      <div className="flex items-center justify-between">
        <Bar className="w-[24%]" />
        <div className="flex gap-1">
          <Chip active>7D</Chip>
          <Chip>30D</Chip>
        </div>
      </div>
      <div className="flex h-14 items-end gap-1 rounded-md bg-white/[0.03] px-2 pb-2 pt-3">
        {[40, 55, 35, 70, 48, 82, 60].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm bg-white/20"
            style={{ height: `${h}%` }}
            aria-hidden="true"
          />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <div className="rounded-md bg-white/[0.05] p-1.5">
          <p className="text-[0.38rem] text-white/35">Conversion</p>
          <p className="text-[0.7rem] font-medium text-white/85">4.8%</p>
        </div>
        <div className="rounded-md bg-white/[0.05] p-1.5">
          <p className="text-[0.38rem] text-white/35">Repeat</p>
          <p className="text-[0.7rem] font-medium text-white/85">38%</p>
        </div>
      </div>
    </ScreenShell>
  )
})

const OrderTracking = memo(function OrderTracking() {
  return (
    <ScreenShell>
      <div className="mb-1.5 flex items-center justify-between">
        <Bar className="w-[30%]" />
        <Chip active>#1842</Chip>
      </div>
      <div className="mb-2 space-y-1.5 border-l border-white/10 pl-2">
        {[
          ['Ordered', true],
          ['Packed', true],
          ['On the way', true],
          ['Delivered', false],
        ].map(([label, done]) => (
          <div key={label} className="relative flex items-center gap-1.5">
            <span
              className={cn(
                'absolute -left-[0.7rem] h-1.5 w-1.5 rounded-full',
                done ? 'bg-emerald-400/80' : 'bg-white/20',
              )}
            />
            <span className={cn('text-[0.48rem]', done ? 'text-white/80' : 'text-white/35')}>
              {label}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-auto rounded-md bg-white/[0.06] p-1.5">
        <p className="text-[0.4rem] text-white/40">ETA</p>
        <p className="text-[0.65rem] font-medium text-white/85">12 min</p>
        <p className="mt-0.5 text-[0.38rem] text-white/35">Rider · Aman · 0.8 km away</p>
      </div>
    </ScreenShell>
  )
})

const Notifications = memo(function Notifications() {
  return (
    <ScreenShell>
      <div className="mb-1.5 flex items-center justify-between">
        <Bar className="w-[36%]" />
        <Chip active>3 new</Chip>
      </div>
      <div className="space-y-1">
        <Row title="Order ready" meta="Packing complete · #1842" accent="bg-emerald-400/40" />
        <Row title="Low stock" meta="Amul Milk 1L · 4 left" accent="bg-amber-300/40" />
        <Row title="New order" meta="Customer · Neha" accent="bg-sky-400/40" />
        <Row title="Delivery delayed" meta="Rider ETA +6m" accent="bg-white/12" />
      </div>
      <div className="mt-auto flex justify-center pt-1">
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[0.38rem] text-white/50">
          Push · SMS · WhatsApp
        </span>
      </div>
    </ScreenShell>
  )
})

const Inventory = memo(function Inventory() {
  return (
    <ScreenShell pad="p-2.5" className="gap-1.5">
      <div className="flex items-center justify-between">
        <Bar className="w-[26%]" />
        <Chip>Stock</Chip>
      </div>
      <div className="space-y-1">
        <Row title="Amul Milk 1L" meta="4 left · reorder" accent="bg-amber-300/40" />
        <Row title="Bread · Whole wheat" meta="42 in stock" accent="bg-emerald-400/35" />
        <Row title="Eggs · Pack of 12" meta="18 in stock" accent="bg-emerald-400/35" />
        <Row title="Basmati Rice 5kg" meta="2 left · critical" accent="bg-rose-400/40" />
      </div>
      <div className="mt-auto grid grid-cols-2 gap-1">
        <div className="rounded-md bg-white/[0.05] p-1.5 text-center">
          <p className="text-[0.55rem] font-medium text-white/80">86</p>
          <p className="text-[0.35rem] text-white/35">SKUs</p>
        </div>
        <div className="rounded-md bg-white/[0.05] p-1.5 text-center">
          <p className="text-[0.55rem] font-medium text-amber-200/80">6</p>
          <p className="text-[0.35rem] text-white/35">Low stock</p>
        </div>
      </div>
    </ScreenShell>
  )
})

const UI_BY_VARIANT = {
  'customer-app': CustomerApp,
  'store-dashboard': StoreDashboard,
  'delivery-management': DeliveryDashboard,
  'delivery-dashboard': DeliveryDashboard,
  'customer-database': CustomerDatabase,
  analytics: Analytics,
  'order-tracking': OrderTracking,
  notifications: Notifications,
  'inventory-visibility': Inventory,
}

/**
 * Feature / hero screen content. Pure CSS — cheap to paint, no assets.
 * `variant` matches feature ids (or hero aliases).
 */
export const DeviceUI = memo(function DeviceUI({ variant = 'customer-app', className = '' }) {
  const Comp = UI_BY_VARIANT[variant] || CustomerApp
  return (
    <div className={cn('h-full w-full', className)}>
      <Comp />
    </div>
  )
})
