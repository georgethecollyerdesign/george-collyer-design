'use client'
import React from 'react'
import { tinaField } from 'tinacms/dist/react'
import { TinaMarkdown } from 'tinacms/dist/rich-text'

export type ProjectCard = {
  slug: string
  title: string
  projectType?: string | null
  location?: string | null
  status?: string | null
  thumbnail?: string | null
  crop?: string | null
  zoom?: number | null
}

export type SiteSettings = { email?: string | null; phone?: string | null }

type Ctx = { projects: ProjectCard[]; settings: SiteSettings }

// Turns "PageBlocksTextImage" or "ProjectBlocksTextImage" into "TextImage".
const kind = (block: any) => String(block?.__typename || '').replace(/^(Page|Project)Blocks/, '')

export function Blocks({ blocks, projects = [], settings = {} }: { blocks?: any[] | null } & Partial<Ctx>) {
  if (!blocks?.length) return null
  return (
    <>
      {blocks.map((block, i) =>
        block ? (
          <div className="block" key={i} data-tina-field={tinaField(block)}>
            <Block block={block} projects={projects} settings={settings} />
          </div>
        ) : null,
      )}
    </>
  )
}

export function ProjectCardView({ p, fields }: { p: ProjectCard; fields?: any }) {
  return (
    <a className="card" href={`/projects/${p.slug}/`}>
      <div className="thumb" data-tina-field={fields ? tinaField(fields, 'thumbnailCrop') : undefined}>
        {p.thumbnail ? (
          <img
            src={p.thumbnail}
            alt=""
            style={{
              objectPosition: p.crop || '50% 50%',
              transform: p.zoom && p.zoom !== 1 ? `scale(${p.zoom})` : undefined,
              transformOrigin: p.crop || '50% 50%',
            }}
          />
        ) : null}
      </div>
      <div className="card-meta">
        <div>
          <div className="card-title" data-tina-field={fields ? tinaField(fields, 'title') : undefined}>{p.title}</div>
          <div className="small">{[p.projectType, p.location].filter(Boolean).join(' — ')}</div>
        </div>
        {p.status ? <span className="tag">{p.status}</span> : null}
      </div>
    </a>
  )
}

function Img({ src, alt, data, field, shape }: { src?: string | null; alt?: string | null; data: any; field: string; shape?: string | null }) {
  const cls = `shape-${shape || 'original'}`
  return src ? (
    <img className={cls} src={src} alt={alt || ''} data-tina-field={tinaField(data, field)} />
  ) : (
    <div className={`ph ${cls}`} data-tina-field={tinaField(data, field)} aria-hidden="true" />
  )
}

