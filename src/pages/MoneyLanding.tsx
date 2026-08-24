import { motion } from 'framer-motion'
import { ArrowRight, BadgeCheck, BarChart3, Check, ChevronRight, Globe2, LockKeyhole, Send, Sparkles, WalletCards } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ScrollReveal } from '../components/ScrollReveal'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'

const financeFeatures = [
  { icon: Send, title: 'Move freely', text: 'Send money across borders in a few quiet taps.' },
  { icon: BarChart3, title: 'See clearly', text: 'Simple insights that make every rupee feel intentional.' },
  { icon: LockKeyhole, title: 'Stay protected', text: 'Layered security that works in the background.' },
  { icon: Globe2, title: 'Think globally', text: 'Spend and save in the currencies your life uses.' },
]

const plans = [
  { name: 'Everyday', monthly: '₹0', note: 'For getting started', features: ['Virtual card', 'Instant transfers', 'Spending snapshots'] },
  { name: 'Elevate', monthly: '₹349', note: 'For people on the move', features: ['Everything in Everyday', 'Travel-friendly card', 'Priority support'], featured: true },
  { name: 'Circle', monthly: '₹699', note: 'For shared ambitions', features: ['Everything in Elevate', '3 linked spaces', 'A human money guide'] },
]

export function MoneyLanding() {
  const [annual, setAnnual] = useState(false)
  return (
    <div className="page page--violet">
      <SiteHeader brand="violet" theme="violet" actionLabel="Open an account" />
      <main>
        <section className="violet-hero shell">
          <motion.div className="violet-hero__copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}>
            <p className="eyebrow eyebrow--violet"><Sparkles size={14} /> Money, more human</p>
            <h1>Everything you need to feel <em>good</em> about money.</h1>
            <p className="hero-copy">One beautifully simple account for saving, sharing, spending, and getting a little further every day.</p>
            <div className="button-row"><Link to="/sign-up" className="button button--violet">Open free account <ArrowRight size={17} /></Link><a className="text-link" href="#how-it-works">See how it works <ChevronRight size={17} /></a></div>
            <div className="hero-note"><BadgeCheck size={17} /> Regulated, encrypted, and made for real life.</div>
          </motion.div>
          <motion.div className="violet-hero__art" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}>
            <motion.div className="violet-orb violet-orb--large" animate={{ y: [0, -14, 0], rotate: [0, 3, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} />
            <motion.div className="violet-orb violet-orb--small" animate={{ y: [0, 12, 0] }} transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }} />
            <div className="wallet-card">
              <div className="wallet-card__top"><span>VIOLET</span><WalletCards size={23} /></div>
              <strong>₹82,490.50</strong><span className="wallet-card__label">Available balance</span>
              <div className="wallet-card__bottom"><span>•••• 2714</span><span>09/29</span></div>
            </div>
            <motion.div className="money-pop money-pop--send" animate={{ y: [0, -8, 0] }} transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut' }}><span className="avatar avatar--mint">R</span><span><small>Sent to Rhea</small><strong>₹2,400</strong></span><Check size={17} /></motion.div>
            <motion.div className="money-pop money-pop--growth" animate={{ y: [0, 8, 0] }} transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}><span className="spark-chart">↗</span><span><small>This month</small><strong>+₹4,820</strong></span></motion.div>
          </motion.div>
        </section>

        <section id="features" className="shell finance-proof"><span>Trusted by people building a calmer financial life</span><div><strong>4.9</strong><span>App Store rating</span></div><div><strong>₹42Cr+</strong><span>moved this month</span></div><div><strong>98%</strong><span>say it feels easier</span></div></section>

        <section className="section shell">
          <ScrollReveal className="section-intro section-intro--center"><p className="eyebrow eyebrow--violet">One account, many good moves</p><h2>Clarity in every corner.</h2><p>All the useful things. None of the usual money-app noise.</p></ScrollReveal>
          <div className="finance-feature-grid">
            {financeFeatures.map(({ icon: Icon, title, text }, index) => <ScrollReveal key={title} delay={index * 0.07}><article className="finance-feature"><span><Icon size={23} /></span><h3>{title}</h3><p>{text}</p><a href="#pricing">Learn more <ArrowRight size={15} /></a></article></ScrollReveal>)}
          </div>
        </section>

        <section id="how-it-works" className="section section--lavender">
          <div className="shell finance-flow">
            <ScrollReveal className="finance-flow__copy"><p className="eyebrow eyebrow--violet">A calmer beginning</p><h2>Set up in minutes. Feel the difference for years.</h2><p>We made the first steps pleasantly obvious, so your attention can stay on everything else.</p><Link to="/sign-up" className="button button--violet">Start with Violet <ArrowRight size={17} /></Link></ScrollReveal>
            <ScrollReveal delay={0.1} className="flow-steps">
              {['Tell us a little about you', 'Choose the spaces that matter', 'Make your first good move'].map((step, index) => <div className="flow-step" key={step}><span>0{index + 1}</span><div><h3>{step}</h3><p>{index === 0 ? 'A quick, secure setup with no jargon.' : index === 1 ? 'Save, spend, or share—your way.' : 'Send, tap, save, and watch momentum grow.'}</p></div></div>)}
            </ScrollReveal>
          </div>
        </section>

        <section id="pricing" className="section shell">
          <ScrollReveal className="section-title-row"><div><p className="eyebrow eyebrow--violet">Simple pricing</p><h2>Choose your pace.</h2></div><label className="billing-switch"><span className={!annual ? 'selected' : ''}>Monthly</span><button type="button" role="switch" aria-checked={annual} onClick={() => setAnnual((value) => !value)}><span /></button><span className={annual ? 'selected' : ''}>Yearly <b>save 16%</b></span></label></ScrollReveal>
          <div className="pricing-grid">
            {plans.map((plan, index) => <ScrollReveal key={plan.name} delay={index * 0.06}><article className={`price-card ${plan.featured ? 'price-card--featured' : ''}`}>{plan.featured && <span className="plan-badge">Most loved</span>}<p>{plan.name}</p><h3>{annual && plan.monthly !== '₹0' ? `₹${Math.round(Number(plan.monthly.replace('₹', '')) * 0.84)}` : plan.monthly}<small>/ month</small></h3><span>{plan.note}</span><ul>{plan.features.map((feature) => <li key={feature}><Check size={16} />{feature}</li>)}</ul><Link to="/sign-up" className={`button ${plan.featured ? 'button--white' : 'button--outline-violet'}`}>Choose {plan.name}</Link></article></ScrollReveal>)}
          </div>
        </section>

        <section className="shell violet-testimonial"><ScrollReveal><div className="quote-mark">“</div><blockquote>Violet made my money feel less like a spreadsheet and more like a plan I actually want to follow.</blockquote><div className="quote-person"><span className="avatar avatar--sky">NK</span><span><strong>Nisha Kapoor</strong><small>Independent filmmaker, Mumbai</small></span></div></ScrollReveal><div className="testimonial-orbit" aria-hidden="true"><span className="avatar avatar--peach">A</span><span className="avatar avatar--mint">K</span><span className="avatar avatar--lilac">M</span><span className="avatar avatar--orange">S</span><span className="avatar avatar--sky">R</span></div></section>

        <section className="shell cta-banner cta-banner--violet"><div><p className="eyebrow">A BETTER BEGINNING</p><h2>Your money has room to grow.</h2><p>Open your account in minutes. No paperwork theatre, no monthly surprises.</p></div><Link to="/sign-up" className="button button--white">Open free account <ArrowRight size={17} /></Link></section>
      </main>
      <SiteFooter brand="violet" theme="violet" />
    </div>
  )
}
