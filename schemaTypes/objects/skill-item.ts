import {BoltIcon} from '@sanity/icons/Bolt'
import {defineField, defineType} from 'sanity'

export const skillItem = defineType({
  name: 'skillItem',
  title: 'Skill',
  type: 'object',
  icon: BoltIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'level',
      title: 'Level',
      type: 'string',
      options: {
        list: [
          {title: 'Beginner', value: 'beginner'},
          {title: 'Intermediate', value: 'intermediate'},
          {title: 'Advanced', value: 'advanced'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'score',
      title: 'Score',
      type: 'number',
      description: 'Optional 0–100 score for the creative skill bars.',
      validation: (rule) => rule.min(0).max(100).integer(),
    }),
    defineField({
      name: 'mark',
      title: 'Mark',
      type: 'string',
      description: 'Optional emoji or short mark for the creative badges.',
    }),
  ],
  preview: {
    select: {title: 'name', subtitle: 'level'},
  },
})
