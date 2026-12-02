import { defineConfig } from 'tinacms'
import { allBlocks } from './blocks'
import { CropPicker } from './cropPicker'

const blocksField = {
  type: 'object' as const,
  list: true,
  name: 'blocks',
  label: 'Page sections',
  templates: allBlocks,
}

export default defineConfig({
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID || '',
  token: process.env.TINA_TOKEN || '',
  branch:
    process.env.NEXT_PUBLIC_TINA_BRANCH ||
    process.env.CF_PAGES_BRANCH || // set automatically by Cloudflare Pages
    process.env.HEAD ||
    'main',
  build: { publicFolder: 'public', outputFolder: 'admin' },
  media: { tina: { publicFolder: 'public', mediaRoot: 'uploads' } },
  schema: {
    collections: [
      {
        name: 'page',
        label: 'Pages',
        path: 'content/pages',
        format: 'md',
        ui: {
          router: ({ document }) =>
            document._sys.filename === 'home' ? '/' : `/${document._sys.filename}/`,
        },
        fields: [
          { type: 'string', name: 'title', label: 'Page title (shown in the browser tab and Google)', required: true, isTitle: true },
          { type: 'string', name: 'description', label: 'Short description for Google', ui: { component: 'textarea' } },
          blocksField,
        ],
      },
      {
        name: 'project',
        label: 'Projects',
        path: 'content/projects',
        format: 'md',
        ui: {
          router: ({ document }) => `/projects/${document._sys.filename}/`,
          filename: {
            slugify: (values: any) =>
              (values?.title || 'new-project').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
          },
        },
        defaultItem: () => ({ status: 'Planning submitted', order: 10 }),
        fields: [
          { type: 'string', name: 'title', label: 'Project name', required: true, isTitle: true },
          { type: 'string', name: 'projectType', label: 'Type (e.g. Rear extension)' },
          { type: 'string', name: 'location', label: 'Location (e.g. Thames Ditton)' },
          {
            type: 'string',
            name: 'status',
            label: 'Status',
            options: ['Planning submitted', 'Planning approved', 'On site', 'Completed', 'Concept'],
          },
          { type: 'string', name: 'year', label: 'Year' },
          { type: 'image', name: 'hero', label: 'Main image at the top of the project page (any shape)' },
          {
            type: 'image',
            name: 'thumbnail',
            label: 'Different image for the Projects page (optional — leave empty to use the main image)',
          },
          {
            type: 'string',
            name: 'thumbnailCrop',
            label: 'Square crop for the Projects page',
            ui: { component: CropPicker as any },
          },
          {
            type: 'string',
            name: 'thumbnailZoom',
            label: 'Crop zoom',
            options: [
              { label: 'None — as large a square as fits', value: '1' },
              { label: 'A little', value: '1.25' },
              { label: 'More', value: '1.5' },
              { label: 'Close', value: '2' },
            ],
          },
          { type: 'number', name: 'order', label: 'Position in the grid (1 = first)' },
          { type: 'string', name: 'description', label: 'Short description for Google', ui: { component: 'textarea' } },
          blocksField,
        ],
      },
      {
        name: 'settings',
        label: 'Site settings',
        path: 'content/settings',
        format: 'json',
        ui: { global: true, allowedActions: { create: false, delete: false } },
        fields: [
          {
            type: 'boolean',
            name: 'underConstruction',
            label: 'Under construction (visitors see a holding page; you still see the real site in the editor)',
          },
          {
            type: 'string',
            name: 'constructionMessage',
            label: 'Holding page message',
            ui: { component: 'textarea' },
          },
          { type: 'image', name: 'logo', label: 'Logo (shown after your name). Transparent PNG.' },
          {
            type: 'image',
            name: 'iconImage',
            label: 'Browser tab icon (optional, e.g. a bolder version of the logo). Transparent PNG. Leave empty to use the logo.',
          },
          { type: 'string', name: 'email', label: 'Email address' },
          { type: 'string', name: 'phone', label: 'Phone number' },
          { type: 'string', name: 'footerLine', label: 'Footer line' },
          { type: 'string', name: 'instagram', label: 'Instagram link (optional)' },
        ],
      },
    ],
  },
})
