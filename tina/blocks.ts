import type { Template } from 'tinacms'
import { CropPicker } from './cropPicker'

// Every block a page or project can be built from.
// The look of each block is fixed in code; these are only the things you can fill in or choose.

const widthField = {
  type: 'string' as const,
  name: 'width',
  label: 'Width',
  options: [
    { label: 'Narrow', value: 'narrow' },
    { label: 'Standard', value: 'standard' },
    { label: 'Full width', value: 'full' },
  ],
}

// Preset sizes keep every image lined up with the rest of the page.
const imageSizeField = {
  type: 'string' as const,
  name: 'width',
  label: 'Size',
  options: [
    { label: '1 · Extra small (a quarter of the page)', value: 'xsmall' },
    { label: '2 · Small (a third)', value: 'small' },
    { label: '3 · Medium (half)', value: 'narrow' },
    { label: '4 · Large (two thirds)', value: 'twoThirds' },
    { label: '5 · Extra large (three quarters)', value: 'large' },
    { label: '6 · Page width', value: 'standard' },
    { label: '7 · Edge to edge', value: 'full' },
  ],
}

// Sizes for individual images inside a grid, as a share of the page width.
const gridItemSizeField = {
  type: 'string' as const,
  name: 'size',
  label: 'Size in the grid',
  options: [
    { label: 'A quarter', value: '3' },
    { label: 'A third', value: '4' },
    { label: 'Half', value: '6' },
    { label: 'Two thirds', value: '8' },
    { label: 'Three quarters', value: '9' },
    { label: 'Full width', value: '12' },
  ],
}

const alignField = {
  type: 'string' as const,
  name: 'align',
  label: 'Position (for smaller sizes)',
  options: [
    { label: 'Left', value: 'left' },
    { label: 'Centre', value: 'center' },
    { label: 'Right', value: 'right' },
  ],
}

const SHAPES = [
  { label: 'As uploaded (no cropping)', value: 'original' },
  { label: 'Square (1:1)', value: 'square' },
  { label: 'Landscape (4:3)', value: 'standard' },
  { label: 'Landscape (3:2)', value: 'landscape' },
  { label: 'Widescreen (16:9)', value: 'widescreen' },
  { label: 'Panoramic (2:1)', value: 'wide' },
  { label: 'Portrait (4:5)', value: 'portrait' },
  { label: 'Tall portrait (2:3)', value: 'tall' },
]

const shapeField = {
  type: 'string' as const,
  name: 'shape',
  label: 'Shape',
  options: SHAPES,
}

// Click-to-choose crop centre, and how far to zoom in. Used on single images and grid images.
const focusField = {
  type: 'string' as const,
  name: 'focus',
  label: 'Crop position',
  ui: { component: CropPicker as any },
}

const zoomField = {
  type: 'string' as const,
  name: 'zoom',
  label: 'Zoom',
  options: [
    { label: 'None', value: '1' },
    { label: 'A little (1.25×)', value: '1.25' },
    { label: 'More (1.5×)', value: '1.5' },
    { label: 'Close (2×)', value: '2' },
    { label: 'Very close (2.5×)', value: '2.5' },
  ],
}

export const headingBlock: Template = {
  name: 'heading',
  label: 'Heading',
  ui: { defaultItem: { text: 'Heading', size: 'large' } },
  fields: [
    { type: 'string', name: 'text', label: 'Text' },
    {
      type: 'string',
      name: 'size',
      label: 'Size',
      options: [
        { label: 'Large', value: 'large' },
        { label: 'Small', value: 'small' },
      ],
    },
    { type: 'boolean', name: 'line', label: 'Thin line above' },
  ],
}

export const textBlock: Template = {
  name: 'text',
  label: 'Text',
  ui: { defaultItem: { width: 'narrow', style: 'body' } },
  fields: [
    { type: 'rich-text', name: 'body', label: 'Text' },
    {
      type: 'string',
      name: 'style',
      label: 'Style',
      options: [
        { label: 'Body text', value: 'body' },
        { label: 'Large statement', value: 'statement' },
      ],
    },
    { ...widthField, options: widthField.options.slice(0, 2) },
  ],
}

export const labelledTextBlock: Template = {
  name: 'labelledText',
  label: 'Text with side label',
  ui: { defaultItem: { label: 'Label' } },
  fields: [
    { type: 'string', name: 'label', label: 'Side label' },
    { type: 'rich-text', name: 'body', label: 'Text' },
  ],
}

export const imageBlock: Template = {
  name: 'image',
  label: 'Image',
  ui: { defaultItem: { width: 'standard', align: 'left', shape: 'original' } },
  fields: [
    { type: 'image', name: 'src', label: 'Image' },
    { type: 'string', name: 'alt', label: 'Description (for screen readers and Google)' },
    { type: 'string', name: 'caption', label: 'Caption' },
    imageSizeField,
    alignField,
    shapeField,
    focusField,
    zoomField,
  ],
}

export const textImageBlock: Template = {
  name: 'textImage',
  label: 'Text beside image',
  ui: { defaultItem: { side: 'right', imageShare: 'half', shape: 'original' } },
  fields: [
    { type: 'rich-text', name: 'body', label: 'Text' },
    { type: 'image', name: 'src', label: 'Image' },
    {
      type: 'string',
      name: 'imageShare',
      label: 'Image size',
      options: [
        { label: 'Smaller (a third)', value: 'third' },
        { label: 'Half', value: 'half' },
        { label: 'Larger (two thirds)', value: 'twoThirds' },
      ],
    },
    shapeField,
    focusField,
    zoomField,
    { type: 'string', name: 'alt', label: 'Image description' },
    { type: 'string', name: 'caption', label: 'Caption' },
    {
      type: 'string',
      name: 'side',
      label: 'Image side',
      options: [
        { label: 'Image on the left', value: 'left' },
        { label: 'Image on the right', value: 'right' },
      ],
    },
  ],
}

