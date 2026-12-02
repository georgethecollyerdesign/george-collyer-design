import React from 'react'

// Editor field: click the image to choose the centre of the square thumbnail.
// Stores a CSS position like "40% 25%". Uses the thumbnail if there is one, otherwise the main image.
const h = React.createElement

// Reads a value from the form by a path like "blocks.2.items.0.src".
function getIn(obj: any, parts: string[]) {
  return parts.reduce((o, k) => (o == null ? undefined : o[k]), obj)
}

export function CropPicker(props: any) {
  const values = props.form?.getState?.().values || props.tinaForm?.values || {}
  const parts: string[] = String(props.input?.name || props.field?.name || '').split('.')
  const last = parts[parts.length - 1]
  let src: string | undefined
  let zoom = 1
  let shape = 'square'
  if (last === 'thumbnailCrop') {
    // Project thumbnail: uses the thumbnail if set, otherwise the main image.
    src = values.thumbnail || values.hero
    zoom = parseFloat(values.thumbnailZoom || '1') || 1
  } else {
    // Any other image: the image and zoom fields next to this one.
    const base = parts.slice(0, -1)
    src = getIn(values, [...base, 'src'])
    zoom = parseFloat(getIn(values, [...base, 'zoom']) || '1') || 1
    shape = getIn(values, [...base, 'shape']) || 'original'
    // Grid images set to "Same as grid default" use the grid's shape.
    if (shape === 'default' && base[base.length - 2] === 'items') shape = getIn(values, [...base.slice(0, -2), 'shape']) || 'fit'
  }
  const RATIOS: Record<string, string> = {
    square: '1 / 1', standard: '4 / 3', landscape: '3 / 2', widescreen: '16 / 9', wide: '2 / 1', portrait: '4 / 5', tall: '2 / 3', fit: '4 / 3',
  }
  const ratio = RATIOS[shape] || ''
  const value: string = props.input?.value || '50% 50%'
  const [x, y] = value.split(' ').map((v: string) => parseFloat(v))

  const pick = (e: any) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = Math.round(((e.clientX - r.left) / r.width) * 100)
    const py = Math.round(((e.clientY - r.top) / r.height) * 100)
    props.input.onChange(`${Math.min(100, Math.max(0, px))}% ${Math.min(100, Math.max(0, py))}%`)
  }

  const labelStyle = { display: 'block', fontSize: 13, fontWeight: 600, margin: '0 0 6px', color: '#433E52' }
  const helpStyle = { fontSize: 12, color: '#6b746f', margin: '0 0 8px' }

  if (!src) {
    return h('div', { style: { marginBottom: 24 } },
      h('span', { style: labelStyle }, props.field?.label || 'Square crop'),
      h('p', { style: helpStyle }, 'Add the image above first, then click it here to choose the crop.'),
    )
  }

  return h('div', { style: { marginBottom: 24, width: '100%', maxWidth: '100%', minWidth: 0, boxSizing: 'border-box', overflow: 'hidden', whiteSpace: 'normal' } },
    h('span', { style: labelStyle }, props.field?.label || 'Square crop'),
    h('p', { style: helpStyle }, last === 'thumbnailCrop' ? 'Click the image to set the centre of the square. Use "Crop zoom" below to crop in tighter.' : 'Click the image to set the centre of the crop. Use "Zoom" below to crop in tighter. Has no effect when the shape is "As uploaded" and zoom is None.'),
    h('div', {
        onClick: pick,
        style: { position: 'relative', display: 'block', width: 'fit-content', maxWidth: '100%', cursor: 'crosshair', lineHeight: 0, border: '1px solid #ddd' },
      },
      h('img', { src, alt: '', style: { display: 'block', maxWidth: '100%', maxHeight: 280, width: 'auto', height: 'auto' } }),
      h('span', {
        'aria-hidden': true,
        style: {
          position: 'absolute', left: `${x}%`, top: `${y}%`, width: 18, height: 18, marginLeft: -9, marginTop: -9,
          borderRadius: '50%', border: '2px solid #fff', boxShadow: '0 0 0 2px #2f4a3a', pointerEvents: 'none',
        },
      }),
    ),
    h('div', { style: { display: 'flex', alignItems: 'center', gap: 10, marginTop: 10 } },
      h('div', { style: { width: ratio && ratio !== '1 / 1' ? 128 : 72, aspectRatio: ratio || 'auto', maxHeight: 128, overflow: 'hidden', border: '1px solid #ddd', flex: 'none' } },
        h('img', {
          src, alt: '',
          style: {
            width: '100%', height: ratio ? '100%' : 'auto', objectFit: shape === 'fit' ? 'contain' : 'cover', objectPosition: value,
            transform: `scale(${zoom})`, transformOrigin: value, display: 'block',
          },
        }),
      ),
      h('span', { style: { fontSize: 12, color: '#6b746f' } }, last === 'thumbnailCrop' ? 'Square preview' : 'Preview'),
    ),
  )
}
