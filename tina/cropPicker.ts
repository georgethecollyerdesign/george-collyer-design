import React from 'react'

// Editor field: click the image to choose the centre of the square thumbnail.
// Stores a CSS position like "40% 25%". Uses the thumbnail if there is one, otherwise the main image.
const h = React.createElement

export function CropPicker(props: any) {
  const values = props.form?.getState?.().values || props.tinaForm?.values || {}
  const src: string | undefined = values.thumbnail || values.hero
  const zoom = parseFloat(values.thumbnailZoom || '1') || 1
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
      h('p', { style: helpStyle }, 'Add a main image (or thumbnail) above first, then choose the crop here.'),
    )
  }

  return h('div', { style: { marginBottom: 24, padding: '0 8px' } },
    h('span', { style: labelStyle }, props.field?.label || 'Square crop'),
    h('p', { style: helpStyle }, 'Click the image to set the centre of the square. Use "Crop zoom" below to crop in tighter.'),
    h('div', {
        onClick: pick,
        style: { position: 'relative', display: 'inline-block', maxWidth: '100%', cursor: 'crosshair', lineHeight: 0, border: '1px solid #ddd' },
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
      h('div', { style: { width: 72, height: 72, overflow: 'hidden', border: '1px solid #ddd', flex: '0 0 72px' } },
        h('img', {
          src, alt: '',
          style: {
            width: '100%', height: '100%', objectFit: 'cover', objectPosition: value,
            transform: `scale(${zoom})`, transformOrigin: value, display: 'block',
          },
        }),
      ),
      h('span', { style: { fontSize: 12, color: '#6b746f' } }, 'Square preview'),
    ),
  )
}
