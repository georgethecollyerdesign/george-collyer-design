'use client'
import { useEffect, useState } from 'react'
import { tinaField, useTina } from 'tinacms/dist/react'
import { Blocks, ProjectCardView, SiteSettings } from './Blocks'

// Text blocks at the start of a project page sit beside a portrait or square main image.
const SIDE_KINDS = ['Text', 'Heading']
const kindOf = (b: any) => String(b?.__typename || '').replace(/^(Page|Project)Blocks/, '')

export default function ProjectClient(props: {
  query: string
  variables: any
  data: any
  settings: SiteSettings
  heroLandscape?: boolean | null
}) {
  const { data } = useTina({ query: props.query, variables: props.variables, data: props.data })
  const p = data.project
  // Only true inside the editor, where the site is shown in a frame.
  const [inEditor, setInEditor] = useState(false)
  useEffect(() => setInEditor(window.self !== window.top), [])

  // Shape of the main image: measured when the site is built, and again in the browser
  // (so it adjusts straight away in the editor when the image is changed).
  const [measured, setMeasured] = useState<{ src: string; landscape: boolean } | null>(null)
  const landscape = measured && measured.src === p.hero ? measured.landscape : props.heroLandscape ?? true
  const onHeroLoad = (e: any) => {
    const img = e.currentTarget as HTMLImageElement
    if (img.naturalWidth && img.naturalHeight) {
      setMeasured({ src: p.hero, landscape: img.naturalWidth / img.naturalHeight > 1.1 })
    }
  }

  const blocks: any[] = p.blocks || []
  let lead = 0
  while (lead < blocks.length && SIDE_KINDS.includes(kindOf(blocks[lead]))) lead++
  const side = !!p.hero && !landscape && lead > 0
  const meta: [string, string, any][] = [
    ['Type', 'projectType', p.projectType],
    ['Location', 'location', p.location],
    ['Status', 'status', p.status],
    ['Year', 'year', p.year],
  ]
  return (
    <>
      {inEditor ? (
        <div className="editor-preview">
          <div className="small">How this project appears on the Projects page (only shown in the editor)</div>
          <div className="editor-preview-card" style={{ maxWidth: 340 }}>
            <ProjectCardView
              fields={p}
              p={{
                slug: p._sys?.filename || '',
                title: p.title,
                projectType: p.projectType,
                location: p.location,
                status: p.status,
                thumbnail: p.thumbnail || p.hero || null,
                crop: p.thumbnailCrop || '50% 50%',
                zoom: parseFloat(p.thumbnailZoom || '1') || 1,
              }}
            />
          </div>
        </div>
      ) : null}
      <div className="project-head">
        <div>
          <h1 data-tina-field={tinaField(p, 'title')}>{p.title}</h1>
        </div>
        <dl className="meta">
          {meta.map(([label, field, value]) =>
            value ? (
              <div key={field} style={{ display: 'contents' }}>
                <dt>{label}</dt>
                <dd data-tina-field={tinaField(p, field as any)}>{value}</dd>
              </div>
            ) : null,
          )}
        </dl>
      </div>
      <div className={side ? 'project-intro side' : 'project-intro'}>
        <figure className="figure project-hero" data-tina-field={tinaField(p, 'hero')}>
          {p.hero ? <img src={p.hero} alt={p.title} onLoad={onHeroLoad} /> : <div className="ph" aria-hidden="true" />}
        </figure>
        {side ? (
          <div className="project-intro-text">
            <Blocks blocks={blocks.slice(0, lead)} settings={props.settings} />
          </div>
        ) : null}
      </div>
      <Blocks blocks={side ? blocks.slice(lead) : blocks} settings={props.settings} />
    </>
  )
}
