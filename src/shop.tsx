import { useMemo, useState, useEffect } from 'react'
import { supabase } from './supabase'

type Product = {
  name: string
  category: string
  price: string
}

function Shop({
  onBack,
  initialSearch = '',
  initialCategory = 'ALL',
  wishlistItems,
  onToggleWishlist,
  onViewed,
  onAddToCart,
}: {
  onBack: () => void
  initialSearch?: string
  initialCategory?: string
  wishlistItems: Product[]
  onToggleWishlist: (product: Product) => void
  onViewed: (product: Product) => void
  onAddToCart: (product: Product) => void
}) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [search, setSearch] = useState(initialSearch)
  const [category, setCategory] = useState(initialCategory)
  const [maxPrice, setMaxPrice] = useState('ALL')

  useEffect(() => {
    setSearch(initialSearch)
  }, [initialSearch])

  useEffect(() => {
    setCategory(initialCategory)
  }, [initialCategory])

  useEffect(() => {
    let active = true

    const loadProducts = async () => {
      setLoading(true)
      setLoadError('')
      const { data, error } = await supabase
        .from('products')
        .select('name, price, categories(name)')
        .eq('is_active', true)
        .order('name', { ascending: true })

      if (!active) return

      if (error) {
        console.error('Product catalogue load failed:', error.message)
        setLoadError('We could not load the collection right now. Please try again.')
        setProducts([])
      } else {
        setProducts((data ?? []).map((row: any) => ({
          name: row.name,
          category: String(row.categories?.name ?? 'JEWELLERY').toUpperCase(),
          price: '₹' + Number(row.price).toLocaleString('en-IN'),
        })))
      }
      setLoading(false)
    }

    void loadProducts()
    return () => { active = false }
  }, [])

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase())

      const matchesCategory =
        category === 'ALL' || product.category === category

      const numericPrice = Number(product.price.replace(/[₹,]/g, ''))
      const matchesPrice =
        maxPrice === 'ALL' || numericPrice <= Number(maxPrice)

      return matchesSearch && matchesCategory && matchesPrice
    })
  }, [products, search, category, maxPrice])

  const controlStyle = {
    padding: '14px 16px',
    border: '1px solid #b49460',
    background: '#fff',
    color: '#29231c',
    fontSize: '14px',
    borderRadius: '4px',
    width: '100%',
    outline: 'none',
  }

  return (
    <main className="shop-page">
      <section className="shop-heading">
        <button className="back-button" onClick={onBack}>
          ← BACK TO HOME
        </button>
        <p className="eyebrow">THE EMBER AND ORE COLLECTION</p>
        <h1>{category === "ALL" ? "Shop All" : `${category.charAt(0)}${category.slice(1).toLowerCase()}`}</h1>
        <p>Discover jewellery made for every timeless moment.</p>
      </section>

      <section className="shop-products">
        <div className="shop-toolbar">
          <span>{category === "ALL" ? "ALL JEWELLERY" : `${category} COLLECTION`}</span>
          <span>{loading ? 'LOADING…' : `${filteredProducts.length} PRODUCTS`}</span>
        </div>

        <div style={{ margin: '25px 0' }}>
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
              gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
              gap: '15px',
              marginTop: '15px',
            }}
          >
            <select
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
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              style={controlStyle}
            >
              <option value="ALL">All Prices</option>
              <option value="2000">Under ₹2,000</option>
              <option value="2500">Under ₹2,500</option>
              <option value="3000">Under ₹3,000</option>
              <option value="3500">Under ₹3,500</option>
              <option value="4000">Under ₹4,000</option>
              <option value="5000">Under ₹5,000</option>
            </select>
          </div>
        </div>

        {loading ? (
          <p style={{ padding: '30px', textAlign: 'center' }}>Loading the latest collection…</p>
        ) : loadError ? (
          <p role="alert" style={{ padding: '30px', textAlign: 'center' }}>{loadError}</p>
        ) : (
          <div className="product-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => {
                const isSaved = wishlistItems.some(
                  (item) => item.name === product.name
                )

                return (
                  <article className="product-card" key={product.name} onClick={() => onViewed(product)}>
                    <div
                      className="product-placeholder"
                      style={{ position: 'relative' }}
                    >
                      <span>E&O</span>
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation()
                          onToggleWishlist(product)
                        }}
                        aria-label={
                          isSaved ? 'Remove from wishlist' : 'Add to wishlist'
                        }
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
                    <button
                      type="button"
                      className="add-to-bag"
                      onClick={(event) => {
                        event.stopPropagation()
                        onAddToCart(product)
                      }}
                    >
                      ADD TO BAG
                    </button>
                  </article>
                )
              })
            ) : (
              <p style={{ padding: '30px', textAlign: 'center' }}>
                No products found. Try another search.
              </p>
            )}
          </div>
        )}
      </section>
    </main>
  )
}

export default Shop
