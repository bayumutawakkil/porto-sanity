import {SparkleIcon} from '@sanity/icons/Sparkle'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {creativeHomeInitial} from '../defaults'

export const creativeHome = defineType({
  name: 'creativeHome',
  title: 'Creative — Home',
  type: 'document',
  icon: SparkleIcon,
  groups: [
    {name: 'hero', title: 'Hero', default: true},
    {name: 'work', title: 'Featured Work'},
    {name: 'skills', title: 'Tech Stack'},
  ],
  fields: [
    defineField({
      name: 'greeting',
      title: 'Greeting',
      type: 'string',
      group: 'hero',
      description: 'Small line above the name, e.g. < Hello, World! />',
    }),
    defineField({
      name: 'heroHeadline',
      title: 'Hero headline',
      type: 'string',
      group: 'hero',
      description: 'Leave empty to compose from given and family name in site settings.',
    }),
    defineField({
      name: 'heroRole',
      title: 'Hero role line',
      type: 'string',
      group: 'hero',
    }),
    defineField({
      name: 'heroIntro',
      title: 'Hero intro',
      type: 'text',
      group: 'hero',
      rows: 4,
    }),
    defineField({
      name: 'primaryCta',
      title: 'Primary CTA',
      type: 'cta',
      group: 'hero',
    }),
    defineField({
      name: 'secondaryCta',
      title: 'Secondary CTA',
      type: 'cta',
      group: 'hero',
    }),
    defineField({
      name: 'scrollHint',
      title: 'Scroll hint',
      type: 'string',
      group: 'hero',
    }),
    defineField({
      name: 'workIntro',
      title: 'Featured Work',
      type: 'sectionIntro',
      group: 'work',
    }),
    defineField({
      name: 'featuredProjects',
      title: 'Featured projects',
      type: 'array',
      group: 'work',
      description: 'Optional ordered subset. Empty means all published projects marked for creative.',
      of: [defineArrayMember({type: 'reference', to: [{type: 'project'}]})],
    }),
    defineField({
      name: 'allProjectsCta',
      title: 'All projects CTA',
      type: 'cta',
      group: 'work',
    }),
    defineField({
      name: 'skillsIntro',
      title: 'Tech Stack',
      type: 'sectionIntro',
      group: 'skills',
    }),
    defineField({
      name: 'learningHeading',
      title: 'Learning heading',
      type: 'string',
      group: 'skills',
    }),
    defineField({
      name: 'learningBody',
      title: 'Learning body',
      type: 'text',
      group: 'skills',
      rows: 2,
    }),
    defineField({
      name: 'learningCta',
      title: 'Learning CTA',
      type: 'cta',
      group: 'skills',
    }),
    defineField({
      name: 'seo',
      title: 'SEO override',
      type: 'seo',
      group: 'hero',
    }),
  ],
  initialValue: creativeHomeInitial,
  preview: {
    prepare() {
      return {title: 'Creative — Home'}
    },
  },
})
