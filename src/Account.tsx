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

function Account({
  onBack, orders, recentlyViewed, userEmail, onSignOut,
}: {
  onBack: () => void
  orders: OrderRecord[]
  recentlyViewed: ViewedProduct[]
  userEmail: string
  onSignOut: () => void
}) {
  return (
    <div className="checkout-page">
      <button className="back-button" onClick={onBack}>← BACK TO HOME</button>
      <div className="checkout-content">
        <p className="checkout-label">EMBER AND ORE</p>
        <h1>My Account</h1>
        <p className="checkout-description">{userEmail || 'Your personal shopping space.'}</p>
        <button className="back-button" onClick={onSignOut}>SIGN OUT</button>
        <div className="order-summary">
          <h2>MY ORDER HISTORY</h2>
          {orders.length === 0 ? <p className="checkout-description">You haven't placed any orders yet.</p> :
            orders.map(order => <div className="account-order" key={order.orderId}>
              <p>ORDER ID</p><strong>{order.orderId}</strong>
              <p>ORDER DATE</p><strong>{order.date}</strong>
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
      </div>
    </div>
  )
}
export default Account
