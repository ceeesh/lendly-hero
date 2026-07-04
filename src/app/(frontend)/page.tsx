import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getPageBySlug } from '@/lib/getPage'
import './styles.css'

// Always render fresh in dev so content edits show up immediately.
export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const page = await getPageBySlug('home')

  if (!page) {
    return (
      <div className="lh-empty">
        <div className="lh-empty__card">
          <h1>No home page yet</h1>
          <p>
            Create a page with the slug <code>home</code> in the admin panel and add the
            <strong> Loan Hero</strong> block to it. Or run <code>npm run seed</code> to create a
            demo page automatically.
          </p>
          <a href="/admin">Go to admin panel</a>
        </div>
      </div>
    )
  }

  return <RenderBlocks blocks={page.layout} />
}
