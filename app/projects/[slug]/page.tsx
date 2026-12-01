import client from '@/tina/__generated__/client'
import ProjectClient from '@/components/ProjectClient'
import { getProjects, getSettings } from '@/lib/data'
import type { Metadata } from 'next'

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
  return <ProjectClient query={res.query} variables={res.variables} data={res.data} settings={settings} />
}
