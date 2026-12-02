import client from '@/tina/__generated__/client'
import PageClient from '@/components/PageClient'
import { getProjectsQuery, getSettings } from '@/lib/data'
import type { Metadata } from 'next'

type Params = { params: Promise<{ page: string }> }

export async function generateStaticParams() {
  const res = await client.queries.pageConnection({ first: 200 })
  return (res.data.pageConnection.edges || [])
    .map((e) => e?.node?._sys.filename)
    .filter((f): f is string => !!f && f !== 'home')
    .map((page) => ({ page }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { page } = await params
  const res = await client.queries.page({ relativePath: `${page}.md` })
  return { title: res.data.page.title, description: res.data.page.description || undefined }
}

export default async function Page({ params }: Params) {
  const { page } = await params
  const [res, projectsQuery, settings] = await Promise.all([
    client.queries.page({ relativePath: `${page}.md` }),
    getProjectsQuery(),
    getSettings(),
  ])
  return <PageClient query={res.query} variables={res.variables} data={res.data} projectsQuery={projectsQuery} settings={settings} />
}
