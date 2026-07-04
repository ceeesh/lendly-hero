import type { Block } from 'payload'

/**
 * HeroLoan — a reusable Payload block that renders the "Lendly" loan hero
 * (marketing copy + a 4-step loan application wizard).
 *
 * Every piece of visible marketing text and every number that drives the
 * loan calculator is editable from the admin panel, so the client can adjust
 * offers, headlines and branding without a developer.
 *
 * The wizard's step questions (purpose, employment, yes/no questions) are kept
 * as sensible fixed defaults in the frontend component — they rarely change and
 * keeping them out of the CMS keeps the editing experience clean.
 */
export const HeroLoan: Block = {
  slug: 'heroLoan',
  interfaceName: 'HeroLoanBlock',
  labels: {
    singular: 'Loan Hero',
    plural: 'Loan Heroes',
  },
  fields: [
    // ---------------------------------------------------------------
    // Header / branding
    // ---------------------------------------------------------------
    {
      type: 'collapsible',
      label: 'Header & branding',
      admin: { initCollapsed: true },
      fields: [
        {
          name: 'brandName',
          type: 'text',
          required: true,
          defaultValue: 'Lendly',
          admin: { description: 'Logo wordmark shown in the top-left.' },
        },
        {
          name: 'navCtaLabel',
          type: 'text',
          required: true,
          defaultValue: 'Apply',
          admin: { description: 'Label for the button in the top-right header.' },
        },
      ],
    },

    // ---------------------------------------------------------------
    // Hero copy
    // ---------------------------------------------------------------
    {
      type: 'collapsible',
      label: 'Hero copy',
      fields: [
        {
          name: 'badgeText',
          type: 'text',
          defaultValue: '11 people applying now',
          admin: { description: 'Small pill above the headline (with the pulsing dot).' },
        },
        {
          name: 'headingLead',
          type: 'text',
          required: true,
          defaultValue: 'Loans at the',
          admin: { description: 'First part of the headline (normal colour).' },
        },
        {
          name: 'headingHighlight',
          type: 'text',
          required: true,
          defaultValue: 'lowest total cost',
          admin: { description: 'Highlighted (green) part of the headline.' },
        },
        {
          name: 'lede',
          type: 'textarea',
          required: true,
          defaultValue:
            'Answer a few questions and get offers from multiple lenders — compare APR, monthly payment and total cost side by side. Borrow up to $500,000.',
          admin: { description: 'Intro paragraph under the headline.' },
        },
      ],
    },

    // ---------------------------------------------------------------
    // Feature chips + social proof
    // ---------------------------------------------------------------
    {
      type: 'collapsible',
      label: 'Feature chips & social proof',
      admin: { initCollapsed: true },
      fields: [
        {
          name: 'features',
          type: 'array',
          label: 'Feature chips',
          labels: { singular: 'Chip', plural: 'Chips' },
          minRows: 0,
          maxRows: 6,
          defaultValue: [
            { label: 'Low APR' },
            { label: 'Low fees' },
            { label: 'Fast decision' },
            { label: 'Free & no obligation' },
          ],
          fields: [{ name: 'label', type: 'text', required: true }],
        },
        {
          name: 'avatars',
          type: 'array',
          label: 'Proof avatars',
          labels: { singular: 'Avatar', plural: 'Avatars' },
          minRows: 0,
          maxRows: 5,
          defaultValue: [
            { initials: 'SK', color: '#15784d' },
            { initials: 'MN', color: '#1f8f5e' },
            { initials: 'AL', color: '#b3851b' },
            { initials: '+', color: '#003026' },
          ],
          admin: { description: 'Circular avatars next to the star rating.' },
          fields: [
            { name: 'initials', type: 'text', required: true, admin: { width: '50%' } },
            {
              name: 'color',
              type: 'text',
              required: true,
              defaultValue: '#15784d',
              admin: { width: '50%', description: 'Hex background colour, e.g. #15784d' },
            },
          ],
        },
        {
          name: 'showStars',
          type: 'checkbox',
          defaultValue: true,
          label: 'Show 5-star rating',
        },
        {
          name: 'proofCountLabel',
          type: 'text',
          defaultValue: '12,000+',
          admin: { description: 'Bold number in the proof line.' },
        },
        {
          name: 'proofText',
          type: 'text',
          defaultValue: 'people have compared loans here',
          admin: { description: 'Text after the bold number.' },
        },
      ],
    },

    // ---------------------------------------------------------------
    // Loan calculator (drives the sliders + estimate)
    // ---------------------------------------------------------------
    {
      type: 'collapsible',
      label: 'Loan calculator',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'currencySymbol',
              type: 'text',
              required: true,
              defaultValue: '$',
              admin: { width: '25%' },
            },
            {
              name: 'aprPercent',
              type: 'number',
              required: true,
              defaultValue: 8.95,
              min: 0,
              max: 100,
              admin: { width: '75%', description: 'Representative APR used for the estimate, e.g. 8.95' },
            },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'minAmount', type: 'number', required: true, defaultValue: 10000, min: 0, admin: { width: '25%' } },
            { name: 'maxAmount', type: 'number', required: true, defaultValue: 500000, min: 0, admin: { width: '25%' } },
            { name: 'defaultAmount', type: 'number', required: true, defaultValue: 75000, min: 0, admin: { width: '25%' } },
            { name: 'amountStep', type: 'number', required: true, defaultValue: 5000, min: 1, admin: { width: '25%' } },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'minMonths', type: 'number', required: true, defaultValue: 12, min: 1, admin: { width: '25%', description: 'Min term (months)' } },
            { name: 'maxMonths', type: 'number', required: true, defaultValue: 96, min: 1, admin: { width: '25%', description: 'Max term (months)' } },
            { name: 'defaultMonths', type: 'number', required: true, defaultValue: 24, min: 1, admin: { width: '25%', description: 'Default term' } },
            { name: 'monthStep', type: 'number', required: true, defaultValue: 6, min: 1, admin: { width: '25%', description: 'Term step' } },
          ],
        },
      ],
    },

    // ---------------------------------------------------------------
    // Wizard labels
    // ---------------------------------------------------------------
    {
      type: 'collapsible',
      label: 'Wizard labels',
      admin: { initCollapsed: true },
      fields: [
        {
          name: 'wizardEyebrow',
          type: 'text',
          defaultValue: 'Your application',
        },
        {
          name: 'timeBadge',
          type: 'text',
          defaultValue: 'Under 2 minutes',
          admin: { description: 'Small badge in the wizard header ("Under 2 minutes").' },
        },
        {
          name: 'submitLabel',
          type: 'text',
          defaultValue: 'See my loan options',
          admin: { description: 'Label on the final CTA button.' },
        },
        {
          name: 'consentText',
          type: 'textarea',
          defaultValue:
            'Yes, Lendly and its partners may contact me with loan offers. See terms & privacy policy.',
          admin: { description: 'Consent checkbox text on step 1.' },
        },
        {
          name: 'disclaimer',
          type: 'text',
          defaultValue: 'Under 2 minutes · completely free · 100% no obligation',
          admin: { description: 'Fine print under the wizard buttons.' },
        },
      ],
    },
  ],
}
