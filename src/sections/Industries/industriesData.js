/**
 * Section 7 — cinematic MacBook portal into the ApnaCart ecosystem.
 *
 * PHASES maps the single pinned scroll progress (0..1) to the scenes:
 *   closed laptop → lid opens → screen boots → dolly through display →
 *   six industry worlds → exit fade.
 *
 * Shared between the 3D canvas (camera/lid/boot) and the DOM timeline
 * (veil, industry scenes, outro) so both always stay in sync.
 */
export const PHASES = {
  lidStart: 0.03,
  lidEnd: 0.1,
  bootStart: 0.11,
  bootEnd: 0.16,
  dollyStart: 0.17,
  dollyEnd: 0.24,
  // Most of the scrub is spent inside the six industry worlds so each
  // step gets a clear reading break instead of flashing past.
  worldStart: 0.24,
  worldEnd: 0.96,
}

/** ONLY the six PRD industries — do not add more. */
export const INDUSTRIES = [
  {
    id: 'grocery',
    number: '01',
    name: 'Grocery Stores',
    tagline: 'Fresh aisles, made digital',
    description:
      'Daily essentials at doorstep speed — inventory, slots and reorders stay in sync on their own.',
    accent: '#7fd6a8',
    tint: 'rgba(96, 190, 140, 0.09)',
    rows: [
      { label: 'Live inventory', value: '1,284 SKUs synced this hour', status: 'Live' },
      { label: 'Delivery slots', value: 'Same-day across 18 zones', status: 'Open' },
      { label: 'Smart reorder', value: 'Weekly baskets rebuilt automatically', status: 'Auto' },
    ],
  },
  {
    id: 'supermarkets',
    number: '02',
    name: 'Supermarkets',
    tagline: 'Every aisle, one system',
    description:
      'From POS to doorstep, one operating layer runs the entire floor — at any scale.',
    accent: '#7fb4e8',
    tint: 'rgba(100, 150, 210, 0.09)',
    rows: [
      { label: 'Multi-branch stock', value: 'Aisle-level accuracy across 12 stores', status: 'Synced' },
      { label: 'Bulk pricing', value: 'Tiered offers applied at checkout', status: 'Active' },
      { label: 'Peak-hour flow', value: '2,400 orders routed without queues', status: 'Stable' },
    ],
  },
  {
    id: 'organic',
    number: '03',
    name: 'Organic Stores',
    tagline: 'Farm-fresh, traced to source',
    description:
      'Provenance, seasonality and conscious delivery — built into every order.',
    accent: '#b9d97f',
    tint: 'rgba(150, 185, 90, 0.09)',
    rows: [
      { label: 'Batch traceability', value: 'Farm-to-shelf journey on every item', status: 'Verified' },
      { label: 'Seasonal catalog', value: 'Collections rotate with harvests', status: 'Curated' },
      { label: 'Green delivery', value: 'Low-emission routes preferred', status: 'On' },
    ],
  },
  {
    id: 'bakeries',
    number: '04',
    name: 'Bakeries',
    tagline: 'Baked at dawn, booked at night',
    description:
      'Pre-orders, batch counts and morning windows — so nothing goes stale.',
    accent: '#e8bf7f',
    tint: 'rgba(205, 160, 95, 0.09)',
    rows: [
      { label: 'Pre-orders', value: 'Tomorrow’s batch 82% reserved', status: 'Filling' },
      { label: 'Batch counts', value: 'Croissants: 140 of 160 left', status: 'Fresh' },
      { label: 'Morning windows', value: '6–9 AM doorstep slots', status: 'Open' },
    ],
  },
  {
    id: 'pharmacies',
    number: '05',
    name: 'Pharmacies',
    tagline: 'Care, delivered responsibly',
    description:
      'Prescriptions, compliance and cold-chain — handled with clinical precision.',
    accent: '#7fd9d4',
    tint: 'rgba(95, 185, 180, 0.09)',
    rows: [
      { label: 'Prescription intake', value: 'Uploads verified by a pharmacist', status: 'Checked' },
      { label: 'Substitutes', value: 'Approved generics suggested', status: 'Safe' },
      { label: 'Cold-chain', value: 'Insulin kept 2–8°C door to door', status: 'Tracked' },
    ],
  },
  {
    id: 'pets',
    number: '06',
    name: 'Pet Stores',
    tagline: 'Everything their tail wags for',
    description:
      'Food subscriptions, breed-smart picks and reminders that never miss a vet day.',
    accent: '#c79fe8',
    tint: 'rgba(165, 125, 200, 0.09)',
    rows: [
      { label: 'Repeat food', value: 'Monthly kibble auto-shipped', status: 'On time' },
      { label: 'Breed picks', value: 'Suggestions tuned to your Indie', status: 'Smart' },
      { label: 'Care reminders', value: 'Vaccination due in 12 days', status: 'Set' },
    ],
  },
]
