import { test } from 'node:test'
import assert from 'node:assert/strict'
import { initialCamera, zoomAt } from '../src/canvas.ts'

test('zoom preserves the world point under the pointer', () => {
  const camera = { x: 40, y: -30, scale: 0.8 }
  const pointer = { x: 240, y: 170 }
  const next = zoomAt(camera, 1.2, pointer)
  assert(Math.abs((pointer.x - next.x) / next.scale - (pointer.x - camera.x) / camera.scale) < 1e-9)
  assert(Math.abs((pointer.y - next.y) / next.scale - (pointer.y - camera.y) / camera.scale) < 1e-9)
})

test('zoom stays usable at both limits', () => {
  const camera = { x: 0, y: 0, scale: 1 }
  assert.equal(zoomAt(camera, 20).scale, 1.8)
  assert.equal(zoomAt(camera, 0).scale, 0.35)
})

test('the initial overview is centered and readable on phones', () => {
  const mobile = initialCamera(350, 600)
  assert.equal(mobile.x, 0)
  assert(mobile.scale >= 0.5)
  const desktop = initialCamera(1440, 800)
  assert(desktop.scale > mobile.scale && desktop.scale <= 1)
})
