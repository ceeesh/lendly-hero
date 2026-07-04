/**
 * Seed script — creates a first admin user and a demo "home" page that
 * already contains the Loan Hero block, so the project shows something
 * meaningful on first run.
 *
 * Run with:  npm run seed
 *
 * Credentials (override via env SEED_EMAIL / SEED_PASSWORD):
 *   email:    admin@lendly.test
 *   password: password123
 */
import './loadEnv' // must run before payload.config is imported
import { getPayload } from 'payload'

import config from './payload.config'

const EMAIL = process.env.SEED_EMAIL || 'admin@lendly.test'
const PASSWORD = process.env.SEED_PASSWORD || 'password123'

const heroLoanBlock = {
  blockType: 'heroLoan' as const,
  brandName: 'Lendly',
  navCtaLabel: 'Apply',
  badgeText: '11 people applying now',
  headingLead: 'Loans at the',
  headingHighlight: 'lowest total cost',
  lede: 'Answer a few questions and get offers from multiple lenders — compare APR, monthly payment and total cost side by side. Borrow up to $500,000.',
  features: [
    { label: 'Low APR' },
    { label: 'Low fees' },
    { label: 'Fast decision' },
    { label: 'Free & no obligation' },
  ],
  avatars: [
    { initials: 'SK', color: '#15784d' },
    { initials: 'MN', color: '#1f8f5e' },
    { initials: 'AL', color: '#b3851b' },
    { initials: '+', color: '#003026' },
  ],
  showStars: true,
  proofCountLabel: '12,000+',
  proofText: 'people have compared loans here',
  currencySymbol: '$',
  aprPercent: 8.95,
  minAmount: 10000,
  maxAmount: 500000,
  defaultAmount: 75000,
  amountStep: 5000,
  minMonths: 12,
  maxMonths: 96,
  defaultMonths: 24,
  monthStep: 6,
  wizardEyebrow: 'Your application',
  timeBadge: 'Under 2 minutes',
  submitLabel: 'See my loan options',
  consentText:
    'Yes, Lendly and its partners may contact me with loan offers. See terms & privacy policy.',
  disclaimer: 'Under 2 minutes · completely free · 100% no obligation',
}

const run = async () => {
  const payload = await getPayload({ config: await config })

  // 1) Admin user
  const users = await payload.count({ collection: 'users' })
  if (users.totalDocs === 0) {
    await payload.create({
      collection: 'users',
      data: { email: EMAIL, password: PASSWORD },
    })
    payload.logger.info(`Created admin user: ${EMAIL} / ${PASSWORD}`)
  } else {
    payload.logger.info('Admin user already exists — skipping.')
  }

  // 2) Home page with the Loan Hero block
  const existing = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'home' } },
    limit: 1,
  })

  if (existing.docs.length === 0) {
    await payload.create({
      collection: 'pages',
      data: {
        title: 'Home',
        slug: 'home',
        layout: [heroLoanBlock],
      },
    })
    payload.logger.info('Created "home" page with the Loan Hero block.')
  } else {
    payload.logger.info('"home" page already exists — skipping.')
  }

  payload.logger.info('Seed complete. Visit http://localhost:3000 and /admin')
  process.exit(0)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
