import client from '@/tina/__generated__/client'
import type { ProjectCard, SiteSettings } from '@/components/Blocks'
import { toCards } from '@/lib/projects'

export async function getSettings(): Promise<SiteSettings & { footerLine?: string | null; instagram?: string | null; underConstruction?: boolean | null; constructionMessage?: string | null; logo?: string | null; iconImage?: string | null }> {
  try {
    const res = await client.queries.settings({ relativePath: 'settings.json' })
    return res.data.settings
  } catch {
    return {}
  }
}

export async function getProjectsQuery() {
  const res = await client.queries.projectConnection({ first: 200 })
  return { query: res.query, variables: res.variables, data: res.data }
}

export async function getProjects(): Promise<ProjectCard[]> {
  return toCards((await getProjectsQuery()).data)
}