export const galleryBlock: Template = {
  name: 'gallery',
  label: 'Drawings / image grid',
  ui: { defaultItem: { columns: '2', shape: 'fit' } },
  fields: [
    { type: 'string', name: 'title', label: 'Title (optional)' },
    { type: 'boolean', name: 'line', label: 'Thin line above title' },
    // Older setting kept so existing grids still load; sizes now always apply.
    { type: 'string', name: 'layout', label: 'Layout', ui: { component: () => null } },
    {
      type: 'string',
      name: 'columns',
      label: 'Default size: images per row (each image can override this below)',
      options: [
        { label: 'One', value: '1' },
        { label: 'Two', value: '2' },
        { label: 'Three', value: '3' },
        { label: 'Four', value: '4' },
      ],
    },
    {
      type: 'string',
      name: 'shape',
      label: 'Default shape (each image can override this below)',
      options: [{ label: 'Fit (whole image shown in equal boxes — best for drawings)', value: 'fit' }, ...SHAPES],
    },
    {
      type: 'object',
      name: 'items',
      label: 'Images',
      list: true,
      ui: {
        itemProps: (item: any) => ({ label: item?.caption || 'Image' }),
        defaultItem: { size: 'default', shape: 'default', zoom: '1' },
      },
      fields: [
        { type: 'image', name: 'src', label: 'Image' },
        { type: 'string', name: 'alt', label: 'Image description' },
        { type: 'string', name: 'caption', label: 'Caption' },
        {
          type: 'string',
          name: 'size',
          label: 'Size',
          options: [
            { label: 'Same as grid default', value: 'default' },
            { label: 'A quarter of the row', value: '3' },
            { label: 'A third', value: '4' },
            { label: 'Half', value: '6' },
            { label: 'Two thirds', value: '8' },
            { label: 'Three quarters', value: '9' },
            { label: 'Full width', value: '12' },
          ],
        },
        {
          type: 'string',
          name: 'shape',
          label: 'Shape',
          options: [
            { label: 'Same as grid default', value: 'default' },
            { label: 'Fit (whole image shown)', value: 'fit' },
            ...SHAPES,
          ],
        },
        focusField,
        zoomField,
      ],
    },
  ],
}

export const stepsBlock: Template = {
  name: 'steps',
  label: 'Numbered steps',
  ui: { defaultItem: { label: 'How it works' } },
  fields: [
    { type: 'string', name: 'label', label: 'Side label' },
    {
      type: 'object',
      name: 'items',
      label: 'Steps',
      list: true,
      ui: { itemProps: (item: any) => ({ label: item?.title || 'Step' }) },
      fields: [
        { type: 'string', name: 'title', label: 'Title' },
        { type: 'string', name: 'text', label: 'Text', ui: { component: 'textarea' } },
      ],
    },
  ],
}

export const projectGridBlock: Template = {
  name: 'projectGrid',
  label: 'Project grid (fills itself from your projects)',
  ui: { defaultItem: { note: 'Shows every project automatically' } },
  fields: [{ type: 'string', name: 'note', label: 'Note (not shown on the site)' }],
}

export const contactFormBlock: Template = {
  name: 'contactForm',
  label: 'Contact form',
  fields: [
    { type: 'string', name: 'intro', label: 'Intro line', ui: { component: 'textarea' } },
    {
      type: 'string',
      name: 'formAddress',
      label: 'Form address (from Formspree; leave empty to show an email button instead)',
    },
  ],
}

export const linksBlock: Template = {
  name: 'links',
  label: 'Links (e.g. socials)',
  ui: { defaultItem: { title: 'Elsewhere', layout: 'row', items: [{ label: 'Instagram', url: 'https://instagram.com/' }] } },
  fields: [
    { type: 'string', name: 'title', label: 'Title (optional)' },
    {
      type: 'string',
      name: 'layout',
      label: 'Layout',
      options: [
        { label: 'In a row', value: 'row' },
        { label: 'One per line', value: 'list' },
      ],
    },
    {
      type: 'object',
      name: 'items',
      label: 'Links',
      list: true,
      ui: { itemProps: (item: any) => ({ label: item?.label || 'Link' }) },
      fields: [
        { type: 'string', name: 'label', label: 'Text shown (e.g. Instagram)' },
        { type: 'string', name: 'url', label: 'Web address (e.g. https://instagram.com/yourname)' },
      ],
    },
  ],
}

export const spacerBlock: Template = {
  name: 'spacer',
  label: 'Space / divider line',
  ui: { defaultItem: { size: 'medium', line: false } },
  fields: [
    {
      type: 'string',
      name: 'size',
      label: 'Space',
      options: [
        { label: 'Small', value: 'small' },
        { label: 'Medium', value: 'medium' },
        { label: 'Large', value: 'large' },
      ],
    },
    { type: 'boolean', name: 'line', label: 'Show a thin line' },
  ],
}

export const allBlocks: Template[] = [
  headingBlock,
  textBlock,
  labelledTextBlock,
  imageBlock,
  textImageBlock,
  galleryBlock,
  stepsBlock,
  projectGridBlock,
  contactFormBlock,
  linksBlock,
  spacerBlock,
]
