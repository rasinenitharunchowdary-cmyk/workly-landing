import { motion } from 'framer-motion'
import { Apple, ArrowRight, CheckCircle2, Clock3, MapPin, Minus, Plus, Search, Star } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ScrollReveal } from '../components/ScrollReveal'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'

const dishes = [
  { name: 'Chilli crunch pizza', shop: 'Melt House', price: 429, rating: '4.9', category: 'Pizza', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=85' },
  { name: 'Truffle smash burger', shop: 'Salt & Smoke', price: 349, rating: '4.8', category: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=85' },
  { name: 'Fiery udon bowl', shop: 'Auntie Nori', price: 389, rating: '4.7', category: 'Bowls', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=85' },
  { name: 'Morning almond croissant', shop: 'Brio Bakery', price: 199, rating: '4.9', category: 'Bakery', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=85' },
  { name: 'Garden pesto pizza', shop: 'Melt House', price: 399, rating: '4.8', category: 'Pizza', image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=700&q=85' },
  { name: 'Crispy chicken burger', shop: 'Little Bird', price: 329, rating: '4.6', category: 'Burgers', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=85' },
]

const categories = ['All', 'Pizza', 'Burgers', 'Bowls', 'Bakery']

export function FoodLanding() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [cart, setCart] = useState<Record<string, number>>({})
  const [query, setQuery] = useState('')
  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0)
  const listedDishes = useMemo(() => dishes.filter((dish) => (activeCategory === 'All' || dish.category === activeCategory) && `${dish.name} ${dish.shop}`.toLowerCase().includes(query.toLowerCase())), [activeCategory, query])
  const add = (name: string) => setCart((items) => ({ ...items, [name]: (items[name] || 0) + 1 }))
  const remove = (name: string) => setCart((items) => ({ ...items, [name]: Math.max((items[name] || 0) - 1, 0) }))

  return (
    <div className="page page--bite">
      <SiteHeader brand="bite" theme="coral" actionLabel={cartCount ? `${cartCount} in basket` : 'Order now'} sectionLink={{ href: '#menu', label: 'Menu' }} />
      <main>
        <section className="bite-hero shell">
          <motion.div className="bite-hero__copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}>
            <p className="eyebrow eyebrow--coral"><span /> Good food, in your good mood</p>
            <h1>Faster delivery &<br /><em>easy pickup.</em></h1>
            <p className="hero-copy">Your neighbourhood’s most delicious things, thoughtfully delivered without the hunger games.</p>
            <div className="location-search"><MapPin size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="What are you craving?" aria-label="Search food" /><a href="#menu"><Search size={17} /><span>Find food</span></a></div>
            <div className="app-badges"><span><Apple size={18} /><b>Download on the<br />App Store</b></span><span><span className="play-triangle">▶</span><b>GET IT ON<br />Google Play</b></span></div>
          </motion.div>
          <motion.div className="bite-hero__art" initial={{ opacity: 0, scale: 0.94, rotate: -2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}>
            <div className="coral-blob" />
            <img src="https://images.unsplash.com/photo-1528712306091-ed0763094c98?auto=format&fit=crop&w=900&q=85" alt="Friends sharing food together" />
            <motion.div className="food-float food-float--delivery" animate={{ y: [0, -9, 0] }} transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}><span className="food-icon">🛵</span><span><strong>On its way!</strong><small>Arrives in 17 min</small></span></motion.div>
            <motion.div className="food-float food-float--rating" animate={{ y: [0, 8, 0] }} transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}><span className="star-bubble"><Star size={16} fill="currentColor" /></span><span><strong>4.9 out of 5</strong><small>from hungry locals</small></span></motion.div>
          </motion.div>
        </section>

        <section className="bite-stats shell"><div><Clock3 /><span><strong>25 min</strong><small>average delivery</small></span></div><div><MapPin /><span><strong>1,200+</strong><small>local favourites</small></span></div><div><CheckCircle2 /><span><strong>4.9/5</strong><small>happy food people</small></span></div></section>

        <section id="menu" className="section shell">
          <ScrollReveal className="section-title-row"><div><p className="eyebrow eyebrow--coral">Special menu for you</p><h2>What sounds delicious?</h2></div><div className="category-tabs" aria-label="Food categories">{categories.map((category) => <button type="button" key={category} onClick={() => setActiveCategory(category)} className={activeCategory === category ? 'active' : ''}>{category}</button>)}</div></ScrollReveal>
          <div className="food-grid">
            {listedDishes.map((dish, index) => <ScrollReveal key={dish.name} delay={(index % 3) * 0.06}><article className="food-card"><div className="food-card__image"><img src={dish.image} alt={dish.name} /><span><Star size={13} fill="currentColor" /> {dish.rating}</span></div><div className="food-card__body"><p>{dish.shop}</p><h3>{dish.name}</h3><div className="food-card__foot"><strong>₹{dish.price}</strong>{cart[dish.name] ? <span className="quantity-control"><button type="button" aria-label={`Remove ${dish.name}`} onClick={() => remove(dish.name)}><Minus size={14} /></button><b>{cart[dish.name]}</b><button type="button" aria-label={`Add another ${dish.name}`} onClick={() => add(dish.name)}><Plus size={14} /></button></span> : <button type="button" className="add-button" onClick={() => add(dish.name)} aria-label={`Add ${dish.name}`}><Plus size={17} /></button>}</div></div></article></ScrollReveal>)}
          </div>
          {listedDishes.length === 0 && <p className="empty-state">We could not find that craving. Try “pizza” or “burger”.</p>}
        </section>

        <section className="section section--blush">
          <div className="shell bite-app">
            <ScrollReveal className="bite-app__copy"><p className="eyebrow eyebrow--coral">The tiny food ritual</p><h2>Your favourite places, always close.</h2><p>Save the go-to order. Track every craving. Pick up on your way home. It is all in the app.</p><ul className="check-list check-list--coral"><li><CheckCircle2 /> Honest delivery times</li><li><CheckCircle2 /> Local-first recommendations</li><li><CheckCircle2 /> One-tap reorders</li></ul><Link to="/sign-up" className="button button--coral">Get the Bite app <ArrowRight size={17} /></Link></ScrollReveal>
            <ScrollReveal delay={0.1} className="phone-display"><div className="phone-notch" /><div className="phone-screen"><div className="phone-screen__bar"><span>12:45</span><span>●●●</span></div><p>Good afternoon, Sam</p><h3>What will make today better?</h3><img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=85" alt="Pizza in Bite app preview" /><div className="phone-screen__nav"><span>⌂</span><span>⌕</span><span>♡</span><span>◉</span></div></div><motion.div className="phone-chip" animate={{ y: [0, -8, 0] }} transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}>Delivered hot ♨</motion.div></ScrollReveal>
          </div>
        </section>

        <section className="shell food-reviews"><ScrollReveal><p className="eyebrow eyebrow--coral">The word on the street</p><h2>Food people talk.</h2></ScrollReveal><div className="review-grid">{[['“The app that understands my 9pm snack brain.”', 'Aarav, Koramangala'], ['“I ordered for eight people and looked wildly organised.”', 'Rohini, Bandra'], ['“Excellent local picks; even better delivery updates.”', 'Nikhil, Indiranagar']].map(([quote, author], index) => <ScrollReveal key={author} delay={index * 0.07}><article className="review-card"><div>★★★★★</div><blockquote>{quote}</blockquote><p>{author}</p></article></ScrollReveal>)}</div></section>

        <section className="shell cta-banner cta-banner--coral"><div><p className="eyebrow">MAKE A MEAL OF IT</p><h2>Good food is ready when you are.</h2><p>Find your new comfort order, or rediscover the old reliable.</p></div><a href="#menu" className="button button--dark">See nearby food <ArrowRight size={17} /></a></section>
      </main>
      <SiteFooter brand="bite" theme="coral" />
    </div>
  )
}
