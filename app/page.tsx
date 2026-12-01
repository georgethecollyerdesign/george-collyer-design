import client from '@/tina/__generated__/client'
import PageClient from '@/components/PageClient'
import { getProjects, getSettings } from '@/lib/data'
import type { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
  const res = await client.queries.page({ relativePath: 'home.md' })
  return { title: res.data.page.title, description: res.data.page.description || undefined }
}

export default async function Home() {
  const [res, projects, settings] = await Promise.all([
    client.queries.page({ relativePath: 'home.md' }),
    getProjects(),
    getSettings(),
  ])
  return (
    <PageClient
      query={res.query}
      variables={res.variables}
      data={res.data}
      projects={projects}
      settings={settings}
      hiddenHeading="Architectural design and planning for homes in Thames Ditton and across Elmbridge"
    />
  )
}
