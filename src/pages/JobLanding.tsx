import { motion } from 'framer-motion'
import { ArrowRight, Bookmark, BriefcaseBusiness, CheckCircle2, ChevronRight, MapPin, Search, Sparkles, UsersRound } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ScrollReveal } from '../components/ScrollReveal'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'

const jobCards = [
  { title: 'Senior Product Designer', company: 'Linear Studio', location: 'Remote · India', pay: '₹28–34L', color: 'peach', initials: 'LS' },
  { title: 'Brand Strategist', company: 'Northstar', location: 'Bengaluru · Hybrid', pay: '₹18–22L', color: 'lilac', initials: 'N' },
  { title: 'Frontend Engineer', company: 'Spellbook', location: 'Remote · APAC', pay: '₹24–30L', color: 'sky', initials: 'S' },
  { title: 'Growth Marketing Lead', company: 'Morrow', location: 'Mumbai · Hybrid', pay: '₹20–26L', color: 'mint', initials: 'M' },
  { title: 'Customer Researcher', company: 'Forest & Co.', location: 'Delhi · Remote', pay: '₹16–20L', color: 'lemon', initials: 'F' },
  { title: 'Motion Designer', company: 'Frame by Frame', location: 'Remote · India', pay: '₹15–22L', color: 'coral', initials: 'FF' },
]

const perks = [
  { icon: Sparkles, title: 'Smart matches', body: 'A calmer feed, tuned to your skills and ambitions.' },
  { icon: UsersRound, title: 'Real people', body: 'Meet the humans behind roles before you apply.' },
  { icon: BriefcaseBusiness, title: 'Better context', body: 'See salary, flexibility, and team rituals up front.' },
]

