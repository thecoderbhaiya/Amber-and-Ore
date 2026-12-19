
import './App.css'
import './HomePage.css'
import { useEffect, useState } from 'react'
import Shop from './shop'
import Wishlist from './Wishlist'
import FAQ from './FAQ'
import ShippingReturns from './ShippingReturns'
import PrivacyPolicy from './PrivacyPolicy'
import TermsConditions from './TermsConditions'
import Collections from './Collections'
import OurStory from './Ourstory'
import Contact from './contact'
import Cart from './Cart'
import Checkout from './Checkout'
import Account, { type OrderRecord } from './Account'
import Auth from './Auth'

const products = [
  { name: 'Golden Elegance Necklace', category: 'NECKLACES', price: '₹4,999' },
  { name: 'Classic Gold Ring', category: 'RINGS', price: '₹2,499' },
  { name: 'Pearl Drop Earrings', category: 'EARRINGS', price: '₹3,299' },
  { name: 'Luxury Gold Bracelet', category: 'BRACELETS', price: '₹3,999' },
]

type Product = (typeof products)[number]
type CartProduct = Product & { quantity: number }

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [cartItems, setCartItems] = useState<CartProduct[]>([])
  const [showSearch, setShowSearch] = useState(false)
  const [globalSearch, setGlobalSearch] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const [wishlistItems, setWishlistItems] = useState<Product[]>(() => {
    try {
      const saved =
        localStorage.getItem('ember-and-ore-wishlist') ||
        localStorage.getItem('amber-and-ore-wishlist')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const savedOrders =
        localStorage.getItem('ember-and-ore-orders') ||
        localStorage.getItem('amber-and-ore-orders')
      return savedOrders ? JSON.parse(savedOrders) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('ember-and-ore-wishlist', JSON.stringify(wishlistItems))
  }, [wishlistItems])

  useEffect(() => {
    localStorage.setItem('ember-and-ore-orders', JSON.stringify(orders))
  }, [orders])

  const navigateTo = (page: string) => {
    setCurrentPage(page)
    setMobileMenuOpen(false)
    setShowSearch(false)
  }

  const toggleWishlist = (product: Product) => {
    setWishlistItems((currentItems) => {
      const alreadySaved = currentItems.some(
        (item) => item.name === product.name
      )

      if (alreadySaved) {
        return currentItems.filter((item) => item.name !== product.name)
      }

      return [...currentItems, product]
    })
  }

  const addToCart = (product: Product) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.name === product.name
      )

      if (existingItem) {
        return currentItems.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...currentItems, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (index: number) => {
    setCartItems((currentItems) =>
      currentItems.filter((_, i) => i !== index)
    )
  }

  const updateQuantity = (index: number, change: number) => {
    setCartItems((currentItems) =>
      currentItems.map((item, i) =>
        i === index
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    )
  }

  const saveOrder = (order: OrderRecord) => {
    setOrders((currentOrders) => [order, ...currentOrders])
  }

  if (currentPage === 'auth') {
    return (
      <Auth
        onBack={() => navigateTo('home')}
        onAuthSubmit={() => {
          window.alert(
            'Login/Signup design is ready. Real account authentication will be enabled after backend connection.'
          )
        }}
      />
    )
  }

  if (currentPage === 'shop') {
    return (
      <Shop
        onBack={() => navigateTo('home')}
        initialSearch={globalSearch}
        wishlistItems={wishlistItems}
        onToggleWishlist={toggleWishlist}
      />
    )
  }

  if (currentPage === 'wishlist') {
    return (
      <Wishlist
        items={wishlistItems}
        onRemove={toggleWishlist}
        onBack={() => navigateTo('home')}
        onShop={() => navigateTo('shop')}
      />
    )
  }

  if (currentPage === 'faq') return <FAQ onBack={() => navigateTo('home')} />
  if (currentPage === 'shipping') return <ShippingReturns onBack={() => navigateTo('home')} />
  if (currentPage === 'privacy') return <PrivacyPolicy onBack={() => navigateTo('home')} />
  if (currentPage === 'terms') return <TermsConditions onBack={() => navigateTo('home')} />
  if (currentPage === 'collections') return <Collections onBack={() => navigateTo('home')} />
  if (currentPage === 'story') return <OurStory onBack={() => navigateTo('home')} />
  if (currentPage === 'contact') return <Contact onBack={() => navigateTo('home')} />

  if (currentPage === 'cart') {
    return (
      <Cart
        onBack={() => navigateTo('home')}
        items={cartItems}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
        onCheckout={() => navigateTo('checkout')}
      />
    )
  }

  if (currentPage === 'checkout') {
    return (
      <Checkout
        onBack={() => navigateTo('cart')}
        items={cartItems}
        onOrderPlaced={saveOrder}
      />
    )
  }

  if (currentPage === 'account') {
    return <Account onBack={() => navigateTo('home')} orders={orders} />
  }

  const navLinks = [
    { label: 'HOME', page: 'home' },
    { label: 'SHOP', page: 'shop' },
    { label: 'COLLECTIONS', page: 'collections' },
    { label: 'OUR STORY', page: 'story' },
    { label: 'CONTACT', page: 'contact' },
    { label: 'FAQ', page: 'faq' },
    { label: 'SHIPPING & RETURNS', page: 'shipping' },
    { label: 'CART', page: 'cart' },
    { label: 'ACCOUNT', page: 'account' },
    { label: 'LOGIN / SIGN UP', page: 'auth' },
  ]

  return (
    <div className="website">
      <div className="announcement">
        COMPLIMENTARY SHIPPING ON YOUR FIRST ORDER
      </div>

      <header className="navbar">
        <div className="brand">
          <span className="brand-icon">E&O</span>
          <span>EMBER AND ORE</span>
        </div>

        <nav className={mobileMenuOpen ? 'mobile-nav open' : 'mobile-nav'}>
          {navLinks.map((link) => (
            <a
              key={link.page}
              href={`#${link.page}`}
              onClick={(e) => {
                e.preventDefault()
                navigateTo(link.page)
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-icons">
          <button
            type="button"
            onClick={() => {
              setShowSearch(!showSearch)
              setMobileMenuOpen(false)
            }}
            aria-label="Open search"
          >
            ⌕
          </button>

          <button
            type="button"
            onClick={() => navigateTo('wishlist')}
            aria-label="Open wishlist"
          >
            ♡ {wishlistItems.length > 0 && `(${wishlistItems.length})`}
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {showSearch && (
        <form
          className="global-search"
          onSubmit={(e) => {
            e.preventDefault()
            navigateTo('shop')
          }}
        >
          <input
            type="search"
            placeholder="Search jewellery..."
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
          />
          <button type="submit">SEARCH</button>
        </form>
      )}

      <main>
        <section className="hero">
          <div className="hero-content">
            <p>THE ART OF FINE JEWELLERY</p>
            <h1>
              Elegance That<br />
              <em>Lasts Forever.</em>
            </h1>
            <p>
              Discover timeless creations crafted
              to celebrate your individuality.
            </p>
            <a
              href="#shop"
              className="gold-button"
              onClick={(e) => {
                e.preventDefault()
                navigateTo('shop')
              }}
            >
              EXPLORE COLLECTION
            </a>
          </div>
        </section>

        <section className="collections" id="collections">
          <p className="eyebrow">CURATED FOR YOU</p>
          <h2>Discover Our Collections</h2>
          <div className="category-grid">
            {['NECKLACES', 'RINGS', 'EARRINGS', 'BRACELETS'].map((item) => (
              <div className="category" key={item}>
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="featured" id="shop">
          <p className="eyebrow">HANDPICKED FOR YOU</p>
          <h2>Featured Creations</h2>
          <div className="product-grid">
            {products.map((product) => {
              const isSaved = wishlistItems.some(
                (item) => item.name === product.name
              )

              return (
                <article className="product-card" key={product.name}>
                  <div className="product-placeholder">
                    <span>E&O</span>
                    <button
                      type="button"
                      className="product-wishlist"
                      onClick={() => toggleWishlist(product)}
                      aria-label="Toggle wishlist"
                    >
                      {isSaved ? '♥' : '♡'}
                    </button>
                  </div>
                  <p>{product.category}</p>
                  <h3>{product.name}</h3>
                  <strong>{product.price}</strong>
                  <button
                    className="add-to-bag"
                    onClick={() => addToCart(product)}
                  >
                    ADD TO BAG
                  </button>
                </article>
              )
            })}
          </div>
        </section>

        <section className="story" id="story">
          <p className="eyebrow">OUR PHILOSOPHY</p>
          <h2>
            Crafted With Meaning.<br />
            <em>Designed For Eternity.</em>
          </h2>
          <p>
            Ember and Ore celebrates the beauty of timeless
            design and meaningful elegance.
          </p>
        </section>

        <section className="newsletter">
          <p className="eyebrow">STAY CONNECTED</p>
          <h2>A Little Luxury In Your Inbox.</h2>
          <p>Discover new collections, stories and exclusive updates.</p>
          <form onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your email address" />
            <button type="submit">SUBSCRIBE</button>
          </form>
        </section>
      </main>

      <footer id="contact">
        <h2>EMBER AND ORE</h2>
        <p>TIMELESS ELEGANCE · FINE JEWELLERY</p>
        <p>Home | Shop | Collections | Our Story | Contact</p>

        <p>
          <a href="#faq" onClick={(e) => { e.preventDefault(); navigateTo('faq') }}>
            Frequently Asked Questions
          </a>
        </p>

        <p>
          <a href="#shipping" onClick={(e) => { e.preventDefault(); navigateTo('shipping') }}>
            Shipping & Returns
          </a>
        </p>

        <p>
          <a href="#privacy" onClick={(e) => { e.preventDefault(); navigateTo('privacy') }}>
            Privacy Policy
          </a>
        </p>

        <p>
          <a href="#terms" onClick={(e) => { e.preventDefault(); navigateTo('terms') }}>
            Terms & Conditions
          </a>
        </p>

        <p>© 2026 Ember and Ore. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
