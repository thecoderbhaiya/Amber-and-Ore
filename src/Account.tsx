import { useEffect, useState } from 'react'
import { supabase } from './supabase'

export type OrderRecord = {
  orderId: string
  name: string
  phone: string
  address: string
  city: string
  pincode: string
  totalPrice: number
  date: string
  items: { name: string; category: string; price: string; quantity: number }[]
}
type ViewedProduct = { product_name: string; category: string; price: number; viewed_at: string }

function Account({ onBack, orders, recentlyViewed, userEmail, userId, userName, onSignOut }: {
  onBack: () => void
  orders: OrderRecord[]
  recentlyViewed: ViewedProduct[]
  userEmail: string
  userId: string
  userName: string
  onSignOut: () => void
}) {
  const [avatarUrl, setAvatarUrl] = useState('')
  const [displayName, setDisplayName] = useState(userName)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => { setDisplayName(userName) }, [userName])
  useEffect(() => {
    if (!userId) return
    let active = true
    supabase.from('profiles').select('full_name, avatar_url').eq('id', userId).maybeSingle()
      .then(({ data, error }) => {
        if (!active || error || !data) return
        setDisplayName(data.full_name ?? userName)
        setAvatarUrl(data.avatar_url ?? '')
      })
    return () => { active = false }
  }, [userId, userName])

  const handleAvatarUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file || !userId) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setNotice('Please choose a JPG, PNG or WEBP image.'); return
    }
    if (file.size > 5 * 1024 * 1024) {
      setNotice('Image size must be 5 MB or less.'); return
    }
    setUploading(true); setNotice('')
    try {
      const extension = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg'
      const path = userId + '/avatar-' + Date.now() + '.' + extension
      const { error: uploadError } = await supabase.storage.from('customer-avatars')
        .upload(path, file, { upsert: true, contentType: file.type })
      if (uploadError) throw uploadError
      const { data } = supabase.storage.from('customer-avatars').getPublicUrl(path)
      const nextUrl = data.publicUrl
      const { error: profileError } = await supabase.from('profiles')
        .upsert({ id: userId, avatar_url: nextUrl }, { onConflict: 'id' })
      if (profileError) throw profileError
      setAvatarUrl(nextUrl); setNotice('Profile photo updated successfully.')
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Photo upload failed. Please try again.')
    } finally {
      setUploading(false); event.target.value = ''
    }
  }

  const saveProfileName = async () => {
    if (!displayName.trim()) { setNotice('Please enter your name.'); return }
    setSaving(true); setNotice('')
    const { error } = await supabase.from('profiles').upsert(
      { id: userId, full_name: displayName.trim() }, { onConflict: 'id' },
    )
    if (!error) {
      const { error: authError } = await supabase.auth.updateUser({ data: { full_name: displayName.trim() } })
      if (authError) console.error('Auth profile metadata sync failed:', authError.message)
    }
    setSaving(false)
    setNotice(error ? 'Profile details could not be saved.' : 'Profile settings saved.')
  }

  return (
    <div className="checkout-page account-page">
      <button className="back-button" onClick={onBack}>← BACK TO HOME</button>
      <div className="checkout-content account-content">
        <p className="checkout-label">EMBER AND ORE</p>
        <h1>My Account</h1>
        <section className="profile-card">
          <div className="profile-avatar">
            {avatarUrl ? <img src={avatarUrl} alt="Your profile" /> :
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5" /><path d="M4.8 20c.5-4 3.1-6 7.2-6s6.7 2 7.2 6" /></svg>}
          </div>
          <h2>{displayName || 'Welcome'}</h2>
          <p className="checkout-description">{userEmail || 'Your personal shopping space.'}</p>
          <label className="avatar-upload-button">
            {uploading ? 'UPLOADING PHOTO…' : avatarUrl ? 'CHANGE PROFILE PHOTO' : 'ADD PROFILE PHOTO'}
            <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleAvatarUpload} disabled={uploading} />
          </label>
          <p className="profile-hint">JPG, PNG or WEBP · Maximum 5 MB</p>
          {notice && <p className="profile-notice" role="status">{notice}</p>}
        </section>

        <section className="account-menu">
          <button type="button" className="account-menu-row" onClick={() => setSettingsOpen(!settingsOpen)}>
            <span><strong>Settings</strong><small>Personal details and profile preferences</small></span>
            <span>{settingsOpen ? '−' : '+'}</span>
          </button>
          {settingsOpen && <div className="account-settings-panel">
            <label htmlFor="account-display-name">YOUR NAME</label>
            <input id="account-display-name" value={displayName} onChange={event => setDisplayName(event.target.value)} maxLength={80} />
            <p className="settings-email">Login email / phone: {userEmail || 'Not available'}</p>
            <button type="button" className="gold-button settings-save-button" onClick={saveProfileName} disabled={saving}>
              {saving ? 'SAVING…' : 'SAVE SETTINGS'}
            </button>
          </div>}
          <div className="account-menu-row wallet-row" aria-disabled="true">
            <span><strong>My Wallet</strong><small>Wallet and rewards</small></span>
            <span className="coming-soon-label">COMING SOON</span>
          </div>
        </section>

        <div className="order-summary">
          <h2>MY ORDER HISTORY</h2>
          {orders.length === 0 ? <p className="checkout-description">You haven't placed any orders yet.</p> :
            orders.map(order => <div className="account-order" key={order.orderId}>
              <p>ORDER ID</p><strong>{order.orderId}</strong><p>ORDER DATE</p><strong>{order.date}</strong>
              <p>PRODUCTS</p>
              {order.items.map((item, index) => <p key={index}>{item.name} · Qty: {item.quantity}</p>)}
              <p>TOTAL AMOUNT</p><strong>₹{order.totalPrice.toLocaleString('en-IN')}</strong>
            </div>)}
        </div>
        <div className="order-summary">
          <h2>RECENTLY VIEWED</h2>
          {recentlyViewed.length === 0 ? <p className="checkout-description">Products you view while signed in will appear here.</p> :
            recentlyViewed.map(item => <div className="summary-item" key={item.product_name}>
              <div><h3>{item.product_name}</h3><p>{item.category}</p></div>
              <strong>₹{Number(item.price).toLocaleString('en-IN')}</strong>
            </div>)}
        </div>
        <button type="button" className="account-logout-button" onClick={onSignOut}>LOG OUT</button>
      </div>
    </div>
  )
}
export default Account
