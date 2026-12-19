
import { useMemo, useState, useEffect } from 'react'

type Product = {
  name: string
  category: string
  price: string
}

const products: Product[] = [
  { name: 'Golden Elegance Necklace', category: 'NECKLACES', price: '₹4,999' },
  { name: 'Classic Gold Ring', category: 'RINGS', price: '₹2,499' },
  { name: 'Pearl Drop Earrings', category: 'EARRINGS', price: '₹3,299' },
  { name: 'Luxury Gold Bracelet', category: 'BRACELETS', price: '₹3,999' },
  { name: 'Minimal Gold Pendant', category: 'NECKLACES', price: '₹3,499' },
  { name: 'Eternal Band Ring', category: 'RINGS', price: '₹2,999' },
  { name: 'Golden Pearl Studs', category: 'EARRINGS', price: '₹1,999' },
  { name: 'Classic Charm Bracelet', category: 'BRACELETS', price: '₹4,499' },
]

const getNumericPrice = (price: string) =>
  Number(price.replace(/[₹,]/g, ''))

function Shop({
  onBack,
  initialSearch = '',
  wishlistItems,
  onToggleWishlist,
}: {
  onBack: () => void
  initialSearch?: string
  wishlistItems: Product[]
  onToggleWishlist: (product: Product) => void
}) {
  const [search, setSearch] = useState(initialSearch)
  const [category, setCategory] = useState('ALL')
  const [minPrice, setMinPrice] = useState('ALL')
  const [maxPrice, setMaxPrice] = useState('ALL')
  const [sort, setSort] = useState('FEATURED')

  useEffect(() => {
    setSearch(initialSearch)
  }, [initialSearch])

  const filteredProducts = useMemo(() => {
    const result = products.filter((product) => {
      const numericPrice = getNumericPrice(product.price)

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase())

      const matchesCategory =
        category === 'ALL' || product.category === category

      const matchesMinPrice =
        minPrice === 'ALL' || numericPrice >= Number(minPrice)

      const matchesMaxPrice =
        maxPrice === 'ALL' || numericPrice <= Number(maxPrice)

      return (
        matchesSearch &&
        matchesCategory &&
        matchesMinPrice &&
        matchesMaxPrice
      )
    })

    if (sort === 'LOW_HIGH') {
      result.sort((a, b) => getNumericPrice(a.price) - getNumericPrice(b.price))
    } else if (sort === 'HIGH_LOW') {
      result.sort((a, b) => getNumericPrice(b.price) - getNumericPrice(a.price))
    } else if (sort === 'NAME') {
      result.sort((a, b) => a.name.localeCompare(b.name))
    }

    return result
  }, [search, category, minPrice, maxPrice, sort])

  const clearFilters = () => {
    setSearch('')
    setCategory('ALL')
    setMinPrice('ALL')
    setMaxPrice('ALL')
    setSort('FEATURED')
  }

  const hasActiveFilters =
    search !== '' ||
    category !== 'ALL' ||
    minPrice !== 'ALL' ||
    maxPrice !== 'ALL' ||
    sort !== 'FEATURED'

  const controlStyle: React.CSSProperties = {
    width: '100%',
    minWidth: 0,
    padding: '14px 15px',
    border: '1px solid #b49460',
    background: '#fff',
    color: '#29231c',
    fontSize: '13px',
    borderRadius: '3px',
    outline: 'none',
  }

  return (
    <main className="shop-page">
      <section className="shop-heading">
        <button className="back-button" onClick={onBack}>
          ← BACK TO HOME
        </button>

        <p className="eyebrow">THE EMBER AND ORE COLLECTION</p>
        <h1>Shop All</h1>
        <p>Discover jewellery made for every timeless moment.</p>
      </section>

      <section className="shop-products">
        <div className="shop-toolbar">
          <span>ALL JEWELLERY</span>
          <span>{filteredProducts.length} PRODUCTS</span>
        </div>

        <div
          style={{
            margin: '25px 0 35px',
            padding: '22px',
            background: '#eee8de',
            border: '1px solid rgba(180,148,96,.3)',
          }}
        >
          <p
            style={{
              color: '#94713e',
              fontSize: '11px',
              letterSpacing: '2px',
              marginBottom: '15px',
            }}
          >
            FIND YOUR PERFECT PIECE
          </p>

          <input
            type="search"
            aria-label="Search jewellery"
            placeholder="⌕ Search necklaces, rings, earrings..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={controlStyle}
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))',
              gap: '12px',
              marginTop: '14px',
            }}
          >
            <select
              aria-label="Filter by category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={controlStyle}
            >
              <option value="ALL">All Categories</option>
              <option value="NECKLACES">Necklaces</option>
              <option value="RINGS">Rings</option>
              <option value="EARRINGS">Earrings</option>
              <option value="BRACELETS">Bracelets</option>
            </select>

            <select
              aria-label="Minimum price"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              style={controlStyle}
            >
              <option value="ALL">Minimum Price</option>
              <option value="2000">₹2,000</option>
              <option value="2500">₹2,500</option>
              <option value="3000">₹3,000</option>
              <option value="3500">₹3,500</option>
              <option value="4000">₹4,000</option>
            </select>

            <select
              aria-label="Maximum price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              style={controlStyle}
            >
              <option value="ALL">Maximum Price</option>
              <option value="2000">₹2,000</option>
              <option value="2500">₹2,500</option>
              <option value="3000">₹3,000</option>
              <option value="3500">₹3,500</option>
              <option value="4000">₹4,000</option>
              <option value="5000">₹5,000</option>
            </select>

            <select
              aria-label="Sort products"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              style={controlStyle}
            >
              <option value="FEATURED">Featured</option>
              <option value="LOW_HIGH">Price: Low to High</option>
              <option value="HIGH_LOW">Price: High to Low</option>
              <option value="NAME">Name: A to Z</option>
            </select>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
              marginTop: '18px',
            }}
          >
            <span style={{ color: '#766b5b', fontSize: '12px' }}>
              Showing {filteredProducts.length} of {products.length} products
            </span>

            <button
              type="button"
              onClick={clearFilters}
              disabled={!hasActiveFilters}
              style={{
                padding: '10px 16px',
                background: hasActiveFilters ? '#171511' : '#b8b0a4',
                color: '#f5efe4',
                border: 'none',
                fontSize: '10px',
                letterSpacing: '1px',
                cursor: hasActiveFilters ? 'pointer' : 'not-allowed',
              }}
            >
              CLEAR ALL FILTERS
            </button>
          </div>
        </div>

        <div className="product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => {
              const isSaved = wishlistItems.some(
                (item) => item.name === product.name
              )

              return (
                <article className="product-card" key={product.name}>
                  <div
                    className="product-placeholder"
                    style={{ position: 'relative' }}
                  >
                    <span>E&O</span>

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product)}
                      aria-label={
                        isSaved ? 'Remove from wishlist' : 'Add to wishlist'
                      }
                      aria-pressed={isSaved}
                      style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        background: '#fff',
                        border: '1px solid #b49460',
                        borderRadius: '50%',
                        width: '38px',
                        height: '38px',
                        fontSize: '22px',
                        cursor: 'pointer',
                        color: '#94713e',
                      }}
                    >
                      {isSaved ? '♥' : '♡'}
                    </button>
                  </div>

                  <p>{product.category}</p>
                  <h3>{product.name}</h3>
                  <strong>{product.price}</strong>
                </article>
              )
            })
          ) : (
            <div
              style={{
                padding: '45px 20px',
                textAlign: 'center',
                gridColumn: '1 / -1',
              }}
            >
              <h2
                style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontWeight: 400,
                  fontSize: '32px',
                  marginBottom: '12px',
                }}
              >
                No Pieces Found
              </h2>
              <p style={{ color: '#81796d', fontSize: '13px' }}>
                Try changing your search or price filters.
              </p>
              <button
                type="button"
                className="back-button"
                onClick={clearFilters}
                style={{ marginTop: '20px' }}
              >
                RESET FILTERS
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

export default Shop
