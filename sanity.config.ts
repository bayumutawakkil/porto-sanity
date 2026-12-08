import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'
import {portfolioTheme} from './theme'

const SINGLETON_TYPES = new Set(['siteSettings', 'creativeHome'])
const HIDDEN_NEW_DOC_TYPES = new Set([
  'siteSettings',
  'creativeHome',
  'standardHome',
  'profile',
  'education',
])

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
        id: 'project-creative',
        title: 'Project (Creative)',
        schemaType: 'project',
        value: {sites: ['creative']},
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
        return prev.filter((template) => !HIDDEN_NEW_DOC_TYPES.has(template.schemaType))
      }
      return prev
    },
  },
})
