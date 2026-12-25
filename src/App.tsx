
import './App.css'
import { useEffect, useState } from 'react'
import Shop from './shop'
import Wishlist from './Wishlist'
import FAQ from './FAQ'
import ShippingReturns from './ShippingReturns'
import PrivacyPolicy from './PrivacyPolicy'
import Terms from './Terms'
import Collections from './Collections'
import OurStory from './Ourstory'
import Contact from './contact'
import Cart from './Cart'
import Checkout from './Checkout'
import Account, { type OrderRecord } from './Account'
import Auth, { type AuthDetails } from './Auth'
import { supabase } from './supabase'
import type { User } from '@supabase/supabase-js'

type Product = {
  name: string
  category: string
  price: string
}


type CartProduct = Product & {
  quantity: number
}

const routePages = new Set(['home', 'shop', 'wishlist', 'faq', 'shipping', 'privacy', 'terms', 'collections', 'story', 'contact', 'cart', 'checkout', 'account', 'auth'])

function pageFromPath(pathname: string) {
  const segment = pathname.replace(/^\/+|\/+$/g, '') || 'home'
  return routePages.has(segment) ? segment : 'home'
}

function App() {
  const [currentPage, setCurrentPage] = useState(() => pageFromPath(window.location.pathname))
  const [cartItems, setCartItems] = useState<CartProduct[]>(() => {
    try {
      const saved = localStorage.getItem('ember-and-ore-cart')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [products, setProducts] = useState<Product[]>([])
  const [showSearch, setShowSearch] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [globalSearch, setGlobalSearch] = useState('')
  const [shopCategory, setShopCategory] = useState('ALL')
  const [authUser, setAuthUser] = useState<User | null>(null)
  const [authInitialized, setAuthInitialized] = useState(false)
  const [recentlyViewed, setRecentlyViewed] = useState<{ product_name: string; category: string; price: number; viewed_at: string }[]>([])
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterMessage, setNewsletterMessage] = useState('')
  const [newsletterBusy, setNewsletterBusy] = useState(false)

  const navigateTo = (page: string, replace = false) => {
    const safePage = routePages.has(page) ? page : 'home'
    const nextPath = safePage === 'home' ? '/' : `/${safePage}`
    if (window.location.pathname !== nextPath) {
      if (replace) window.history.replaceState({ page: safePage }, '', nextPath)
      else window.history.pushState({ page: safePage }, '', nextPath)
    }
    setCurrentPage(safePage)
    setMobileMenuOpen(false)
  }

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(pageFromPath(window.location.pathname))
      setMobileMenuOpen(false)
      setShowSearch(false)
    }
    window.addEventListener('popstate', handlePopState)
    const initialPage = pageFromPath(window.location.pathname)
    if (initialPage !== window.location.pathname.replace(/^\/+|\/+$/g, '') && initialPage === 'home') {
      window.history.replaceState({ page: 'home' }, '', '/')
    }
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const handleNewsletterSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (newsletterBusy) return

    const email = newsletterEmail.trim().toLowerCase()
    if (!email) {
      setNewsletterMessage('Please enter your email address.')
      return
    }

    setNewsletterBusy(true)
    setNewsletterMessage('')

    try {
      const { error } = await supabase
        .from('newsletter_subscribers')
        .insert({ email })

      if (error) {
        if (error.code === '23505') {
          setNewsletterMessage('This email is already subscribed.')
        } else {
          console.error('Newsletter subscription failed:', error)
          setNewsletterMessage('We could not complete your subscription. Please try again.')
        }
        return
      }

      setNewsletterMessage('Thank you for subscribing!')
      setNewsletterEmail('')
    } catch (error) {
      console.error('Newsletter request failed:', error)
      setNewsletterMessage('A connection issue occurred. Please check your internet and try again.')
    } finally {
      setNewsletterBusy(false)
    }
  }

  const [wishlistItems, setWishlistItems] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('ember-and-ore-wishlist') || localStorage.getItem('amber-and-ore-wishlist')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const savedOrders = localStorage.getItem('ember-and-ore-orders') || localStorage.getItem('amber-and-ore-orders')
      return savedOrders ? JSON.parse(savedOrders) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    let active = true
    const loadFeaturedProducts = async () => {
      const { data, error } = await supabase
        .from('products')
        .select('name, price, categories(name)')
        .eq('is_active', true)
        .order('name', { ascending: true })

      if (!active) return
      if (error) {
        console.error('Featured products load failed:', error.message)
        setProducts([])
      } else {
        setProducts((data ?? []).map((row: any) => ({
          name: row.name,
          category: String(row.categories?.name ?? 'JEWELLERY').toUpperCase(),
          price: '₹' + Number(row.price).toLocaleString('en-IN'),
        })))
      }
    }
    void loadFeaturedProducts()
    return () => { active = false }
  }, [])

  useEffect(() => {
    let mounted = true
    supabase.auth.getSession().then(({ data }) => {
      if (mounted) {
        setAuthUser(data.session?.user ?? null)
        setAuthInitialized(true)
      }
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthUser(session?.user ?? null)
      setAuthInitialized(true)
    })
    return () => { mounted = false; listener.subscription.unsubscribe() }
  }, [])

  useEffect(() => {
    if (authInitialized && currentPage === 'account' && !authUser) {
      navigateTo('auth', true)
    }
  }, [authInitialized, authUser, currentPage])

  useEffect(() => {
    if (!authUser) { setRecentlyViewed([]); return }
    supabase.from('recently_viewed').select('product_name,category,price,viewed_at')
      .eq('user_id', authUser.id).order('viewed_at', { ascending: false }).limit(20)
      .then(({ data }) => setRecentlyViewed(data ?? []))
  }, [authUser])

  // Keep the signed-in customer's cart and wishlist in Supabase across devices.
  useEffect(() => {
    if (!authUser) return
    let active = true
    const loadSavedItems = async () => {
      const [cartResult, wishlistResult] = await Promise.all([
        supabase.from('cart_items').select('quantity, products(name, price, categories(name))').eq('user_id', authUser.id),
        supabase.from('wishlist_items').select('products(name, price, categories(name))').eq('user_id', authUser.id),
      ])
      if (!active) return
      if (cartResult.error) {
        console.error('Cart sync failed:', cartResult.error.message)
      } else if (cartResult.data?.length) {
        setCartItems(cartResult.data.flatMap((row: any) => {
          const product = row.products
          if (!product) return []
          return [{ name: product.name, category: product.categories?.name ?? 'JEWELLERY', price: '₹' + Number(product.price).toLocaleString('en-IN'), quantity: row.quantity }]
        }))
      } else if (cartItems.length) {
        // Preserve a guest cart and transfer it to the signed-in account.
        for (const item of cartItems) {
          const { data: product } = await supabase.from('products').select('id').eq('name', item.name).maybeSingle()
          if (product?.id) {
            const { error } = await supabase.from('cart_items').upsert({
              user_id: authUser.id, product_id: product.id, quantity: item.quantity,
            }, { onConflict: 'user_id,product_id' })
            if (error) console.error('Guest cart transfer failed:', error.message)
          }
        }
      } else {
        setCartItems([])
      }

      if (wishlistResult.error) {
        console.error('Wishlist sync failed:', wishlistResult.error.message)
      } else if (wishlistResult.data?.length) {
        setWishlistItems(wishlistResult.data.flatMap((row: any) => {
          const product = row.products
          if (!product) return []
          return [{ name: product.name, category: product.categories?.name?.toUpperCase() ?? 'JEWELLERY', price: '₹' + Number(product.price).toLocaleString('en-IN') }]
        }))
      } else if (wishlistItems.length) {
        // Preserve guest wishlist items and transfer them to the signed-in account.
        for (const item of wishlistItems) {
          const { data: product } = await supabase.from('products').select('id').eq('name', item.name).maybeSingle()
          if (product?.id) {
            const { error } = await supabase.from('wishlist_items').upsert({
              user_id: authUser.id, product_id: product.id,
            }, { onConflict: 'user_id,product_id' })
            if (error) console.error('Guest wishlist transfer failed:', error.message)
          }
        }
      } else {
        setWishlistItems([])
      }
    }
    void loadSavedItems()
    return () => { active = false }
  }, [authUser])

  useEffect(() => {
    if (!authUser) return
    const fullName = authUser.user_metadata?.full_name
    if (typeof fullName === 'string' && fullName.trim()) {
      supabase.from('profiles').upsert({
        id: authUser.id,
        full_name: fullName.trim(),
      }, { onConflict: 'id' }).then(({ error }) => {
        if (error) console.error('Profile sync failed:', error.message)
      })
    }
  }, [authUser])
  useEffect(() => {
    if (!authUser) { setOrders([]); return }
    supabase.from('orders')
      .select('order_number,total_amount,shipping_address,created_at,order_items(product_name,unit_price,quantity)')
      .eq('user_id', authUser.id).order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (error || !data) return
        setOrders(data.map((row: any) => ({
          orderId: row.order_number,
          name: row.shipping_address?.name ?? '',
          phone: row.shipping_address?.phone ?? '',
          address: row.shipping_address?.address ?? '',
          city: row.shipping_address?.city ?? '',
          pincode: row.shipping_address?.pincode ?? '',
          totalPrice: Number(row.total_amount),
          date: new Date(row.created_at).toLocaleDateString('en-IN'),
          items: (row.order_items ?? []).map((item: any) => ({
            name: item.product_name, category: 'JEWELLERY',
            price: '₹' + Number(item.unit_price).toLocaleString('en-IN'),
            quantity: item.quantity,
          })),
        })))
      })
  }, [authUser])

  const handleAuthSubmit = async (details: AuthDetails) => {
    if (details.action === 'signup') {
      const { data, error } = await supabase.auth.signUp({
        email: details.email,
        password: details.password,
        options: {
          data: { full_name: details.name },
          emailRedirectTo: window.location.origin + '/auth',
        },
      })
      if (error) throw error
      if (!data.session) {
        throw new Error('Account created, but email confirmation is still enabled in Supabase. Turn off Confirm email in Authentication → Providers → Email to enable password-only signup.')
      }
      if (data.user) {
        const { error: profileError } = await supabase.from('profiles').upsert({
          id: data.user.id, full_name: details.name,
        }, { onConflict: 'id' })
        if (profileError) throw profileError
      }
      navigateTo('account')
      return
    }
    if (details.action === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email: details.email, password: details.password })
      if (error) throw error
      navigateTo('account')
      return
    }
    if (details.action === 'forgot') {
      const { error } = await supabase.auth.resetPasswordForEmail(details.email, {
        redirectTo: window.location.origin + '/auth?reset-password=true',
      })
      if (error) throw error
      return
    }
    const { error } = await supabase.auth.updateUser({ password: details.password })
    if (error) throw error
  }

  const trackRecentlyViewed = async (product: Product) => {
    if (!authUser) return
    const price = Number(product.price.replace(/[^\d.]/g, ''))
    const { error } = await supabase.from('recently_viewed').upsert({
      user_id: authUser.id, product_name: product.name, category: product.category,
      price, viewed_at: new Date().toISOString(),
    }, { onConflict: 'user_id,product_name' })
    if (!error) {
      const { data } = await supabase.from('recently_viewed')
        .select('product_name,category,price,viewed_at').eq('user_id', authUser.id)
        .order('viewed_at', { ascending: false }).limit(20)
      setRecentlyViewed(data ?? [])
    }
  }

  useEffect(() => {
    localStorage.setItem('ember-and-ore-cart', JSON.stringify(cartItems))
  }, [cartItems])

  useEffect(() => {
    localStorage.setItem(
      'ember-and-ore-wishlist',
      JSON.stringify(wishlistItems)
    )
  }, [wishlistItems])

  useEffect(() => {
    localStorage.setItem('ember-and-ore-orders', JSON.stringify(orders))
  }, [orders])

  const findDatabaseProductId = async (productName: string) => {
    const { data, error } = await supabase.from('products').select('id').eq('name', productName).maybeSingle()
    if (error) throw error
    if (!data?.id) throw new Error('This product is not available in the database yet.')
    return data.id as string
  }

  const toggleWishlist = (product: Product) => {
    const alreadySaved = wishlistItems.some((item) => item.name === product.name)
    setWishlistItems((currentItems) => alreadySaved
      ? currentItems.filter((item) => item.name !== product.name)
      : [...currentItems, product])
    if (authUser) {
      void (async () => {
        try {
          const productId = await findDatabaseProductId(product.name)
          if (alreadySaved) {
            const { error } = await supabase.from('wishlist_items').delete().eq('user_id', authUser.id).eq('product_id', productId)
            if (error) throw error
          } else {
            const { error } = await supabase.from('wishlist_items').upsert({ user_id: authUser.id, product_id: productId }, { onConflict: 'user_id,product_id' })
            if (error) throw error
          }
        } catch (error) { console.error('Wishlist database sync failed:', error) }
      })()
    }
  }

  const addToCart = (product: Product) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.name === product.name)
      return existingItem
        ? currentItems.map((item) => item.name === product.name
          ? { ...item, quantity: item.quantity + 1 }
          : item)
        : [...currentItems, { ...product, quantity: 1 }]
    })

    if (authUser) {
      void (async () => {
        try {
          const productId = await findDatabaseProductId(product.name)
          const { error } = await supabase.rpc('add_item_to_cart', { p_product_id: productId })
          if (error) throw error
        } catch (error) {
          console.error('Cart database sync failed:', error)
        }
      })()
    }
  }

  const removeFromCart = (index: number) => {
    const item = cartItems[index]
    setCartItems((currentItems) => currentItems.filter((_, i) => i !== index))
    if (authUser && item) {
      void (async () => {
        try {
          const productId = await findDatabaseProductId(item.name)
          const { error } = await supabase.from('cart_items').delete().eq('user_id', authUser.id).eq('product_id', productId)
          if (error) throw error
        } catch (error) { console.error('Cart removal sync failed:', error) }
      })()
    }
  }

  const updateQuantity = (index: number, change: number) => {
    const item = cartItems[index]
    if (!item) return
    const nextQuantity = Math.max(1, item.quantity + change)
    setCartItems((currentItems) => currentItems.map((current, i) => i === index ? { ...current, quantity: nextQuantity } : current))
    if (authUser) {
      void (async () => {
        try {
          const productId = await findDatabaseProductId(item.name)
          const { error } = await supabase.from('cart_items').upsert({ user_id: authUser.id, product_id: productId, quantity: nextQuantity }, { onConflict: 'user_id,product_id' })
          if (error) throw error
        } catch (error) { console.error('Cart quantity sync failed:', error) }
      })()
    }
  }

  const saveOrder = (order: OrderRecord) => {
    setOrders((currentOrders) => [order, ...currentOrders])
    setCartItems([])
    if (authUser) {
      void supabase.from('cart_items').delete().eq('user_id', authUser.id)
        .then(({ error }) => {
          if (error) console.error('Cart cleanup after order failed:', error.message)
        })
    }
  }

  if (currentPage === 'auth') {
    return (
      <Auth
        onBack={() => navigateTo('home')}
        onAuthSubmit={handleAuthSubmit}
      />
    )
  }

  if (currentPage === 'shop') {
    return (
      <Shop
        onBack={() => navigateTo('home')}
        initialSearch={globalSearch}
        initialCategory={shopCategory}
        wishlistItems={wishlistItems}
        onToggleWishlist={toggleWishlist}
        onViewed={trackRecentlyViewed}
        onAddToCart={addToCart}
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

  if (currentPage === 'faq') {
    return <FAQ onBack={() => navigateTo('home')} />
  }

  if (currentPage === 'shipping') {
    return <ShippingReturns onBack={() => navigateTo('home')} />
  }

  if (currentPage === 'privacy') {
    return <PrivacyPolicy onBack={() => navigateTo('home')} />
  }

  if (currentPage === 'terms') {
    return <Terms onBack={() => navigateTo('home')} />
  }

  if (currentPage === 'collections') {
    return <Collections onBack={() => navigateTo('home')} onSelectCategory={(category) => { setShopCategory(category); setGlobalSearch(''); navigateTo('shop') }} />
  }

  if (currentPage === 'story') {
    return <OurStory onBack={() => navigateTo('home')} />
  }

  if (currentPage === 'contact') {
    return <Contact onBack={() => navigateTo('home')} />
  }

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
        userId={authUser?.id ?? null}
        onRequireAuth={() => navigateTo('auth')}
      />
    )
  }

  if (currentPage === 'account') {
    return (
      <Account
        onBack={() => navigateTo('home')}
        orders={orders}
        recentlyViewed={recentlyViewed}
        userEmail={authUser?.email ?? authUser?.phone ?? ''}
        userId={authUser?.id ?? ''}
        userName={String(authUser?.user_metadata?.full_name ?? '')}
        onSignOut={async () => { await supabase.auth.signOut(); navigateTo('home') }}
      />
    )
  }

  return (
    <div className="website">
      <div className="announcement">
        COMPLIMENTARY SHIPPING ON YOUR FIRST ORDER
      </div>

      <header className={`navbar${mobileMenuOpen ? ' mobile-menu-open' : ''}`}>
        <div className="brand">
          <span className="brand-icon">E&O</span>
          <span>EMBER AND ORE</span>
        </div>

        <nav id="primary-navigation" onClick={() => setMobileMenuOpen(false)}>
          <a href="#" onClick={() => navigateTo('home')}>
            HOME
          </a>

          <a
            href="#shop"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('shop')
            }}
          >
            SHOP
          </a>

          <a
            href="#collections"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('collections')
            }}
          >
            COLLECTIONS
          </a>

          <a
            href="#story"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('story')
            }}
          >
            OUR STORY
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('contact')
            }}
          >
            CONTACT
          </a>

          <a
            href="#faq"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('faq')
            }}
          >
            FAQ
          </a>

          <a
            href="#shipping"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('shipping')
            }}
          >
            SHIPPING & RETURNS
          </a>

          <a
            href="#cart"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('cart')
            }}
          >
            CART
          </a>

          <a
            href="#account"
            onClick={(e) => {
              e.preventDefault()
              navigateTo(authUser ? 'account' : 'auth')
            }}
          >
            ACCOUNT
          </a>

          <a
            href="#login"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('auth')
            }}
          >
            LOGIN / SIGN UP
          </a>
        </nav>

        <div className="nav-icons">
          <button
            type="button"
            className="profile-icon-button mobile-profile-toggle"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open account and navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="primary-navigation"
            title="Menu"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {mobileMenuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" />
              )}
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setShowSearch(!showSearch)}
            aria-label="Open search"
            style={{
              background: 'none',
              border: 'none',
              fontSize: '27px',
              cursor: 'pointer',
              color: '#94713e',
            }}
          >
            ⌕
          </button>

          <button
            type="button"
            onClick={() => navigateTo('wishlist')}
            aria-label="Open wishlist"
            style={{
              background: 'none',
              border: 'none',
              fontSize: '25px',
              cursor: 'pointer',
              color: '#94713e',
            }}
          >
            ♡ {wishlistItems.length > 0 && `(${wishlistItems.length})`}
          </button>

          <button
            type="button"
            onClick={() => navigateTo('cart')}
            aria-label={`Open shopping cart with ${cartItems.reduce((total, item) => total + item.quantity, 0)} items`}
            title="Shopping Bag"
            style={{
              position: 'relative',
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              color: '#94713e',
              padding: '4px 8px',
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: '24px', height: '24px', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, verticalAlign: 'middle' }}>
              <path d="M5 8h14l1 13H4L5 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            <span
              className="cart-header-badge"
              aria-live="polite"
              aria-atomic="true"
              style={{
                position: 'absolute',
                top: '-3px',
                right: '-2px',
                minWidth: '17px',
                height: '17px',
                padding: '0 4px',
                borderRadius: '999px',
                background: '#c5a46d',
                color: '#171511',
                fontSize: '11px',
                fontWeight: 700,
                lineHeight: '17px',
                textAlign: 'center',
                boxSizing: 'border-box',
              }}
            >
              {cartItems.reduce((total, item) => total + item.quantity, 0)}
            </span>
          </button>
          <button
            type="button"
            className="profile-icon-button desktop-profile-button"
            onClick={() => navigateTo(authUser ? 'account' : 'auth')}
            aria-label={authUser ? 'Open profile and account settings' : 'Login or create account'}
            title="My Account"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="8" r="3.5" />
              <path d="M4.8 20c.5-4 3.1-6 7.2-6s6.7 2 7.2 6" />
            </svg>
          </button>
        </div>
      </header>

      {showSearch && (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            navigateTo('shop')
            setShowSearch(false)
          }}
          style={{
            padding: '20px 7%',
            background: '#eee8de',
            display: 'flex',
            gap: '12px',
          }}
        >
          <input
            type="search"
            placeholder="Search jewellery..."
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            style={{
              flex: 1,
              minWidth: 0,
              padding: '15px',
              border: '1px solid #b49460',
              background: '#fff',
              fontSize: '15px',
            }}
          />

          <button
            type="submit"
            style={{
              padding: '0 25px',
              background: '#171511',
              color: '#c5a46d',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            SEARCH
          </button>
        </form>
      )}

      <main className="eo-home">
        <section className="eo-heritage-hero">
          <div className="eo-hero-copy">
            <p className="eyebrow">A LEGACY OF INDIAN CRAFT · EMBER & ORE</p>
            <span className="eo-hero-rule" aria-hidden="true">✦</span>
            <h1>Jewellery with<br /><em>a royal soul.</em></h1>
            <p>Discover timeless pieces inspired by heritage, shaped for the way you live today.</p>
            <div className="eo-hero-actions">
              <button className="eo-primary-cta" onClick={() => navigateTo('shop')}>EXPLORE THE COLLECTION <span>↗</span></button>
              <button className="eo-text-cta" onClick={() => navigateTo('story')}>OUR STORY <span>→</span></button>
            </div>
            <div className="eo-hero-note"><span>✧</span> TIMELESS DESIGN. MEANINGFUL DETAIL.</div>
          </div>
          <div className="eo-hero-art" role="img" aria-label="Royal jewellery presentation in a dark gold setting">
            <div className="eo-art-frame"><span className="eo-art-monogram">E&O</span><span className="eo-art-caption">THE HERITAGE EDITION</span></div>
          </div>
          <div className="eo-vertical-mark">EMBER & ORE · TIMELESS ALWAYS</div>
        </section>

        <section className="eo-trust-strip" aria-label="Shopping benefits">
          <div><span>✧</span><p><strong>CRAFTED WITH CARE</strong><small>Thoughtful details, lasting beauty</small></p></div>
          <div><span>◇</span><p><strong>COMPLIMENTARY SHIPPING</strong><small>On orders above ₹5,000</small></p></div>
          <div><span>♧</span><p><strong>SECURE CHECKOUT</strong><small>Shop with confidence</small></p></div>
          <div><span>↺</span><p><strong>EASY RETURNS</strong><small>Within 7 days</small></p></div>
        </section>

        <section className="eo-collection-editorial" id="collections">
          <div className="eo-section-heading">
            <p className="eyebrow">THE EMBER & ORE SELECTION</p>
            <h2>Find the piece that<br /><em>feels like you.</em></h2>
            <p>From everyday signatures to keepsakes for the extraordinary.</p>
          </div>
          <div className="eo-collection-grid">
            {[
              { name: 'Necklaces', tag: 'THE STATEMENT', art: 'necklace' },
              { name: 'Rings', tag: 'THE SIGNATURE', art: 'ring' },
              { name: 'Earrings', tag: 'THE FINISHING TOUCH', art: 'earring' },
              { name: 'Bracelets', tag: 'THE EVERYDAY HEIRLOOM', art: 'bracelet' },
            ].map((item, index) => (
              <button className={'eo-collection-tile eo-art-' + item.art} key={item.name} onClick={() => { setShopCategory(item.name.toUpperCase()); setGlobalSearch(''); navigateTo('shop') }}>
                <span className="eo-tile-number">0{index + 1}</span>
                <span className="eo-tile-info"><small>{item.tag}</small><strong>{item.name}</strong><em>DISCOVER <span>↗</span></em></span>
              </button>
            ))}
          </div>
        </section>

        <section className="eo-catalogue-section" id="shop">
          <div className="eo-catalogue-heading">
            <div><p className="eyebrow">CURATED FOR YOUR MOMENTS</p><h2>Pieces to <em>treasure.</em></h2></div>
            <button className="eo-outline-cta" onClick={() => navigateTo('shop')}>VIEW ALL JEWELLERY <span>↗</span></button>
          </div>
          {products.length > 0 ? (
            <div className="eo-product-grid">
              {products.slice(0, 4).map((product, index) => {
                const isSaved = wishlistItems.some((item) => item.name === product.name)
                return (
                  <article className="eo-product-card" key={product.name} onClick={() => trackRecentlyViewed(product)}>
                    <div className={'eo-product-art eo-product-art-' + (index % 4)}>
                      <span className="eo-product-edition">{index === 0 ? 'SIGNATURE' : index === 1 ? 'TIMELESS' : index === 2 ? 'CURATED' : 'EVERYDAY'}</span>
                      <button type="button" className="eo-wishlist-toggle" onClick={(event) => { event.stopPropagation(); toggleWishlist(product) }} aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}>{isSaved ? '♥' : '♡'}</button>
                      <span className="eo-product-monogram">E&O</span>
                    </div>
                    <div className="eo-product-meta"><small>{product.category}</small><h3>{product.name}</h3><strong>{product.price}</strong></div>
                    <button className="eo-add-button" onClick={() => addToCart(product)}>ADD TO BAG <span>＋</span></button>
                  </article>
                )
              })}
            </div>
          ) : <div className="eo-catalogue-empty">Our next collection is being curated. <button onClick={() => navigateTo('shop')}>Explore the shop →</button></div>}
        </section>

        <section className="eo-story-feature" id="story">
          <div className="eo-story-image"><span>THE ART OF<br />BEING TIMELESS</span></div>
          <div className="eo-story-copy">
            <p className="eyebrow">MORE THAN AN ORNAMENT</p>
            <h2>Every piece holds<br /><em>a little legacy.</em></h2>
            <p>At Ember & Ore, we believe jewellery is more than an accessory. It is a marker of moments, a reflection of identity, and a keepsake to carry forward.</p>
            <button className="eo-outline-cta" onClick={() => navigateTo('story')}>DISCOVER OUR STORY <span>↗</span></button>
            <div className="eo-story-signoff">EMBER & ORE <span>— TIMELESS, ALWAYS.</span></div>
          </div>
        </section>

        <section className="eo-values-row">
          <div><strong>01</strong><h3>HERITAGE</h3><p>Inspired by enduring artistry.</p></div>
          <div><strong>02</strong><h3>CRAFT</h3><p>Details worth looking closer at.</p></div>
          <div><strong>03</strong><h3>MEANING</h3><p>Made for moments that stay.</p></div>
        </section>

        <section className="newsletter eo-newsletter">
          <p className="eyebrow">A NOTE FROM EMBER & ORE</p>
          <h2>Stay close to <em>beautiful things.</em></h2>
          <p>Be the first to discover new collections, stories and exclusive updates.</p>
          <form onSubmit={handleNewsletterSubmit}>
            <input type="email" placeholder="Your email address" aria-label="Email address for newsletter" autoComplete="email" maxLength={254} value={newsletterEmail} onChange={(event) => { setNewsletterEmail(event.target.value); if (newsletterMessage) setNewsletterMessage('') }} required />
            <button type="submit" disabled={newsletterBusy}>{newsletterBusy ? 'PLEASE WAIT…' : 'JOIN THE LIST ↗'}</button>
          </form>
          {newsletterMessage && <p role="status" aria-live="polite">{newsletterMessage}</p>}
        </section>
      </main>

      <footer id="contact">
        <h2>EMBER AND ORE</h2>
        <p>TIMELESS ELEGANCE · FINE JEWELLERY</p>
        <p>Home | Shop | Collections | Our Story | Contact</p>

        <p>
          <a
            href="#faq"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('faq')
            }}
          >
            Frequently Asked Questions
          </a>
        </p>

        <p>
          <a
            href="#shipping"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('shipping')
            }}
          >
            Shipping & Returns
          </a>
        </p>

        <p>
          <a
            href="#privacy"
            onClick={(e) => {
              e.preventDefault()
              navigateTo('privacy')
            }}
          >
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
