export type Point = { x: number; y: number }
export type Camera = Point & { scale: number }

export function initialCamera(width: number, height: number): Camera {
  return { x: 0, y: 25, scale: Math.max(0.5, Math.min(width / 1450, height / 920, 1)) }
}

export function zoomAt(camera: Camera, requestedScale: number, point: Point = { x: 0, y: 0 }): Camera {
  const scale = Math.max(0.35, Math.min(1.8, requestedScale))
  const ratio = scale / camera.scale
  return { x: point.x - (point.x - camera.x) * ratio, y: point.y - (point.y - camera.y) * ratio, scale }
}