export function JobLanding() {
  const [query, setQuery] = useState('')
  const [saved, setSaved] = useState<string[]>([])
  const visibleJobs = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return jobCards
    return jobCards.filter((job) => `${job.title} ${job.company} ${job.location}`.toLowerCase().includes(normalized))
  }, [query])

  function toggleSaved(title: string) {
    setSaved((items) => (items.includes(title) ? items.filter((item) => item !== title) : [...items, title]))
  }

  return (
    <div className="page page--workly">
      <SiteHeader brand="workly" theme="mint" actionLabel="Find your fit" />
      <main>
        <section className="workly-hero shell">
          <motion.div className="workly-hero__copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}>
            <p className="eyebrow eyebrow--mint"><span /> Careers that fit your life</p>
            <h1>Find work that makes your next chapter <em>brighter.</em></h1>
            <p className="hero-copy">A thoughtful job board for people who care about the work, the team, and the space in between.</p>
            <label className="search-panel" htmlFor="job-search">
              <Search size={19} aria-hidden="true" />
              <input id="job-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Role, skill, or company" />
              <a href="#roles" className="button button--mint">Search jobs <ArrowRight size={17} /></a>
            </label>
            <div className="hero-trust"><CheckCircle2 size={16} /> 12,000+ people found a kinder next step this month</div>
          </motion.div>
          <motion.div className="workly-hero__art" initial={{ opacity: 0, scale: 0.94, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}>
            <div className="mint-blob" />
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85" alt="Professional smiling toward the camera" />
            <motion.div className="floating-card floating-card--role" animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4.4, ease: 'easeInOut' }}>
              <span className="avatar avatar--orange">A</span>
              <span><strong>New role match</strong><small>Product Designer</small></span>
              <ChevronRight size={18} />
            </motion.div>
            <motion.div className="floating-card floating-card--profile" animate={{ y: [0, 9, 0] }} transition={{ repeat: Infinity, duration: 4.8, ease: 'easeInOut', delay: 0.4 }}>
              <span className="progress-ring">86</span>
              <span><strong>Your profile is glowing</strong><small>4 more signals added</small></span>
            </motion.div>
            <div className="doodle doodle--one">✦</div>
            <div className="doodle doodle--two">✳</div>
          </motion.div>
        </section>

        <section className="trust-strip shell" aria-label="Workly statistics">
          <div><strong>4.9/5</strong><span>from candidates</span></div>
          <div><strong>2,800+</strong><span>thoughtful teams</span></div>
          <div><strong>86%</strong><span>hear back within a week</span></div>
          <div className="trust-avatars"><span className="avatar avatar--peach">J</span><span className="avatar avatar--sky">M</span><span className="avatar avatar--lilac">A</span><span>+12k members</span></div>
        </section>

        <section id="features" className="section shell">
          <ScrollReveal className="section-intro section-intro--center">
            <p className="eyebrow eyebrow--mint">Less noise, more signal</p>
            <h2>A different way to look for a job.</h2>
            <p>Every detail is designed to make the decision feel a little more human.</p>
          </ScrollReveal>
          <div className="feature-grid feature-grid--workly">
            {perks.map(({ icon: Icon, title, body }, index) => (
              <ScrollReveal key={title} delay={index * 0.08}>
                <article className="feature-card">
                  <span className="feature-icon"><Icon size={22} /></span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <a href="#roles">Explore <ArrowRight size={16} /></a>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section id="roles" className="section section--pale">
          <div className="shell">
            <ScrollReveal className="section-title-row">
              <div>
                <p className="eyebrow eyebrow--mint">Open roles</p>
                <h2>Made for your momentum.</h2>
              </div>
              <a className="text-link" href="#roles">Browse all positions <ArrowRight size={17} /></a>
            </ScrollReveal>
            <div className="job-grid">
              {visibleJobs.map((job, index) => {
                const isSaved = saved.includes(job.title)
                return (
                  <ScrollReveal key={job.title} delay={(index % 3) * 0.05}>
                    <article className="job-card">
                      <div className="job-card__top"><span className={`company-logo company-logo--${job.color}`}>{job.initials}</span><button type="button" className={isSaved ? 'saved' : ''} aria-label={`Save ${job.title}`} onClick={() => toggleSaved(job.title)}><Bookmark size={18} fill={isSaved ? 'currentColor' : 'none'} /></button></div>
                      <h3>{job.title}</h3>
                      <p>{job.company}</p>
                      <div className="job-card__meta"><span><MapPin size={14} /> {job.location}</span><strong>{job.pay}</strong></div>
                    </article>
                  </ScrollReveal>
                )
              })}
            </div>
            {visibleJobs.length === 0 && <p className="empty-state">No roles match “{query}” yet. Try a broader search.</p>}
          </div>
        </section>

        <section className="shell workly-story">
          <ScrollReveal className="workly-story__image"><img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=85" alt="Team collaborating around a table" /></ScrollReveal>
          <ScrollReveal delay={0.12} className="workly-story__copy">
            <p className="eyebrow eyebrow--mint">Inside the teams</p>
            <h2>Get the feeling before you get the offer.</h2>
            <p>Meet future teammates, discover how they collaborate, and see what a good Monday actually looks like.</p>
            <ul className="check-list"><li><CheckCircle2 /> Team stories, not stock phrases</li><li><CheckCircle2 /> Salary and flexibility without the chase</li><li><CheckCircle2 /> A simple application, every time</li></ul>
            <Link to="/sign-up" className="button button--mint">Create your profile <ArrowRight size={17} /></Link>
          </ScrollReveal>
        </section>

        <section className="shell cta-banner cta-banner--mint">
          <div><p className="eyebrow">YOUR NEXT GOOD THING</p><h2>Ready to find work that fits?</h2><p>Set your compass once. Let the right opportunities find you.</p></div>
          <Link to="/sign-up" className="button button--dark">Join Workly <ArrowRight size={17} /></Link>
        </section>
      </main>
      <SiteFooter brand="workly" theme="mint" />
    </div>
  )
}
