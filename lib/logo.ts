import fs from 'node:fs'
import path from 'node:path'
import { PNG } from 'pngjs'

// Finds where the dark lettering sits inside the logo image, ignoring transparent space and
// coloured construction lines, so the letters can be lined up with the name's capitals.
// Returns the top and bottom of the lettering as fractions of the image height.
export function logoLetterBounds(logo?: string | null): { top: number; bottom: number } {
  const whole = { top: 0, bottom: 1 }
  if (!logo || !logo.startsWith('/') || !logo.toLowerCase().endsWith('.png')) return whole
  try {
    const png = PNG.sync.read(fs.readFileSync(path.join(process.cwd(), 'public', logo)))
    const { width, height, data } = png
    let top = -1
    let bottom = -1
    for (let y = 0; y < height; y++) {
      let dark = 0
      for (let x = 0; x < width; x++) {
        const k = (y * width + x) * 4
        const r = data[k], g = data[k + 1], b = data[k + 2], a = data[k + 3]
        if (a > 128 && r < 90 && g < 90 && b < 90 && Math.abs(r - g) < 25 && Math.abs(r - b) < 25) dark++
      }
      if (dark >= 2) {
        if (top < 0) top = y
        bottom = y + 1
      }
    }
    if (top < 0 || bottom - top < height * 0.1) return whole
    return { top: top / height, bottom: bottom / height }
  } catch {
    return whole
  }
}
