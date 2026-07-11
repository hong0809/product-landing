import { Link } from 'react-router-dom'

const highlights = [
  {
    icon: '🌾',
    title: 'Whole-food ingredients',
    text: 'Oats, almonds, dates, and honey — nothing you can\'t pronounce.',
  },
  {
    icon: '🚫',
    title: 'No artificial anything',
    text: 'No artificial sweeteners, flavors, or preservatives. Ever.',
  },
  {
    icon: '💪',
    title: '12g of protein',
    text: 'Enough to keep you going, from nuts and seeds, not powders.',
  },
  {
    icon: '🌱',
    title: 'Sustainably sourced',
    text: 'Ingredients sourced from farms that care about the land.',
  },
]

const flavors = [
  { name: 'Almond Date Crunch', desc: 'Toasted almonds, soft dates, a pinch of sea salt.' },
  { name: 'Peanut Butter Chocolate', desc: 'Creamy peanut butter with dark chocolate chips.' },
  { name: 'Berry Chia', desc: 'Tart dried berries and chia seeds for extra fiber.' },
]

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">Natural Protein Bar</p>
          <h1>Real ingredients. Real energy.</h1>
          <p className="hero-sub">
            TerraBar is a protein bar made the way nature intended — whole ingredients you can
            see and recognize, with no fillers or artificial sweeteners.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#flavors">
              Get Yours
            </a>
            <Link className="btn btn-ghost" to="/nutrition">
              See Nutrition Facts
            </Link>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="bar-graphic">
            <span>🍫</span>
          </div>
        </div>
      </section>

      <section className="highlights">
        {highlights.map((item) => (
          <div className="highlight-card" key={item.title}>
            <div className="highlight-icon">{item.icon}</div>
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </div>
        ))}
      </section>

      <section className="flavors" id="flavors">
        <h2 className="section-title">Choose your flavor</h2>
        <div className="flavor-grid">
          {flavors.map((f) => (
            <div className="flavor-card" key={f.name}>
              <h3>{f.name}</h3>
              <p>{f.desc}</p>
              <button type="button" className="btn btn-primary btn-small">
                Order Now
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <h2>Fuel your day, naturally.</h2>
        <p>Made in small batches with ingredients you already know.</p>
        <a className="btn btn-primary" href="#flavors">
          Shop TerraBar
        </a>
      </section>
    </>
  )
}

export default Home
