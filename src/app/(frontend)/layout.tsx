import React from 'react'
import './styles.css'

export const metadata = {
  description: 'Compare loan offers and apply in under two minutes.',
  title: 'Affordable loans — Lendly',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
