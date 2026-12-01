import client from '@/tina/__generated__/client'
import type { ProjectCard, SiteSettings } from '@/components/Blocks'

export async function getSettings(): Promise<SiteSettings & { footerLine?: string | null; instagram?: string | null; underConstruction?: boolean | null; constructionMessage?: string | null }> {
  try {
    const res = await client.queries.settings({ relativePath: 'settings.json' })
    return res.data.settings
  } catch {
    return {}
  }
}

export async function getProjects(): Promise<ProjectCard[]> {
  const res = await client.queries.projectConnection({ first: 200 })
  const items = (res.data.projectConnection.edges || [])
    .map((e) => e?.node)
    .filter(Boolean)
    .map((n: any) => ({
      slug: n._sys.filename,
      title: n.title,
      projectType: n.projectType,
      location: n.location,
      status: n.status,
      thumbnail: n.thumbnail,
      order: typeof n.order === 'number' ? n.order : 999,
    }))
  return items.sort((a, b) => a.order - b.order)
}
