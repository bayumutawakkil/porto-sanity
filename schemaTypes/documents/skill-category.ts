import {BoltIcon} from '@sanity/icons/Bolt'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const skillCategory = defineType({
  name: 'skillCategory',
  title: 'Skill category',
  type: 'document',
  icon: BoltIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'sites',
      title: 'Show on',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      options: {
        list: [
          {title: 'Standard', value: 'standard'},
          {title: 'Creative', value: 'creative'},
        ],
      },
      initialValue: ['standard', 'creative'],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'sortOrder',
      title: 'Sort order',
      type: 'number',
    }),
    defineField({
      name: 'skills',
      title: 'Skills',
      type: 'array',
      of: [defineArrayMember({type: 'skillItem'})],
      validation: (rule) => rule.min(1),
    }),
  ],
  orderings: [
    {
      title: 'Sort order',
      name: 'sortOrderAsc',
      by: [{field: 'sortOrder', direction: 'asc'}],
    },
  ],
  preview: {
    select: {title: 'title', skills: 'skills'},
    prepare({title, skills}) {
      const count = Array.isArray(skills) ? skills.length : 0
      return {
        title,
        subtitle: `${count} skill${count === 1 ? '' : 's'}`,
      }
    },
  },
})
