import {MenuIcon} from '@sanity/icons/Menu'
import {defineField, defineType} from 'sanity'

export const navLink = defineType({
  name: 'navLink',
  title: 'Navigation link',
  type: 'object',
  icon: MenuIcon,
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'href',
      title: 'Href',
      type: 'string',
      description: 'Section hash (#projects) or path (/experience).',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'shortLabel',
      title: 'Short label',
      type: 'string',
      description: 'Optional compact label for small screens.',
    }),
    defineField({
      name: 'indexLabel',
      title: 'Index label',
      type: 'string',
      description: 'Optional numbered prefix for the creative nav, e.g. 01.',
    }),
  ],
  preview: {
    select: {title: 'label', subtitle: 'href'},
  },
})
