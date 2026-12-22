
const categories = [
  {
    name: 'Necklaces',
    description: 'Elegant pieces that complete every look.',
    count: '12 DESIGNS',
  },
  {
    name: 'Rings',
    description: 'Timeless rings made for special moments.',
    count: '10 DESIGNS',
  },
  {
    name: 'Earrings',
    description: 'A touch of elegance in every detail.',
    count: '08 DESIGNS',
  },
  {
    name: 'Bracelets',
    description: 'Graceful designs for every occasion.',
    count: '06 DESIGNS',
  },
]

function Collections({ onBack, onSelectCategory }: { onBack: () => void; onSelectCategory: (category: string) => void }) {
  return (
    <main className="collections-page">
      <section className="collections-heading">
        <button className="back-button" onClick={onBack}>
  ← BACK TO HOME
</button>
        <p className="eyebrow">EXPLORE EMBER AND ORE</p>
        <h1>Our Collections</h1>
        <p>Find the perfect expression of your personal style.</p>
      </section>

      <section className="collections-list">
        {categories.map((category) => (
          <article className="collection-card" key={category.name} role="button" tabIndex={0} onClick={() => onSelectCategory(category.name.toUpperCase())} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onSelectCategory(category.name.toUpperCase()) } }}>
            <div className="collection-image">
              <span>E&O</span>
            </div>
            <div className="collection-info">
              <p>{category.count}</p>
              <h2>{category.name}</h2>
              <span>{category.description}</span>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}

export default Collections
