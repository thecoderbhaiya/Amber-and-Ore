
type Product = {
  name: string
  category: string
  price: string
}

function Wishlist({
  items,
  onRemove,
  onBack,
  onShop,
}: {
  items: Product[]
  onRemove: (product: Product) => void
  onBack: () => void
  onShop: () => void
}) {
  return (
    <main className="shop-page">
      <section className="shop-heading">
        <button className="back-button" onClick={onBack}>
          ← BACK TO HOME
        </button>
        <p className="eyebrow">YOUR PERSONAL COLLECTION</p>
        <h1>My Wishlist ♡</h1>
        <p>Your favourite pieces, saved in one place.</p>
      </section>

      <section className="shop-products">
        <div className="shop-toolbar">
          <span>SAVED JEWELLERY</span>
          <span>{items.length} PRODUCTS</span>
        </div>

        {items.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <h2>Your wishlist is empty ♡</h2>
            <p>Save the jewellery you love and find it here.</p>
            <button className="add-to-bag" onClick={onShop}>
              EXPLORE SHOP
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {items.map((product) => (
              <article className="product-card" key={product.name}>
                <div className="product-placeholder">
                  <span>A&O</span>
                </div>
                <p>{product.category}</p>
                <h3>{product.name}</h3>
                <strong>{product.price}</strong>

                <button
                  className="add-to-bag"
                  onClick={() => onRemove(product)}
                  style={{ marginTop: '15px' }}
                >
                  ♡ REMOVE FROM WISHLIST
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default Wishlist
