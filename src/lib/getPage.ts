import { getPayload } from 'payload'

import config from '@/payload.config'
import type { Page } from '@/payload-types'

/** Fetch a single published page by its slug from Payload (SQLite). */
export async function getPageBySlug(slug: string): Promise<Page | null> {
  const payload = await getPayload({ config: await config })
  const result = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
  })
  return result.docs[0] ?? null
}
