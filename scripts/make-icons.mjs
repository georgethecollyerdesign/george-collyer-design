// Makes square browser-tab and phone home-screen icons from the logo in Site settings,
// cropped around the dark lettering so it isn't squashed. Runs before each build.
import fs from 'node:fs'
import path from 'node:path'
import { PNG } from 'pngjs'

const root = process.cwd()
const out = (name) => path.join(root, 'public', name)
for (const f of ['icon.png', 'apple-icon.png']) fs.rmSync(out(f), { force: true })

// Uses the separate tab icon image if one is set in Site settings, otherwise the logo.
let logo
try {
  const settings = JSON.parse(fs.readFileSync(path.join(root, 'content/settings/settings.json'), 'utf8'))
  logo = settings.iconImage || settings.logo
} catch {}
if (!logo || !logo.startsWith('/') || !logo.toLowerCase().endsWith('.png')) {
  console.log('Icons: no PNG logo set, skipping')
  process.exit(0)
}

let src
try {
  src = PNG.sync.read(fs.readFileSync(path.join(root, 'public', logo)))
} catch (e) {
  console.log('Icons: could not read logo, skipping:', e.message)
  process.exit(0)
}
const { width: W, height: H, data } = src
const isDark = (k) => data[k + 3] > 128 && data[k] < 90 && data[k + 1] < 90 && data[k + 2] < 90 &&
  Math.abs(data[k] - data[k + 1]) < 25 && Math.abs(data[k] - data[k + 2]) < 25

// Box around the dark lettering (falls back to everything that isn't transparent).
let x0 = W, y0 = H, x1 = -1, y1 = -1
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  if (isDark((y * W + x) * 4)) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y }
}
if (x1 < 0) { x0 = 0; y0 = 0; x1 = W - 1; y1 = H - 1 }

function squareIcon(padding, background) {
  const side = Math.ceil(Math.max(x1 - x0 + 1, y1 - y0 + 1) * (1 + padding * 2))
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
  const sx = Math.round(cx - side / 2), sy = Math.round(cy - side / 2)
  const png = new PNG({ width: side, height: side })
  for (let y = 0; y < side; y++) for (let x = 0; x < side; x++) {
    const d = (y * side + x) * 4
    const ox = sx + x, oy = sy + y
    let r = 0, g = 0, b = 0, a = 0
    if (ox >= 0 && oy >= 0 && ox < W && oy < H) {
      const k = (oy * W + ox) * 4
      r = data[k]; g = data[k + 1]; b = data[k + 2]; a = data[k + 3]
    }
    if (background) {
      // Lay the logo over a solid background (phones show icons on a tile).
      const t = a / 255
      r = Math.round(r * t + background[0] * (1 - t)); g = Math.round(g * t + background[1] * (1 - t)); b = Math.round(b * t + background[2] * (1 - t)); a = 255
    }
    png.data[d] = r; png.data[d + 1] = g; png.data[d + 2] = b; png.data[d + 3] = a
  }
  return PNG.sync.write(png)
}

fs.writeFileSync(out('icon.png'), squareIcon(0.04, null))
fs.writeFileSync(out('apple-icon.png'), squareIcon(0.18, [255, 255, 255]))
console.log('Icons: made icon.png and apple-icon.png from', logo)
