export function chargeableWeight(actualKg: number, l: number, w: number, h: number): number {
  return Math.max(actualKg, (l * w * h) / 5000)
}
