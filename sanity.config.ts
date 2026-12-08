import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'
import {portfolioTheme} from './theme'

const SINGLETON_TYPES = new Set(['siteSettings', 'standardHome', 'creativeHome'])

export default defineConfig({
  name: 'default',
  title: 'Bayu Mutawakkil',

  projectId: '1y7lg3um',
  dataset: 'production',

  theme: portfolioTheme,

  plugins: [structureTool({structure}), visionTool()],

  schema: {
    types: schemaTypes,
    templates: (templates) => [
      ...templates.filter((template) => !SINGLETON_TYPES.has(template.schemaType)),
      {
        id: 'project-standard',
        title: 'Project (Standard)',
        schemaType: 'project',
        value: {sites: ['standard']},
      },
      {
        id: 'project-creative',
        title: 'Project (Creative)',
        schemaType: 'project',
        value: {sites: ['creative']},
      },
      {
        id: 'skill-category-standard',
        title: 'Skill category (Standard)',
        schemaType: 'skillCategory',
        value: {sites: ['standard']},
      },
      {
        id: 'skill-category-creative',
        title: 'Skill category (Creative)',
        schemaType: 'skillCategory',
        value: {sites: ['creative']},
      },
    ],
  },

  document: {
    newDocumentOptions: (prev, {creationContext}) => {
      if (creationContext.type === 'global') {
        return prev.filter((template) => !SINGLETON_TYPES.has(template.schemaType))
      }
      return prev
    },
  },
})
