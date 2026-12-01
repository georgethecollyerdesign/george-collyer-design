'use client'
import { useTina } from 'tinacms/dist/react'
import { Blocks, ProjectCard, SiteSettings } from './Blocks'

// Connects a page to the visual editor so changes show live while editing.
export default function PageClient(props: {
  query: string
  variables: any
  data: any
  projects: ProjectCard[]
  settings: SiteSettings
  hiddenHeading?: string
}) {
  const { data } = useTina({ query: props.query, variables: props.variables, data: props.data })
  return (
    <>
      {props.hiddenHeading ? <h1 className="sr-only">{props.hiddenHeading}</h1> : null}
      <Blocks blocks={data.page?.blocks} projects={props.projects} settings={props.settings} />
    </>
  )
}
