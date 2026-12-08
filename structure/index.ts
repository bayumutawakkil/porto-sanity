import {BoltIcon} from '@sanity/icons/Bolt'
import {CaseIcon} from '@sanity/icons/Case'
import {CogIcon} from '@sanity/icons/Cog'
import {SparkleIcon} from '@sanity/icons/Sparkle'
import {UsersIcon} from '@sanity/icons/Users'
import type {StructureBuilder, StructureResolver} from 'sanity/structure'

const HIDDEN_TYPES = new Set([
  'siteSettings',
  'creativeHome',
  'standardHome',
  'profile',
  'education',
  'project',
  'skillCategory',
  'experience',
])

function singleton(S: StructureBuilder, typeName: string, title: string, icon: typeof CogIcon) {
  return S.listItem()
    .title(title)
    .icon(icon)
    .child(S.document().schemaType(typeName).documentId(typeName).title(title))
}

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Portfolio')
    .items([
      singleton(S, 'siteSettings', 'Identity & SEO', CogIcon),
      singleton(S, 'creativeHome', 'Home', SparkleIcon),
      S.divider(),
      S.listItem()
        .title('Projects')
        .icon(CaseIcon)
        .child(
          S.documentTypeList('project')
            .title('Projects')
            .defaultOrdering([{field: 'sortOrder', direction: 'asc'}]),
        ),
      S.listItem()
        .title('Capabilities & Tech Stack')
        .icon(BoltIcon)
        .child(
          S.documentTypeList('skillCategory')
            .title('Capabilities & Tech Stack')
            .defaultOrdering([{field: 'sortOrder', direction: 'asc'}]),
        ),
      S.listItem()
        .title('Experience')
        .icon(UsersIcon)
        .child(
          S.documentTypeList('experience')
            .title('Experience')
            .defaultOrdering([{field: 'sortOrder', direction: 'asc'}]),
        ),
      ...S.documentTypeListItems().filter((listItem) => {
        const id = listItem.getId()
        return id ? !HIDDEN_TYPES.has(id) : false
      }),
    ])
