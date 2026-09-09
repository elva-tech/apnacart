import PillarModel from './PillarModel'
import pillarSrc from '../../assets/models/sci-fi-pillar.glb?url'

/** Store Operations — shared sci-fi pillar. */
export default function OperationsPillar(props) {
  return <PillarModel modelUrl={pillarSrc} {...props} />
}