function Block({ block: b, projects, settings }: { block: any } & Ctx) {
  switch (kind(b)) {
    case 'Heading':
      return b.size === 'small' ? (
        <h2 className="h-small" data-tina-field={tinaField(b, 'text')}>{b.text}</h2>
      ) : (
        <h2 className="h-large" data-tina-field={tinaField(b, 'text')}>{b.text}</h2>
      )

    case 'Text':
      return (
        <div
          className={`rich ${b.width === 'standard' ? 'standard' : 'narrow'} ${b.style === 'statement' ? 'statement' : ''}`}
          data-tina-field={tinaField(b, 'body')}
        >
          <TinaMarkdown content={b.body} />
        </div>
      )

    case 'LabelledText':
      return (
        <div className="split">
          <h2 className="side" data-tina-field={tinaField(b, 'label')}>{b.label}</h2>
          <div className="main rich" data-tina-field={tinaField(b, 'body')}>
            <TinaMarkdown content={b.body} />
          </div>
        </div>
      )

    case 'Image':
      return (
        <figure className={`figure img-${b.width || 'standard'} align-${b.align || 'left'}`}>
          <Img src={b.src} alt={b.alt} data={b} field="src" shape={b.shape} />
          {b.caption ? <figcaption className="caption" data-tina-field={tinaField(b, 'caption')}>{b.caption}</figcaption> : null}
        </figure>
      )

    case 'TextImage':
      return (
        <div className={`text-image share-${b.imageShare || 'half'} ${b.side === 'left' ? 'img-left' : ''}`}>
          <div className="rich" data-tina-field={tinaField(b, 'body')}>
            <TinaMarkdown content={b.body} />
          </div>
          <figure className="figure">
            <Img src={b.src} alt={b.alt} data={b} field="src" shape={b.shape} />
            {b.caption ? <figcaption className="caption" data-tina-field={tinaField(b, 'caption')}>{b.caption}</figcaption> : null}
          </figure>
        </div>
      )

    case 'Gallery': {
      const mixed = b.layout === 'mixed'
      return (
        <section>
          {b.title ? (
            <h2 className="h-small" style={{ borderTop: '1px solid var(--line)', paddingTop: 24, marginBottom: 28 }} data-tina-field={tinaField(b, 'title')}>
              {b.title}
            </h2>
          ) : null}
          <div className={mixed ? 'gallery mixed' : `gallery cols-${b.columns || '2'}`}>
            {(b.items || []).map((item: any, i: number) => (
              <figure
                className={`figure gallery-item ${mixed ? `span-${item?.size || '6'}` : ''}`}
                key={i}
                data-tina-field={tinaField(item)}
              >
                <Img src={item?.src} alt={item?.alt} data={item} field="src" shape={mixed ? item?.shape || 'original' : b.shape || 'fit'} />
                {item?.caption ? <figcaption className="caption">{item.caption}</figcaption> : null}
              </figure>
            ))}
          </div>
        </section>
      )
    }

    case 'Steps':
      return (
        <div className="split">
          <h2 className="side" data-tina-field={tinaField(b, 'label')}>{b.label}</h2>
          <ol className="main steps">
            {(b.items || []).map((item: any, i: number) => (
              <li key={i} data-tina-field={tinaField(item)}>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="t">{item?.title}</span> <span className="body-muted">{item?.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      )

    case 'ProjectGrid':
      return (
        <div className="grid2">
          {projects.map((p) => (
            <ProjectCardView key={p.slug} p={p} />
          ))}
        </div>
      )

    case 'ContactForm':
      return (
        <div className="contact">
          <div className="intro">
            <p className="statement" style={{ margin: 0 }} data-tina-field={tinaField(b, 'intro')}>{b.intro}</p>
            <div className="body-muted" style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {settings.email ? <a href={`mailto:${settings.email}`}>{settings.email}</a> : null}
              {settings.phone ? <a href={`tel:${settings.phone.replace(/\s/g, '')}`}>{settings.phone}</a> : null}
            </div>
          </div>
          {b.formAddress ? (
            <form action={b.formAddress} method="POST">
              <label>Name<input name="name" type="text" required autoComplete="name" /></label>
              <label>Email<input name="email" type="email" required autoComplete="email" /></label>
              <label>Postcode<input name="postcode" type="text" autoComplete="postal-code" /></label>
              <label>Your project<textarea name="message" rows={5} required /></label>
              <button className="button" type="submit">Send</button>
            </form>
          ) : settings.email ? (
            <div><a className="button" href={`mailto:${settings.email}`}>Email me</a></div>
          ) : null}
        </div>
      )

    case 'Links': {
      const items = (b.items || []).filter((i: any) => i?.label)
      const external = (url: string) => /^https?:\/\//.test(url)
      const href = (url: string) => (url.includes('@') && !url.includes('/') && !url.startsWith('mailto:') ? `mailto:${url}` : url)
      return (
        <div className="links-block">
          {b.title ? <h2 className="links-title" data-tina-field={tinaField(b, 'title')}>{b.title}</h2> : null}
          <ul className={b.layout === 'list' ? 'links list' : 'links row'}>
            {items.map((item: any, i: number) => (
              <li key={i} data-tina-field={tinaField(item)}>
                <a
                  href={href(item.url || '#')}
                  {...(external(item.url || '') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )
    }

    case 'Spacer':
      return (
        <div className={`space-${b.size || 'medium'}`} style={{ display: 'flex', alignItems: 'center' }}>
          {b.line ? <hr className="rule" style={{ width: '100%' }} /> : null}
        </div>
      )

    default:
      return null
  }
}
