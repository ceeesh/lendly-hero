'use client'

import React, { useMemo, useState } from 'react'

import type { HeroLoanBlock } from '@/payload-types'

import './styles.css'
import {
  ArrowLeft,
  ArrowRight,
  Bolt,
  Check,
  CheckThin,
  ChevronDown,
  Info,
  Lock,
  Logo,
  SegTick,
  Shield,
  Star,
} from './icons'

const nf = new Intl.NumberFormat('en-US')

const STEP_LABELS = ['Amount', 'Finances', 'Credit', 'Confirm']
const TITLES = [
  'How much do you need?',
  'Your financial situation',
  'Your credit profile',
  'Confirm your details',
]
const ENCOURAGE = ['', 'Off to a great start', 'Halfway there', 'Last step — almost done']

const PURPOSE_OPTIONS = [
  { value: 'consolidate', label: 'Consolidate / refinance' },
  { value: 'car', label: 'Car or vehicle' },
  { value: 'home', label: 'Home & renovation' },
  { value: 'travel', label: 'Travel' },
  { value: 'other', label: 'Other / unexpected' },
]
const EMPLOY_OPTIONS = [
  { value: 'permanent', label: 'Permanent employee' },
  { value: 'fixed', label: 'Fixed-term employee' },
  { value: 'self', label: 'Self-employed' },
  { value: 'retired', label: 'Retired' },
  { value: 'student', label: 'Student' },
  { value: 'jobseeker', label: 'Job seeker' },
]
const YES_NO_QUESTIONS = [
  { name: 'ownHome', q: 'Do you own your home?' },
  { name: 'defaults', q: 'Do you have any payment defaults?' },
  { name: 'blacklist', q: 'Are you on a credit blacklist?' },
  { name: 'consolidate', q: 'Do you want to consolidate existing loans?' },
] as const

type FieldStatus = '' | 'valid' | 'invalid'
type Values = Record<string, string>

// Fields validated per step (radio groups included).
const STEP_FIELDS: Record<number, string[]> = {
  1: ['email', 'phone', 'terms'],
  2: ['purpose', 'employ', 'income'],
  3: YES_NO_QUESTIONS.map((q) => q.name),
  4: ['fullname', 'cpr'],
}

function digits(v: string) {
  return (v || '').replace(/\D/g, '')
}

function isValid(name: string, v: string): boolean {
  const val = (v || '').trim()
  if (name === 'terms') return v === 'true'
  if (!val) return false
  switch (name) {
    case 'email':
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
    case 'phone':
      return digits(val).length >= 8
    case 'income':
      return parseInt(digits(val), 10) > 0
    case 'fullname':
      return val.split(/\s+/).length >= 2
    case 'cpr':
      return digits(val).length === 10
    default:
      return true // selects & radios: any non-empty value is valid
  }
}

/** Monthly annuity payment. */
function monthly(principal: number, months: number, aprPercent: number) {
  const r = aprPercent / 100 / 12
  if (r === 0) return principal / months
  return (principal * r) / (1 - Math.pow(1 + r, -months))
}

