import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { HeroLoan } from './HeroLoan/Component'

// Map each block's `blockType` to the React component that renders it.
// Add new blocks here as they are created.
const blockComponents = {
  heroLoan: HeroLoan,
}

type LayoutBlock = NonNullable<Page['layout']>[number]

export const RenderBlocks: React.FC<{ blocks?: Page['layout'] }> = ({ blocks }) => {
  if (!blocks || blocks.length === 0) return null

  return (
    <Fragment>
      {blocks.map((block: LayoutBlock, i) => {
        const Component = blockComponents[block.blockType as keyof typeof blockComponents]
        if (!Component) return null
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return <Component key={block.id || i} {...(block as any)} />
      })}
    </Fragment>
  )
}

export default RenderBlocks
