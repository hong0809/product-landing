const facts = [
  { label: 'Calories', value: '220' },
  { label: 'Total Fat', value: '9g' },
  { label: 'Saturated Fat', value: '2g' },
  { label: 'Total Carbohydrate', value: '24g' },
  { label: 'Dietary Fiber', value: '5g' },
  { label: 'Sugars', value: '10g (no sugar added)' },
  { label: 'Protein', value: '12g' },
  { label: 'Sodium', value: '95mg' },
]

const ingredients = [
  { name: 'Almonds', desc: 'Roasted whole almonds for crunch, healthy fats, and vitamin E.' },
  { name: 'Dates', desc: 'Naturally sweet and binds the bar together — no added sugar needed.' },
  { name: 'Rolled Oats', desc: 'Slow-release energy and a hearty texture.' },
  { name: 'Peanut Butter', desc: 'Adds creaminess, protein, and healthy monounsaturated fats.' },
  { name: 'Dark Chocolate', desc: '70% cacao, just enough for a rich, satisfying bite.' },
  { name: 'Chia Seeds', desc: 'Extra fiber and omega-3s in every bar.' },
  { name: 'Honey', desc: 'A touch of natural sweetness, sourced from local apiaries.' },
  { name: 'Sea Salt', desc: 'Balances the sweetness and rounds out the flavor.' },
]

function Nutrition() {
  return (
    <div className="page nutrition-page">
      <header className="page-header">
        <p className="eyebrow">Nutrition</p>
        <h1>What's actually in a TerraBar</h1>
        <p className="page-sub">
          Per bar (50g). Every ingredient is whole and recognizable — nothing hidden behind a
          chemical name.
        </p>
      </header>

      <section className="nutrition-panel">
        <div className="facts-table">
          <div className="facts-title">Nutrition Facts</div>
          <div className="facts-serving">Serving size: 1 bar (50g)</div>
          <ul>
            {facts.map((f) => (
              <li key={f.label}>
                <span>{f.label}</span>
                <strong>{f.value}</strong>
              </li>
            ))}
          </ul>
        </div>

        <div className="ingredients-list">
          <h2>Ingredient Breakdown</h2>
          <div className="ingredient-grid">
            {ingredients.map((ing) => (
              <div className="ingredient-card" key={ing.name}>
                <h3>{ing.name}</h3>
                <p>{ing.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Nutrition
