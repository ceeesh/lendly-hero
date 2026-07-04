import type { CollectionConfig } from 'payload'

import { HeroLoan } from '../blocks/HeroLoan/config'

/**
 * Pages — a simple page builder. Each page has a URL slug and a `layout`
 * made of reusable blocks. The Loan Hero is available here, and more blocks
 * can be added to the `blocks` array over time without touching the frontend.
 */
export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
    description: 'Build pages by stacking blocks. Visit "/" for the home page, or "/{slug}".',
  },
  access: {
    // Content is public so the frontend can render it without auth.
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      defaultValue: 'home',
      admin: {
        position: 'sidebar',
        description: 'URL path. Use "home" for the front page ("/"), otherwise "/{slug}".',
      },
    },
    {
      name: 'layout',
      type: 'blocks',
      label: 'Page sections',
      minRows: 0,
      blocks: [HeroLoan],
    },
  ],
}
