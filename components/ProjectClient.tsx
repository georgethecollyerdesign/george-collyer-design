'use client'
import { tinaField, useTina } from 'tinacms/dist/react'
import { Blocks, SiteSettings } from './Blocks'

export default function ProjectClient(props: { query: string; variables: any; data: any; settings: SiteSettings }) {
  const { data } = useTina({ query: props.query, variables: props.variables, data: props.data })
  const p = data.project
  const meta: [string, string, any][] = [
    ['Type', 'projectType', p.projectType],
    ['Location', 'location', p.location],
    ['Status', 'status', p.status],
    ['Year', 'year', p.year],
  ]
  return (
    <>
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
