export const SPHERE_RADIUS = 2.2

/** Organic (non-linear) placements inside the glass sphere. */
export const STEPS = [
  {
    id: 'setup',
    number: '01',
    title: 'Setup',
    description: 'Create your store in minutes with guided, no-code onboarding.',
    position: [-1.0, 0.75, 0.5],
  },
  {
    id: 'configure',
    number: '02',
    title: 'Configure',
    description: 'Tailor catalog, payments, and delivery zones to your business.',
    position: [1.05, 0.35, -0.55],
  },
  {
    id: 'train',
    number: '03',
    title: 'Train',
    description: 'Import your data and get your team production-ready fast.',
    position: [-0.6, -0.85, -0.3],
  },
  {
    id: 'golive',
    number: '04',
    title: 'Go Live',
    description: 'Launch to customers with real-time visibility from day one.',
    position: [0.85, -0.45, 0.7],
  },
]

export function getSceneLayout(width) {
  if (width < 768) {
    // Smaller glass on phones so it doesn't dominate the section.
    return { scale: 0.5, camera: [0, 0.05, 8.8], fov: 40 }
  }
  if (width < 1024) {
    return { scale: 0.72, camera: [0, 0.12, 7.8], fov: 38 }
  }
  return { scale: 1, camera: [0, 0.2, 8.5], fov: 34 }
}
