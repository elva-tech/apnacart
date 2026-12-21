import { memo } from 'react'
import { cn } from '../cn'

/**
 * Feature / Hero mock UIs — filled, readable, no empty grey slabs.
 * Sized to clip cleanly inside phone / tablet / dashboard frames.
 */

function Screen({ children, className = '' }) {
  return (
    <div
      className={cn(
        'flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#0e0e0e] text-white',
        className,
      )}
    >
      {children}
    </div>
  )
}

function StatusBar({ title, right }) {
  return (
    <div className="flex shrink-0 items-center justify-between gap-2 border-b border-white/[0.06] px-2.5 py-2">
      <p className="truncate text-[0.58rem] font-semibold tracking-[-0.02em] text-white/90">{title}</p>
      {right}
    </div>
  )
}

function Pill({ children, active }) {
  return (
    <span
      className={cn(
        'shrink-0 rounded-full px-2 py-0.5 text-[0.48rem] font-medium',
        active ? 'bg-white text-black' : 'bg-white/[0.08] text-white/55',
      )}
    >
      {children}
    </span>
  )
}

function ListRow({ swatch, title, meta, trailing }) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-white/[0.045] px-2 py-1.5">
      <span className={cn('h-7 w-7 shrink-0 rounded-md', swatch)} aria-hidden />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[0.55rem] font-medium text-white/90">{title}</p>
        {meta ? <p className="truncate text-[0.42rem] text-white/40">{meta}</p> : null}
      </div>
      {trailing}
    </div>
  )
}

