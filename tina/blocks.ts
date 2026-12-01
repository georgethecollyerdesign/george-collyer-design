import type { Template } from 'tinacms'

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
  ui: { defaultItem: { width: 'standard' } },
  fields: [
    { type: 'image', name: 'src', label: 'Image' },
    { type: 'string', name: 'alt', label: 'Description (for screen readers and Google)' },
    { type: 'string', name: 'caption', label: 'Caption' },
    widthField,
  ],
}

export const textImageBlock: Template = {
  name: 'textImage',
  label: 'Text beside image',
  ui: { defaultItem: { side: 'right' } },
  fields: [
    { type: 'rich-text', name: 'body', label: 'Text' },
    { type: 'image', name: 'src', label: 'Image' },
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
  ui: { defaultItem: { columns: '2' } },
  fields: [
    { type: 'string', name: 'title', label: 'Title (optional)' },
    {
      type: 'string',
      name: 'columns',
      label: 'Columns',
      options: [
        { label: 'Two', value: '2' },
        { label: 'Three', value: '3' },
      ],
    },
    {
      type: 'object',
      name: 'items',
      label: 'Images',
      list: true,
      ui: { itemProps: (item: any) => ({ label: item?.caption || 'Image' }) },
      fields: [
        { type: 'image', name: 'src', label: 'Image' },
        { type: 'string', name: 'alt', label: 'Image description' },
        { type: 'string', name: 'caption', label: 'Caption' },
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
  spacerBlock,
]
