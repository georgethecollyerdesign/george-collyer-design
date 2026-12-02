'use client'
import { useTina } from 'tinacms/dist/react'
import { Blocks, SiteSettings } from './Blocks'
import { toCards } from '@/lib/projects'

type Q = { query: string; variables: any; data: any }

// Connects a page to the visual editor so changes show live while editing.
// The projects list is connected too, so the grid in the editor always shows the latest saved projects.
export default function PageClient(props: Q & { projectsQuery: Q; settings: SiteSettings; hiddenHeading?: string }) {
  const { data } = useTina({ query: props.query, variables: props.variables, data: props.data })
  const projectsLive = useTina({
    query: props.projectsQuery.query,
    variables: props.projectsQuery.variables,
    data: props.projectsQuery.data,
  })
  return (
    <>
      {props.hiddenHeading ? <h1 className="sr-only">{props.hiddenHeading}</h1> : null}
      <Blocks blocks={data.page?.blocks} projects={toCards(projectsLive.data)} settings={props.settings} />
    </>
  )
}