export const HeroLoan: React.FC<HeroLoanBlock> = (props) => {
  const {
    brandName,
    navCtaLabel,
    badgeText,
    headingLead,
    headingHighlight,
    lede,
    features,
    avatars,
    showStars,
    proofCountLabel,
    proofText,
    currencySymbol,
    aprPercent,
    minAmount,
    maxAmount,
    defaultAmount,
    amountStep,
    minMonths,
    maxMonths,
    defaultMonths,
    monthStep,
    wizardEyebrow,
    timeBadge,
    submitLabel,
    consentText,
    disclaimer,
  } = props

  const cur = currencySymbol || '$'
  const money = (n: number) => `${cur}${nf.format(n)}`

  const [step, setStep] = useState(1)
  const [dir, setDir] = useState(1)
  const [phase, setPhase] = useState<'form' | 'searching' | 'done'>('form')

  const [amount, setAmount] = useState(defaultAmount)
  const [months, setMonths] = useState(defaultMonths)

  const [values, setValues] = useState<Values>({})
  const [status, setStatus] = useState<Record<string, FieldStatus>>({})

  const setVal = (name: string, v: string) => setValues((s) => ({ ...s, [name]: v }))
  const setSt = (name: string, s: FieldStatus) => setStatus((p) => ({ ...p, [name]: s }))

  // --- estimate ---
  const m = useMemo(() => monthly(amount, months, aprPercent), [amount, months, aprPercent])
  const total = m * months
  const monthlyRounded = Math.round(m / 10) * 10
  const totalRounded = Math.round(total / 100) * 100
  const amountPct = ((amount - minAmount) / (maxAmount - minAmount)) * 100
  const monthPct = ((months - minMonths) / (maxMonths - minMonths)) * 100

  // --- text field handlers (blur-validation, matching the design) ---
  const onTextChange = (name: string, v: string) => {
    setVal(name, v)
    setSt(name, isValid(name, v) ? 'valid' : status[name] === 'invalid' ? '' : status[name] || '')
  }
  const onTextBlur = (name: string) => {
    if ((values[name] || '').trim()) setSt(name, isValid(name, values[name] || '') ? 'valid' : 'invalid')
  }
  const onSelectChange = (name: string, v: string) => {
    setVal(name, v)
    setSt(name, v ? 'valid' : 'invalid')
  }
  const onRadioChange = (name: string, v: string) => {
    setVal(name, v)
    setSt(name, 'valid')
  }

  const validateStep = (n: number) => {
    let ok = true
    for (const name of STEP_FIELDS[n]) {
      const good = isValid(name, values[name] || (name === 'terms' ? 'false' : ''))
      setSt(name, good ? 'valid' : 'invalid')
      if (!good) ok = false
    }
    return ok
  }

  const next = () => {
    if (!validateStep(step)) return
    if (step < 4) {
      setDir(1)
      setStep(step + 1)
    } else {
      submit()
    }
  }
  const back = () => {
    if (step > 1) {
      setDir(-1)
      setStep(step - 1)
    }
  }

  const submit = () => {
    setPhase('searching')
    window.setTimeout(() => setPhase('done'), 1800)
  }

  const firstName = (values.fullname || '').trim().split(/\s+/)[0] || 'there'

  // ---- small render helpers ----
  const ctrlClass = (name: string, extra = '') =>
    `control ${extra} ${status[name] === 'valid' ? 'valid' : ''} ${status[name] === 'invalid' ? 'invalid' : ''}`.trim()
  const fieldClass = (name: string) => `field ${status[name] === 'invalid' ? 'show-msg' : ''}`.trim()

  return (
    <div className="lendly">
      {/* ===== Header ===== */}
      <header className="site">
        <div className="site__inner">
          <a className="logo" href="#">
            <Logo />
            <span className="w">
              {brandName}
              <sup>®</sup>
            </span>
          </a>
          <a className="nav-cta" href="#wizard">
            {navCtaLabel} <ArrowRight />
          </a>
        </div>
      </header>

      {/* ===== Hero ===== */}
      <section className="hero">
        <div className="hero__inner">
          {/* Copy */}
          <div className="hero__copy">
            {badgeText ? (
              <span className="badge">
                <span className="dot" /> {badgeText}
              </span>
            ) : null}
            <h1>
              {headingLead} <em>{headingHighlight}</em>
            </h1>
            <p className="hero__lede">{lede}</p>
          </div>

          {/* Social proof */}
          <div className="hero__social">
            {features && features.length > 0 ? (
              <div className="feats">
                {features.map((f, i) => (
                  <span className="f" key={f.id || i}>
                    <CheckThin /> {f.label}
                  </span>
                ))}
              </div>
            ) : null}

            <div className="proof">
              {avatars && avatars.length > 0 ? (
                <div className="avs">
                  {avatars.map((a, i) => (
                    <span className="av" key={a.id || i} style={{ background: a.color }}>
                      {a.initials}
                    </span>
                  ))}
                </div>
              ) : null}
              <div className="txt">
                {showStars ? (
                  <span className="stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} />
                    ))}
                  </span>
                ) : null}
                <br />
                <b>{proofCountLabel}</b> {proofText}
              </div>
            </div>
          </div>

          {/* ===== Wizard ===== */}
          <div className="hero__form" id="wizard">
            <form className="wiz" onSubmit={(e) => e.preventDefault()} noValidate>
              {/* Header / progress */}
              <div className="wiz__head">
                <div className="wiz__head-top">
                  <span className="eyebrow">{wizardEyebrow}</span>
                  {timeBadge ? (
                    <span className="ease">
                      <Bolt /> {timeBadge}
                    </span>
                  ) : null}
                </div>
                <div className="title">{phase === 'form' ? TITLES[step - 1] : 'Searching…'}</div>
                {(phase === 'form' ? ENCOURAGE[step - 1] : 'Matching you with the best loans') ? (
                  <div className="encourage">
                    <CheckThin />
                    <span>{phase === 'form' ? ENCOURAGE[step - 1] : 'Matching you with the best loans'}</span>
                  </div>
                ) : null}
                <div className="stepper">
                  {STEP_LABELS.map((label, i) => {
                    const n = i + 1
                    const done = phase !== 'form' || n < step
                    const active = phase === 'form' && n === step
                    return (
                      <div className={`node ${done ? 'done' : active ? 'active' : ''}`} key={label}>
                        <span className="dot">{done ? <Check /> : n}</span>
                        <span className="lab">{label}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Body */}
              <div className="wiz__body">
                {/* mini strip */}
                <div className={`ministrip ${phase === 'form' && step >= 2 ? 'show' : ''}`}>
                  <b>{money(amount)}</b>
                  <span className="s">over</span>
                  <b>{months} mo</b>
                  <span className="s">·</span>
                  <span>≈ {money(monthlyRounded)}/mo</span>
                </div>

                {phase === 'form' && (
                  <>
                    {/* STEP 1 */}
                    <section className={`step ${step === 1 ? 'active animate' : ''} ${dir < 0 ? 'back' : ''}`}>
                      <div className="grp">
                        <div className="slider-field combo">
                          <div className="sl">
                            <div className="top">
                              <span className="lab">How much do you need?</span>
                              <span className="val">{money(amount)}</span>
                            </div>
                            <input
                              type="range"
                              min={minAmount}
                              max={maxAmount}
                              step={amountStep}
                              value={amount}
                              onChange={(e) => setAmount(+e.target.value)}
                              style={{ ['--p' as string]: `${amountPct}%` }}
                              aria-label="Loan amount"
                            />
                            <div className="ends">
                              <span>{money(minAmount)}</span>
                              <span>{money(maxAmount)}</span>
                            </div>
                          </div>
                          <div className="sl">
                            <div className="top">
                              <span className="lab">Over what period?</span>
                              <span className="val">
                                {months}
                                <small>mo</small>
                              </span>
                            </div>
                            <input
                              type="range"
                              min={minMonths}
                              max={maxMonths}
                              step={monthStep}
                              value={months}
                              onChange={(e) => setMonths(+e.target.value)}
                              style={{ ['--p' as string]: `${monthPct}%` }}
                              aria-label="Loan term"
                            />
                            <div className="ends">
                              <span>{minMonths} mo</span>
                              <span>{maxMonths} mo</span>
                            </div>
                          </div>
                        </div>

                        <div className="est-mini">
                          <span className="k">Estimated payment</span>
                          <span className="v">
                            ≈ {money(monthlyRounded)}
                            <small>/mo</small>
                          </span>
                          <span className="sub">
                            APR {aprPercent}% · {money(totalRounded)} total
                          </span>
                        </div>

                        {/* email */}
                        <div className={fieldClass('email')}>
                          <label htmlFor="lh-email">
                            Email <span className="req">*</span>
                          </label>
                          <div className={ctrlClass('email', 'has-state')}>
                            <input
                              id="lh-email"
                              type="email"
                              placeholder="you@email.com"
                              autoComplete="email"
                              value={values.email || ''}
                              onChange={(e) => onTextChange('email', e.target.value)}
                              onBlur={() => onTextBlur('email')}
                            />
                            <span className="vchk">
                              <Check />
                            </span>
                          </div>
                          <p className="fieldmsg">
                            <Info />
                            Enter a valid email address.
                          </p>
                        </div>

                        {/* phone */}
                        <div className={fieldClass('phone')}>
                          <label htmlFor="lh-phone">
                            Mobile number <span className="req">*</span>
                          </label>
                          <div className={ctrlClass('phone', 'has-state')}>
                            <span
                              className="flag"
                              style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink-mute)' }}
                            >
                              +1
                            </span>
                            <input
                              id="lh-phone"
                              type="tel"
                              inputMode="tel"
                              placeholder="(555) 000-0000"
                              autoComplete="tel"
                              value={values.phone || ''}
                              onChange={(e) => onTextChange('phone', e.target.value)}
                              onBlur={() => onTextBlur('phone')}
                            />
                            <span className="vchk">
                              <Check />
                            </span>
                          </div>
                          <p className="fieldmsg">
                            <Info />
                            Enter a valid mobile number.
                          </p>
                          <p className="securenote">
                            <Lock />
                            Your number is safe and only used for your application.
                          </p>
                        </div>

                        {/* terms */}
                        <div className={`terms ${status.terms === 'invalid' ? 'invalid' : ''}`}>
                          <input
                            type="checkbox"
                            id="lh-terms"
                            checked={values.terms === 'true'}
                            onChange={(e) => {
                              setVal('terms', String(e.target.checked))
                              setSt('terms', e.target.checked ? 'valid' : 'invalid')
                            }}
                          />
                          <label htmlFor="lh-terms">{consentText}</label>
                        </div>
                      </div>
                    </section>

                    {/* STEP 2 */}
                    <section className={`step ${step === 2 ? 'active animate' : ''} ${dir < 0 ? 'back' : ''}`}>
                      <div className="grp">
                        {/* purpose */}
                        <div className={fieldClass('purpose')}>
                          <label htmlFor="lh-purpose">
                            What is the loan for? <span className="req">*</span>
                          </label>
                          <div className={ctrlClass('purpose', 'has-select has-state')}>
                            <select
                              id="lh-purpose"
                              value={values.purpose || ''}
                              onChange={(e) => onSelectChange('purpose', e.target.value)}
                            >
                              <option value="" disabled>
                                Select purpose
                              </option>
                              {PURPOSE_OPTIONS.map((o) => (
                                <option key={o.value} value={o.value}>
                                  {o.label}
                                </option>
                              ))}
                            </select>
                            <span className="vchk">
                              <Check />
                            </span>
                            <ChevronDown className="chev" />
                          </div>
                          <p className="fieldmsg">
                            <Info />
                            Please select a purpose.
                          </p>
                        </div>

                        {/* employment */}
                        <div className={fieldClass('employ')}>
                          <label htmlFor="lh-employ">
                            What is your employment? <span className="req">*</span>
                          </label>
                          <div className={ctrlClass('employ', 'has-select has-state')}>
                            <select
                              id="lh-employ"
                              value={values.employ || ''}
                              onChange={(e) => onSelectChange('employ', e.target.value)}
                            >
                              <option value="" disabled>
                                Select employment
                              </option>
                              {EMPLOY_OPTIONS.map((o) => (
                                <option key={o.value} value={o.value}>
                                  {o.label}
                                </option>
                              ))}
                            </select>
                            <span className="vchk">
                              <Check />
                            </span>
                            <ChevronDown className="chev" />
                          </div>
                          <p className="fieldmsg">
                            <Info />
                            Please select your employment.
                          </p>
                        </div>

                        {/* income */}
                        <div className={fieldClass('income')}>
                          <label htmlFor="lh-income">
                            Monthly income before tax <span className="req">*</span>
                          </label>
                          <div className={ctrlClass('income', 'has-state')}>
                            <input
                              id="lh-income"
                              type="text"
                              inputMode="numeric"
                              placeholder="3,500"
                              value={values.income || ''}
                              onChange={(e) => {
                                const d = digits(e.target.value)
                                onTextChange('income', d ? nf.format(+d) : '')
                              }}
                              onBlur={() => onTextBlur('income')}
                            />
                            <span className="vchk">
                              <Check />
                            </span>
                            <span className="suffix">{cur}</span>
                          </div>
                          <p className="fieldmsg">
                            <Info />
                            Please enter your income.
                          </p>
                          <p className="securenote">
                            <Lock />
                            Your data is encrypted and only used for your application.
                          </p>
                        </div>
                      </div>
                    </section>

                    {/* STEP 3 */}
                    <section className={`step ${step === 3 ? 'active animate' : ''} ${dir < 0 ? 'back' : ''}`}>
                      <div className="grp">
                        {YES_NO_QUESTIONS.map((item) => (
                          <div className="qcard" key={item.name}>
                            <div className="q">
                              {item.q} <span className="req">*</span>
                            </div>
                            <div className={`seg ${status[item.name] === 'invalid' ? 'invalid' : ''}`}>
                              {[
                                { v: 'yes', label: 'Yes' },
                                { v: 'no', label: 'No' },
                              ].map((opt) => {
                                const id = `lh-${item.name}-${opt.v}`
                                return (
                                  <React.Fragment key={opt.v}>
                                    <input
                                      type="radio"
                                      name={item.name}
                                      id={id}
                                      value={opt.v}
                                      checked={values[item.name] === opt.v}
                                      onChange={() => onRadioChange(item.name, opt.v)}
                                    />
                                    <label htmlFor={id}>
                                      <span className="tick">
                                        <SegTick />
                                      </span>
                                      {opt.label}
                                    </label>
                                  </React.Fragment>
                                )
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* STEP 4 */}
                    <section className={`step ${step === 4 ? 'active animate' : ''} ${dir < 0 ? 'back' : ''}`}>
                      <div className="grp">
                        {/* name */}
                        <div className={fieldClass('fullname')}>
                          <label htmlFor="lh-name">
                            Your name <span className="req">*</span>
                          </label>
                          <div className={ctrlClass('fullname', 'has-state')}>
                            <input
                              id="lh-name"
                              type="text"
                              placeholder="First Last"
                              autoComplete="name"
                              value={values.fullname || ''}
                              onChange={(e) => onTextChange('fullname', e.target.value)}
                              onBlur={() => onTextBlur('fullname')}
                            />
                            <span className="vchk">
                              <Check />
                            </span>
                          </div>
                          <p className="fieldmsg">
                            <Info />
                            Please enter your full name.
                          </p>
                        </div>

                        {/* national id */}
                        <div className={fieldClass('cpr')}>
                          <label htmlFor="lh-cpr">
                            National ID number <span className="req">*</span>
                          </label>
                          <div className={ctrlClass('cpr', 'has-state')}>
                            <input
                              id="lh-cpr"
                              type="text"
                              inputMode="numeric"
                              placeholder="ID number"
                              value={values.cpr || ''}
                              onChange={(e) => {
                                const d = digits(e.target.value).slice(0, 10)
                                onTextChange('cpr', d.length > 6 ? d.slice(0, 6) + '-' + d.slice(6) : d)
                              }}
                              onBlur={() => onTextBlur('cpr')}
                            />
                            <span className="vchk">
                              <Check />
                            </span>
                          </div>
                          <p className="fieldmsg">
                            <Info />
                            Enter a valid ID number (10 digits).
                          </p>
                          <p className="securenote">
                            <Lock />
                            Your data is encrypted and only used for your application.
                          </p>
                        </div>

                        <div className="secbadges">
                          <span className="b">
                            <Lock />
                            SSL encrypted
                          </span>
                          <span className="b">
                            <Shield />
                            GDPR compliant
                          </span>
                        </div>
                      </div>
                    </section>
                  </>
                )}

                {/* Searching / done */}
                {phase === 'searching' && (
                  <div className="done-state show">
                    <div className="spin">
                      <svg viewBox="0 0 50 50">
                        <circle className="ring-t" cx="25" cy="25" r="20" fill="none" strokeWidth="5" />
                        <circle
                          className="ring-a"
                          cx="25"
                          cy="25"
                          r="20"
                          fill="none"
                          strokeWidth="5"
                          strokeDasharray="90 160"
                        />
                      </svg>
                    </div>
                    <h3>Finding your loan options…</h3>
                    <p>We are comparing offers from 20+ lenders based on your details.</p>
                    <div className="matchrow">
                      <CheckThin />
                      Matching your profile
                    </div>
                  </div>
                )}

                {phase === 'done' && (
                  <div className="done-state show">
                    <div className="big">
                      <Check style={{ strokeWidth: 2.4 }} />
                    </div>
                    <h3>Application received</h3>
                    <p>
                      Thanks, {firstName}! We&apos;ve got your request for {money(amount)} over {months} months
                      and will email your matched loan offers shortly.
                    </p>
                    <div className="matchrow">
                      <CheckThin />
                      No obligation · your data stays private
                    </div>
                  </div>
                )}

                {/* Footer nav */}
                {phase === 'form' && (
                  <>
                    <div className="wiz__foot">
                      <button type="button" className="btn-back" onClick={back} hidden={step === 1}>
                        <ArrowLeft />
                        Back
                      </button>
                      <button type="button" className="btn-next" onClick={next}>
                        <span>{step < 4 ? 'Continue' : submitLabel}</span>
                        <ArrowRight />
                      </button>
                    </div>
                    {disclaimer ? (
                      <p className="wiz__fine">
                        <Lock />
                        {disclaimer}
                      </p>
                    ) : null}
                  </>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HeroLoan
