import {HomeIcon} from '@sanity/icons/Home'
import {defineArrayMember, defineField, defineType} from 'sanity'
import {standardHomeInitial} from '../defaults'

export const standardHome = defineType({
  name: 'standardHome',
  title: 'Standard — Home',
  type: 'document',
  icon: HomeIcon,
  groups: [
    {name: 'hero', title: 'Hero', default: true},
    {name: 'work', title: 'Selected Work'},
    {name: 'about', title: 'About Me'},
    {name: 'skills', title: 'Skills'},
    {name: 'experience', title: 'Experience'},
    {name: 'education', title: 'Education'},
    {name: 'contact', title: 'Contact'},
  ],
  fields: [
    defineField({
      name: 'heroBackground',
      title: 'Hero background',
      type: 'image',
      group: 'hero',
      options: {hotspot: true},
    }),
    defineField({
      name: 'heroHeadline',
      title: 'Hero headline',
      type: 'string',
      group: 'hero',
      description: 'Leave empty to use the display name from site settings.',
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
      rows: 3,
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
      name: 'workIntro',
      title: 'Selected Work',
      type: 'sectionIntro',
      group: 'work',
    }),
    defineField({
      name: 'featuredProjects',
      title: 'Featured projects',
      type: 'array',
      group: 'work',
      description: 'Optional ordered subset. Empty means all published projects marked for standard.',
      of: [defineArrayMember({type: 'reference', to: [{type: 'project'}]})],
    }),
    defineField({
      name: 'aboutIntro',
      title: 'About Me',
      type: 'sectionIntro',
      group: 'about',
    }),
    defineField({
      name: 'aboutBody',
      title: 'About body',
      type: 'array',
      group: 'about',
      of: [defineArrayMember({type: 'block'})],
    }),
    defineField({
      name: 'highlights',
      title: 'Highlights',
      type: 'array',
      group: 'about',
      of: [defineArrayMember({type: 'statItem'})],
    }),
    defineField({
      name: 'facts',
      title: 'Facts',
      type: 'array',
      group: 'about',
      of: [defineArrayMember({type: 'factItem'})],
    }),
    defineField({
      name: 'skillsIntro',
      title: 'Skills intro',
      type: 'sectionIntro',
      group: 'skills',
    }),
    defineField({
      name: 'experienceIntro',
      title: 'Experience intro',
      type: 'sectionIntro',
      group: 'experience',
    }),
    defineField({
      name: 'educationIntro',
      title: 'Education intro',
      type: 'sectionIntro',
      group: 'education',
    }),
    defineField({
      name: 'contactIntro',
      title: 'Contact intro',
      type: 'sectionIntro',
      group: 'contact',
    }),
    defineField({
      name: 'footerNote',
      title: 'Footer note',
      type: 'string',
      group: 'contact',
    }),
    defineField({
      name: 'seo',
      title: 'SEO override',
      type: 'seo',
      group: 'hero',
    }),
  ],
  initialValue: standardHomeInitial,
  preview: {
    prepare() {
      return {title: 'Standard — Home'}
    },
  },
})
