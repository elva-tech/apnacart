import PillarModel from './PillarModel'
import pillarSrc from '../../assets/models/sci-fi-pillar.glb?url'

/** Delivery Management — cinematic sci-fi pillar with warm core glow. */
export default function DeliveryPillar(props) {
  return <PillarModel modelUrl={pillarSrc} glow glowColor="#ff6b52" {...props} />
}
