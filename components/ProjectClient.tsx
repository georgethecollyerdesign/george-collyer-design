'use client'
import { useEffect, useState } from 'react'
import { tinaField, useTina } from 'tinacms/dist/react'
import { Blocks, ProjectCardView, SiteSettings } from './Blocks'

export default function ProjectClient(props: { query: string; variables: any; data: any; settings: SiteSettings }) {
  const { data } = useTina({ query: props.query, variables: props.variables, data: props.data })
  const p = data.project
  // Only true inside the editor, where the site is shown in a frame.
  const [inEditor, setInEditor] = useState(false)
  useEffect(() => setInEditor(window.self !== window.top), [])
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
          <a className="back" href="/">← Projects</a>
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
      <figure className="figure project-hero" data-tina-field={tinaField(p, 'hero')}>
        {p.hero ? <img src={p.hero} alt={p.title} /> : <div className="ph" aria-hidden="true" />}
      </figure>
      <Blocks blocks={p.blocks} settings={props.settings} />
    </>
  )
}
