/**
 * Temporary device GLB generator.
 * Replace files in src/assets/models/ with production assets anytime.
 * Run: node scripts/generate-device-glbs.mjs
 */
import * as THREE from 'three'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { Blob } from 'buffer'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.resolve(__dirname, '../src/assets/models')

globalThis.Blob = Blob
globalThis.FileReader = class FileReader {
  constructor() {
    this.result = null
    this.onloadend = null
    this.onerror = null
  }
  readAsArrayBuffer(blob) {
    Promise.resolve(blob.arrayBuffer())
      .then((buf) => {
        this.result = buf
        this.onloadend?.({ target: this })
      })
      .catch((e) => this.onerror?.(e))
  }
}

function screenMat(color = 0x111318) {
  const m = new THREE.MeshStandardMaterial({ color, metalness: 0.1, roughness: 0.35 })
  m.name = 'Screen'
  return m
}

function bodyMat() {
  return new THREE.MeshStandardMaterial({ color: 0x1a1a1c, metalness: 0.85, roughness: 0.35 })
}

function exportGLB(root, filename) {
  return new Promise((resolve, reject) => {
    new GLTFExporter().parse(
      root,
      (result) => {
        fs.writeFileSync(path.join(outDir, filename), Buffer.from(result))
        console.log('wrote', filename)
        resolve()
      },
      reject,
      { binary: true },
    )
  })
}

async function makePhone() {
  const root = new THREE.Group()
  root.name = 'Phone'
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.48, 0.08), bodyMat())
  body.name = 'Body'
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 1.34), screenMat())
  screen.name = 'Screen'
  screen.position.z = 0.042
  root.add(body, screen)
  await exportGLB(root, 'phone.glb')
}

async function makeLaptop() {
  const root = new THREE.Group()
  root.name = 'Laptop'
  const base = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.06, 1.45), bodyMat())
  base.name = 'Base'
  base.position.y = -0.55
  const lid = new THREE.Group()
  lid.name = 'Lid'
  lid.position.set(0, -0.52, -0.7)
  const panel = new THREE.Mesh(new THREE.BoxGeometry(2.15, 1.35, 0.05), bodyMat())
  panel.name = 'Panel'
  panel.position.set(0, 0.67, 0)
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.2), screenMat(0x0e1116))
  screen.name = 'Screen'
  screen.position.set(0, 0.67, 0.028)
  lid.add(panel, screen)
  lid.rotation.x = -0.18
  root.add(base, lid)
  await exportGLB(root, 'laptop.glb')
}

async function makeTablet() {
  const root = new THREE.Group()
  root.name = 'Tablet'
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.5, 0.06), bodyMat())
  body.name = 'Body'
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 1.38), screenMat(0x10131a))
  screen.name = 'Screen'
  screen.position.z = 0.032
  root.add(body, screen)
  await exportGLB(root, 'tablet.glb')
}

fs.mkdirSync(outDir, { recursive: true })
await makePhone()
await makeLaptop()
await makeTablet()
