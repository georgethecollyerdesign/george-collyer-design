import type { ProjectCard } from '@/components/Blocks'

// Turns the projects query result into the cards shown in the Projects grid.
// If a project has no thumbnail, its main image is used instead.
export function toCards(data: any): ProjectCard[] {
  const edges = data?.projectConnection?.edges || []
  return edges
    .map((e: any) => e?.node)
    .filter(Boolean)
    .map((n: any) => ({
      slug: n._sys.filename,
      title: n.title,
      projectType: n.projectType,
      location: n.location,
      status: n.status,
      thumbnail: n.thumbnail || n.hero || null,
      crop: n.thumbnailCrop || '50% 50%',
      zoom: parseFloat(n.thumbnailZoom || '1') || 1,
      order: typeof n.order === 'number' ? n.order : 999,
    }))
    .sort((a: any, b: any) => a.order - b.order)
}
