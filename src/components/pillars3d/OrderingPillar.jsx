import PillarModel from './PillarModel'
import pillarSrc from '../../assets/models/sci-fi-pillar.glb?url'

/** Customer Ordering — shared sci-fi pillar. */
export default function OrderingPillar(props) {
  return <PillarModel modelUrl={pillarSrc} {...props} />
}
