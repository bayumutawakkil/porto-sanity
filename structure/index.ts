import {BookIcon} from '@sanity/icons/Book'
import {BoltIcon} from '@sanity/icons/Bolt'
import {CaseIcon} from '@sanity/icons/Case'
import {CogIcon} from '@sanity/icons/Cog'
import {DesktopIcon} from '@sanity/icons/Desktop'
import {HomeIcon} from '@sanity/icons/Home'
import {SparkleIcon} from '@sanity/icons/Sparkle'
import {UsersIcon} from '@sanity/icons/Users'
import {UserIcon} from '@sanity/icons/User'
import type {StructureBuilder, StructureResolver} from 'sanity/structure'

const SINGLETONS = ['siteSettings', 'standardHome', 'creativeHome', 'profile']
const LISTED_TYPES = ['project', 'skillCategory', 'experience', 'education']

function singleton(S: StructureBuilder, typeName: string, title: string, icon: typeof CogIcon) {
  return S.listItem()
    .title(title)
    .icon(icon)
    .child(S.document().schemaType(typeName).documentId(typeName).title(title))
}

function filteredList(
  S: StructureBuilder,
  schemaType: string,
  title: string,
  site: 'standard' | 'creative',
  templateId: string,
  icon: typeof CaseIcon,
) {
  return S.listItem()
    .title(title)
    .icon(icon)
    .child(
      S.documentList()
        .title(title)
        .schemaType(schemaType)
        .filter('_type == $type && $site in sites')
        .params({type: schemaType, site})
        .defaultOrdering([{field: 'sortOrder', direction: 'asc'}])
        .initialValueTemplates([S.initialValueTemplateItem(templateId)]),
    )
}

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Portfolio')
    .items([
      singleton(S, 'siteSettings', 'Identity & SEO', CogIcon),
      singleton(S, 'profile', 'Shared Profile', UserIcon),
      S.divider(),
      S.listItem()
        .title('Standard')
        .icon(DesktopIcon)
        .child(
          S.list()
            .title('Standard')
            .items([
              singleton(S, 'standardHome', 'Home', HomeIcon),
              filteredList(S, 'project', 'Selected Work', 'standard', 'project-standard', CaseIcon),
              filteredList(
                S,
                'skillCategory',
                'Skills',
                'standard',
                'skill-category-standard',
                BoltIcon,
              ),
              S.documentTypeListItem('experience').title('Experience').icon(UsersIcon),
              S.documentTypeListItem('education').title('Education').icon(BookIcon),
            ]),
        ),
      S.listItem()
        .title('Creative')
        .icon(SparkleIcon)
        .child(
          S.list()
            .title('Creative')
            .items([
              singleton(S, 'creativeHome', 'Home', SparkleIcon),
              filteredList(S, 'project', 'Featured Work', 'creative', 'project-creative', CaseIcon),
              filteredList(
                S,
                'skillCategory',
                'Tech Stack',
                'creative',
                'skill-category-creative',
                BoltIcon,
              ),
            ]),
        ),
      S.divider(),
      ...S.documentTypeListItems().filter((listItem) => {
        const id = listItem.getId()
        return id ? !SINGLETONS.includes(id) && !LISTED_TYPES.includes(id) : false
      }),
    ])
