import client from '@/tina/__generated__/client'
import ProjectClient from '@/components/ProjectClient'
import { getProjects, getSettings } from '@/lib/data'
import type { Metadata } from 'next'
import fs from 'node:fs'
import path from 'node:path'
import { imageSize } from 'image-size'

// Works out whether the main image is landscape, so the page can choose its layout when it's built.
function heroIsLandscape(hero?: string | null): boolean | null {
  if (!hero || !hero.startsWith('/')) return null
  try {
    const { width, height } = imageSize(fs.readFileSync(path.join(process.cwd(), 'public', hero)))
    return width && height ? width / height > 1.1 : null
  } catch {
    return null
  }
}

type Params = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const projects = await getProjects()
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const res = await client.queries.project({ relativePath: `${slug}.md` })
  const p = res.data.project
  return {
    title: `${p.title} — George Collyer Design`,
    description: p.description || [p.projectType, p.location].filter(Boolean).join(', ') || undefined,
  }
}

export default async function Project({ params }: Params) {
  const { slug } = await params
  const [res, settings] = await Promise.all([client.queries.project({ relativePath: `${slug}.md` }), getSettings()])
  const landscape = heroIsLandscape(res.data.project.hero)
  return (
    <ProjectClient query={res.query} variables={res.variables} data={res.data} settings={settings} heroLandscape={landscape} />
  )
}
