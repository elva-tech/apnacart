/**
 * Safe pillar GLB cleanup (no mesh join — join stripped column parts).
 *
 * Run: node scripts/optimize-pillar-glbs.mjs
 * Or:  npx @gltf-transform/cli prune → dedup → weld (see comments below)
 *
 * Result: ~151KB → ~60KB per pillar with no intentional visual change.
 */
console.log(`
Safe offline optimize (run from repo root):

  npx @gltf-transform/cli prune  src/assets/models/pillar-ordering.glb tmp.glb
  npx @gltf-transform/cli dedup  tmp.glb tmp.glb
  npx @gltf-transform/cli weld   tmp.glb src/assets/models/pillar-ordering.glb

Repeat for pillar-operations.glb and pillar-delivery.glb.
Do NOT run "join" — it collapses separate meshes.
`)
