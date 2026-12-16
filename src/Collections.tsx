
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

function Collections({ onBack }: { onBack: () => void }) {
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
          <article className="collection-card" key={category.name}>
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