/** Customer ordering — grocery storefront, fills the phone. */
const CustomerApp = memo(function CustomerApp() {
  const products = [
    { name: 'Amul Milk 1L', price: '₹58', tag: 'Fresh', tone: 'bg-sky-400/35' },
    { name: 'Brown Bread', price: '₹45', tag: 'Bakery', tone: 'bg-amber-300/35' },
    { name: 'Farm Eggs ×12', price: '₹84', tag: 'Protein', tone: 'bg-emerald-400/35' },
    { name: 'Basmati 5kg', price: '₹520', tag: 'Staple', tone: 'bg-orange-300/30' },
    { name: 'Sunflower Oil', price: '₹168', tag: 'Kitchen', tone: 'bg-yellow-300/30' },
    { name: 'Atta 5kg', price: '₹248', tag: 'Staple', tone: 'bg-lime-300/30' },
  ]

  return (
    <Screen>
      <div className="flex shrink-0 items-center justify-between px-2.5 pt-2.5 pb-1.5">
        <div className="min-w-0">
          <p className="text-[0.4rem] uppercase tracking-[0.14em] text-white/40">Deliver to</p>
          <p className="truncate text-[0.58rem] font-semibold text-white/90">Green Park · 12 min</p>
        </div>
        <span className="rounded-full bg-white/10 px-2 py-1 text-[0.42rem] text-white/70">Neha</span>
      </div>

      <div className="mx-2.5 mb-2 flex shrink-0 items-center gap-1.5 rounded-lg bg-white/[0.07] px-2 py-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-white/35" />
        <span className="text-[0.48rem] text-white/45">Search milk, bread, atta…</span>
      </div>

      <div className="mb-2 flex shrink-0 gap-1 overflow-hidden px-2.5">
        <Pill active>All</Pill>
        <Pill>Dairy</Pill>
        <Pill>Bakery</Pill>
        <Pill>Staples</Pill>
      </div>

      <div className="mx-2.5 mb-2 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-emerald-500/25 via-white/[0.06] to-transparent px-3 py-2.5">
        <p className="text-[0.42rem] font-medium uppercase tracking-[0.12em] text-emerald-200/80">
          Today only
        </p>
        <p className="mt-0.5 text-[0.7rem] font-semibold tracking-[-0.02em] text-white">
          Free delivery over ₹299
        </p>
        <p className="mt-0.5 text-[0.42rem] text-white/50">On 180+ everyday essentials</p>
      </div>

      <div className="min-h-0 flex-1 space-y-1.5 overflow-hidden px-2.5">
        {products.map((p) => (
          <div
            key={p.name}
            className="flex items-center gap-2 rounded-xl border border-white/[0.05] bg-white/[0.04] p-1.5"
          >
            <div className={cn('flex h-10 w-10 shrink-0 items-end rounded-lg p-1', p.tone)}>
              <span className="rounded bg-black/35 px-1 text-[0.32rem] text-white/80">{p.tag}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[0.55rem] font-medium text-white/90">{p.name}</p>
              <p className="text-[0.42rem] text-white/40">In stock · 30–40 min</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-[0.55rem] font-semibold text-white">{p.price}</p>
              <span className="mt-0.5 inline-block rounded-md bg-white px-1.5 py-0.5 text-[0.38rem] font-bold text-black">
                ADD
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-1.5 flex shrink-0 items-center justify-between border-t border-white/[0.06] bg-[#141414] px-2.5 py-2">
        <div>
          <p className="text-[0.42rem] text-white/45">3 items</p>
          <p className="text-[0.62rem] font-semibold text-white">₹187</p>
        </div>
        <span className="rounded-lg bg-white px-3 py-1.5 text-[0.48rem] font-bold tracking-wide text-black">
          View cart
        </span>
      </div>
    </Screen>
  )
})

const StoreDashboard = memo(function StoreDashboard() {
  return (
    <Screen>
      <StatusBar
        title="Store Dashboard"
        right={
          <div className="flex gap-1">
            <Pill active>Live</Pill>
            <Pill>Today</Pill>
          </div>
        }
      />
      <div className="grid shrink-0 grid-cols-3 gap-1.5 px-2.5 pt-2.5">
        {[
          ['₹42.8k', 'Sales'],
          ['186', 'Orders'],
          ['12m', 'Avg ETA'],
        ].map(([v, l]) => (
          <div key={l} className="rounded-xl bg-white/[0.05] px-2 py-2">
            <p className="text-[0.4rem] text-white/40">{l}</p>
            <p className="text-[0.78rem] font-semibold tracking-tight text-white">{v}</p>
          </div>
        ))}
      </div>
      <p className="shrink-0 px-2.5 pt-2.5 text-[0.42rem] font-medium uppercase tracking-[0.14em] text-white/35">
        Live queue
      </p>
      <div className="min-h-0 flex-1 space-y-1.5 overflow-hidden px-2.5 pt-1.5 pb-2.5">
        <ListRow
          swatch="bg-emerald-400/40"
          title="#1842 · Neha Sharma"
          meta="Packed · 4 items · Sector 12"
          trailing={<span className="text-[0.4rem] text-emerald-300/90">Ready</span>}
        />
        <ListRow
          swatch="bg-amber-300/40"
          title="#1841 · Rahul Verma"
          meta="Preparing · 7 items"
          trailing={<span className="text-[0.4rem] text-amber-200/90">Kitchen</span>}
        />
        <ListRow
          swatch="bg-sky-400/40"
          title="#1840 · Ananya Iyer"
          meta="Out for delivery · Aman"
          trailing={<span className="text-[0.4rem] text-sky-300/90">Live</span>}
        />
        <ListRow
          swatch="bg-white/15"
          title="#1839 · Kabir Singh"
          meta="Delivered · 11:42"
          trailing={<span className="text-[0.4rem] text-white/40">Done</span>}
        />
        <ListRow
          swatch="bg-white/15"
          title="#1838 · Meera Joshi"
          meta="Delivered · 11:18"
          trailing={<span className="text-[0.4rem] text-white/40">Done</span>}
        />
      </div>
    </Screen>
  )
})

const DeliveryDashboard = memo(function DeliveryDashboard() {
  return (
    <Screen>
      <StatusBar title="Delivery Desk" right={<Pill active>12 live</Pill>} />
      <div className="relative mx-2.5 mt-2.5 h-[30%] min-h-[5.5rem] shrink-0 overflow-hidden rounded-xl bg-[#161616]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(56,189,248,0.18),transparent_45%),radial-gradient(circle_at_70%_65%,rgba(52,211,153,0.16),transparent_40%)]" />
        <div className="absolute inset-3 rounded-lg border border-dashed border-white/10" />
        <span className="absolute top-[28%] left-[22%] h-2 w-2 rounded-full bg-sky-300 shadow-[0_0_10px_rgba(125,211,252,0.8)]" />
        <span className="absolute top-[48%] left-[52%] h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.8)]" />
        <span className="absolute top-[62%] left-[68%] h-2 w-2 rounded-full bg-amber-300" />
        <div className="absolute top-[34%] left-[26%] h-px w-[28%] rotate-12 bg-white/25" />
        <div className="absolute right-2 bottom-2 rounded-md bg-black/50 px-1.5 py-0.5 text-[0.4rem] text-white/70">
          Zone map
        </div>
      </div>
      <p className="shrink-0 px-2.5 pt-2 text-[0.42rem] font-medium uppercase tracking-[0.14em] text-white/35">
        Riders
      </p>
      <div className="min-h-0 flex-1 space-y-1.5 overflow-hidden px-2.5 pt-1.5 pb-2.5">
        <ListRow swatch="bg-sky-400/45" title="Aman · Bike" meta="3 stops · ETA 14m · Zone A" trailing={<Pill active>Busy</Pill>} />
        <ListRow swatch="bg-emerald-400/45" title="Priya · Scooter" meta="2 stops · ETA 9m · Zone B" trailing={<Pill active>Busy</Pill>} />
        <ListRow swatch="bg-white/15" title="Warehouse hub" meta="8 pending pickups" trailing={<span className="text-[0.4rem] text-white/45">Queue</span>} />
        <ListRow swatch="bg-sky-400/30" title="Dev · Bike" meta="1 stop · ETA 6m · Zone C" trailing={<Pill active>Busy</Pill>} />
        <ListRow swatch="bg-amber-300/35" title="Neha · Cycle" meta="4 stops · ETA 22m · Zone D" trailing={<Pill>Queued</Pill>} />
      </div>
    </Screen>
  )
})

const CustomerDatabase = memo(function CustomerDatabase() {
  return (
    <Screen>
      <StatusBar title="Customers" right={<Pill>1,248</Pill>} />
      <div className="flex shrink-0 gap-1.5 px-2.5 pt-2.5">
        <div className="flex h-7 flex-1 items-center rounded-lg bg-white/[0.06] px-2 text-[0.48rem] text-white/40">
          Search name, phone…
        </div>
        <span className="flex h-7 items-center rounded-lg bg-white px-2.5 text-[0.48rem] font-semibold text-black">
          Filter
        </span>
      </div>
      <div className="min-h-0 flex-1 space-y-1.5 overflow-hidden px-2.5 pt-2 pb-2.5">
        <ListRow swatch="bg-violet-400/40" title="Neha Sharma" meta="12 orders · VIP · ₹18.4k LTV" trailing={<span className="text-[0.4rem] text-violet-200/90">VIP</span>} />
        <ListRow swatch="bg-white/15" title="Rahul Verma" meta="Last order 2d ago · WhatsApp" trailing={<span className="text-[0.4rem] text-white/45">Active</span>} />
        <ListRow swatch="bg-emerald-400/35" title="Ananya Iyer" meta="8 orders · repeat weekly" trailing={<span className="text-[0.4rem] text-emerald-200/90">Hot</span>} />
        <ListRow swatch="bg-sky-400/35" title="Kabir Singh" meta="New · first order today" trailing={<span className="text-[0.4rem] text-sky-200/90">New</span>} />
        <ListRow swatch="bg-white/12" title="Meera Joshi" meta="5 orders · prefers evening" trailing={<span className="text-[0.4rem] text-white/45">Active</span>} />
        <ListRow swatch="bg-white/10" title="Arjun Patel" meta="Inactive · 21 days" trailing={<span className="text-[0.4rem] text-white/35">Cold</span>} />
      </div>
    </Screen>
  )
})

const Analytics = memo(function Analytics() {
  const bars = [32, 48, 40, 62, 54, 78, 68, 88]
  const line = [28, 42, 38, 55, 50, 70, 64, 82]
  return (
    <Screen>
      <StatusBar
        title="Analytics"
        right={
          <div className="flex gap-1">
            <Pill active>7D</Pill>
            <Pill>30D</Pill>
          </div>
        }
      />
      <div className="relative mx-2.5 mt-2.5 flex h-[38%] min-h-[7rem] shrink-0 flex-col overflow-hidden rounded-xl border border-white/[0.06] bg-[#141414] px-2 pt-2 pb-1.5">
        <div className="mb-1 flex shrink-0 items-center justify-between">
          <p className="text-[0.42rem] font-medium text-white/70">Orders · Revenue</p>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-[0.36rem] text-white/50">
              <i className="inline-block h-1 w-2 rounded-sm bg-white/50" /> Orders
            </span>
            <span className="flex items-center gap-1 text-[0.36rem] text-emerald-300/80">
              <i className="inline-block h-0.5 w-2 rounded-full bg-emerald-300" /> Revenue
            </span>
          </div>
        </div>
        <div className="relative min-h-0 flex-1">
          {/* Grid lines */}
          <div className="pointer-events-none absolute inset-x-0 top-0 bottom-3 flex flex-col justify-between">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="border-t border-white/[0.06]" />
            ))}
          </div>
          {/* Bars */}
          <div className="absolute inset-x-0 bottom-3 top-1 flex items-end gap-1 px-0.5">
            {bars.map((h, i) => (
              <div key={i} className="flex flex-1 items-end justify-center">
                <div
                  className="w-[70%] rounded-t-sm bg-gradient-to-t from-white/10 to-white/45"
                  style={{ height: `${h}%` }}
                  aria-hidden
                />
              </div>
            ))}
          </div>
          {/* Line chart overlay */}
          <svg
            className="pointer-events-none absolute inset-x-0 bottom-3 top-1"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            <polyline
              fill="none"
              stroke="rgb(110 231 183)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              points={line
                .map((y, i) => `${(i / (line.length - 1)) * 100},${100 - y}`)
                .join(' ')}
            />
            {line.map((y, i) => (
              <circle
                key={i}
                cx={(i / (line.length - 1)) * 100}
                cy={100 - y}
                r="1.4"
                fill="rgb(110 231 183)"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          <div className="absolute inset-x-0 bottom-0 flex justify-between px-0.5 text-[0.32rem] text-white/35">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S', 'M'].map((d, i) => (
              <span key={i} className="w-[12.5%] text-center">
                {d}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-2 content-start gap-1.5 overflow-hidden p-2.5">
        {[
          ['Conversion', '4.8%', '+0.6%'],
          ['Repeat rate', '38%', '+4%'],
          ['AOV', '₹226', '+₹18'],
          ['Deliveries', '1,204', '7d'],
          ['New users', '84', 'Today'],
          ['Revenue', '₹2.8L', '7d'],
        ].map(([label, value, note]) => (
          <div key={label} className="rounded-xl bg-white/[0.05] p-2">
            <p className="text-[0.4rem] text-white/40">{label}</p>
            <p className="text-[0.85rem] font-semibold tracking-tight text-white">{value}</p>
            <p className="text-[0.38rem] text-emerald-300/80">{note}</p>
          </div>
        ))}
      </div>
    </Screen>
  )
})

const OrderTracking = memo(function OrderTracking() {
  const steps = [
    ['Ordered', '10:14 AM', true],
    ['Packed at store', '10:28 AM', true],
    ['Picked by Aman', '10:41 AM', true],
    ['On the way', 'Now', true],
    ['Delivered', 'ETA 12 min', false],
  ]
  return (
    <Screen>
      <StatusBar title="Track order" right={<Pill active>#1842</Pill>} />
      <div className="mx-2.5 mt-2.5 shrink-0 rounded-xl bg-white/[0.05] p-2.5">
        <p className="text-[0.4rem] uppercase tracking-[0.12em] text-white/40">Drop-off</p>
        <p className="mt-0.5 text-[0.62rem] font-semibold text-white">Flat 4B, Green Park</p>
        <p className="mt-0.5 text-[0.45rem] text-white/45">3 items · Paid via UPI</p>
      </div>
      <div className="min-h-0 flex-1 space-y-2.5 overflow-hidden border-l border-white/10 px-2.5 py-3 ml-4">
        {steps.map(([label, time, done]) => (
          <div key={label} className="relative pl-3">
            <span
              className={cn(
                'absolute -left-[0.28rem] top-1 h-2 w-2 rounded-full ring-2 ring-[#0e0e0e]',
                done ? 'bg-emerald-400' : 'bg-white/25',
              )}
            />
            <p className={cn('text-[0.58rem] font-medium', done ? 'text-white/90' : 'text-white/40')}>
              {label}
            </p>
            <p className="text-[0.42rem] text-white/40">{time}</p>
          </div>
        ))}
      </div>
      <div className="shrink-0 border-t border-white/[0.06] bg-[#141414] px-2.5 py-2.5">
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="text-[0.4rem] uppercase tracking-[0.12em] text-white/40">ETA</p>
            <p className="text-[1.05rem] font-semibold tracking-tight text-white">12 min</p>
            <p className="text-[0.45rem] text-white/50">Rider Aman · 0.8 km away</p>
          </div>
          <span className="rounded-lg bg-white px-2.5 py-1.5 text-[0.45rem] font-bold text-black">
            Call
          </span>
        </div>
      </div>
    </Screen>
  )
})

const Notifications = memo(function Notifications() {
  return (
    <Screen>
      <StatusBar title="Notifications" right={<Pill active>5 new</Pill>} />
      <div className="min-h-0 flex-1 space-y-1.5 overflow-hidden px-2.5 py-2.5">
        <ListRow swatch="bg-emerald-400/45" title="Order ready for pickup" meta="#1842 · packing complete" trailing={<span className="text-[0.38rem] text-white/35">2m</span>} />
        <ListRow swatch="bg-amber-300/45" title="Low stock alert" meta="Amul Milk 1L · only 4 left" trailing={<span className="text-[0.38rem] text-white/35">8m</span>} />
        <ListRow swatch="bg-sky-400/45" title="New order placed" meta="Neha · ₹486 · UPI paid" trailing={<span className="text-[0.38rem] text-white/35">12m</span>} />
        <ListRow swatch="bg-white/15" title="Delivery delayed" meta="Rider Aman · ETA +6 min" trailing={<span className="text-[0.38rem] text-white/35">18m</span>} />
        <ListRow swatch="bg-emerald-400/30" title="Payment received" meta="UPI · ₹486 · #1842" trailing={<span className="text-[0.38rem] text-white/35">21m</span>} />
        <ListRow swatch="bg-white/10" title="Refund processed" meta="#1831 · ₹120 credited" trailing={<span className="text-[0.38rem] text-white/35">1h</span>} />
      </div>
      <div className="shrink-0 border-t border-white/[0.08] bg-[#161616] px-2.5 py-2.5">
        <p className="mb-1.5 text-center text-[0.4rem] font-medium uppercase tracking-[0.14em] text-white/45">
          Channels
        </p>
        <div className="flex justify-center gap-1.5">
          <span className="rounded-full bg-white px-2.5 py-1 text-[0.48rem] font-semibold text-black">
            Push
          </span>
          <span className="rounded-full bg-sky-400/25 px-2.5 py-1 text-[0.48rem] font-semibold text-sky-100">
            SMS
          </span>
          <span className="rounded-full bg-emerald-400/25 px-2.5 py-1 text-[0.48rem] font-semibold text-emerald-100">
            WhatsApp
          </span>
        </div>
      </div>
    </Screen>
  )
})

const Inventory = memo(function Inventory() {
  return (
    <Screen>
      <StatusBar title="Inventory" right={<Pill>Stock</Pill>} />
      <div className="grid shrink-0 grid-cols-3 gap-1.5 px-2.5 pt-2.5">
        {[
          ['86', 'SKUs'],
          ['6', 'Low'],
          ['2', 'Critical'],
        ].map(([v, l]) => (
          <div key={l} className="rounded-xl bg-white/[0.05] py-2 text-center">
            <p className="text-[0.78rem] font-semibold text-white">{v}</p>
            <p className="text-[0.38rem] text-white/40">{l}</p>
          </div>
        ))}
      </div>
      <div className="min-h-0 flex-1 space-y-1.5 overflow-hidden px-2.5 pt-2 pb-2.5">
        <ListRow swatch="bg-amber-300/45" title="Amul Milk 1L" meta="4 left · reorder suggested" trailing={<span className="text-[0.4rem] text-amber-200">Low</span>} />
        <ListRow swatch="bg-emerald-400/40" title="Whole wheat bread" meta="42 in stock" trailing={<span className="text-[0.4rem] text-emerald-200">OK</span>} />
        <ListRow swatch="bg-emerald-400/40" title="Eggs · Pack of 12" meta="18 in stock" trailing={<span className="text-[0.4rem] text-emerald-200">OK</span>} />
        <ListRow swatch="bg-rose-400/45" title="Basmati Rice 5kg" meta="2 left · critical" trailing={<span className="text-[0.4rem] text-rose-200">Crit</span>} />
        <ListRow swatch="bg-white/12" title="Cooking Oil 1L" meta="26 in stock" trailing={<span className="text-[0.4rem] text-white/45">OK</span>} />
        <ListRow swatch="bg-white/12" title="Sugar 1kg" meta="61 in stock" trailing={<span className="text-[0.4rem] text-white/45">OK</span>} />
      </div>
    </Screen>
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

export const DeviceUI = memo(function DeviceUI({ variant = 'customer-app', className = '' }) {
  const Comp = UI_BY_VARIANT[variant] || CustomerApp
  return (
    <div className={cn('h-full w-full', className)}>
      <Comp />
    </div>
  )
})
