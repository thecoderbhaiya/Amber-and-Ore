
function OurStory({ onBack }: { onBack: () => void }) {
  return (
    <main className="story-page">
      <section className="story-hero">
        <p className="eyebrow">THE SOUL OF AMBER AND ORE</p>
        <h1>Our Story</h1>
        <p>TIMELESS ELEGANCE · FINE JEWELLERY</p>
      </section>

      <section className="story-content">
        <p className="eyebrow">OUR PHILOSOPHY</p>
        <h2>
          Beauty Is Timeless.
          <br />
          <em>Elegance Is Eternal.</em>
        </h2>
        <p>
          Amber and Ore was created with a love for timeless
          design, thoughtful details and meaningful elegance.
          We believe jewellery is more than an accessory —
          it is a part of your story.
        </p>
        <p>
          Every design celebrates individuality, grace and
          the beauty of life's special moments.
        </p>
        <button className="back-button" onClick={onBack}>
          ← BACK TO HOME
        </button>
      </section>
    </main>
  )
}

export default OurStory
