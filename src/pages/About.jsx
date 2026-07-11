const values = [
  {
    title: 'Whole ingredients only',
    text: 'If we can\'t picture where an ingredient comes from, it doesn\'t go in the bar.',
  },
  {
    title: 'Small batches',
    text: 'We make TerraBar in small batches so quality never gets diluted by scale.',
  },
  {
    title: 'Honest sourcing',
    text: 'We work directly with farms that share our standards for how food should be grown.',
  },
]

function About() {
  return (
    <div className="page about-page">
      <header className="page-header">
        <p className="eyebrow">About Us</p>
        <h1>Snacking, the way nature intended</h1>
        <p className="page-sub">
          TerraBar started with a simple frustration: most "protein bars" are really candy bars
          in disguise, loaded with syrups and additives we couldn't pronounce. We wanted
          something better — a bar made from real food, that actually tastes like it.
        </p>
      </header>

      <section className="story">
        <h2>Our story</h2>
        <p>
          It began in a small kitchen, testing recipes with oats, nuts, and dates until we found
          a combination that was both genuinely nutritious and genuinely delicious. No lab-made
          sweeteners, no protein isolates, no shortcuts — just ingredients you'd find in your own
          pantry, pressed into something you can take anywhere.
        </p>
        <p>
          Today TerraBar is still made in small batches, with ingredients sourced from farms we
          trust. Our goal hasn't changed: fuel that's honest about what's in it.
        </p>
      </section>

      <section className="values">
        <h2 className="section-title">What we stand for</h2>
        <div className="values-grid">
          {values.map((v) => (
            <div className="value-card" key={v.title}>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default About
