
export type OrderRecord = {
  orderId: string
  name: string
  phone: string
  address: string
  city: string
  pincode: string
  totalPrice: number
  date: string
  items: {
    name: string
    category: string
    price: string
    quantity: number
  }[]
}

function Account({
  onBack,
  orders,
}: {
  onBack: () => void
  orders: OrderRecord[]
}) {
  return (
    <div className="checkout-page">
      <button className="back-button" onClick={onBack}>
        ← BACK TO HOME
      </button>

      <div className="checkout-content">
        <p className="checkout-label">AMBER AND ORE</p>
        <h1>My Account</h1>
        <p className="checkout-description">
          Your personal shopping space.
        </p>

        <div className="order-summary">
          <h2>MY ORDER HISTORY</h2>

          {orders.length === 0 ? (
            <p className="checkout-description">
              You haven't placed any orders yet.
            </p>
          ) : (
            orders.map((order) => (
              <div className="account-order" key={order.orderId}>
                <p>ORDER ID</p>
                <strong>{order.orderId}</strong>

                <p>ORDER DATE</p>
                <strong>{order.date}</strong>

                <p>PRODUCTS</p>
                {order.items.map((item, index) => (
                  <p key={index}>
                    {item.name} · Qty: {item.quantity}
                  </p>
                ))}

                <p>TOTAL AMOUNT</p>
                <strong>
                  ₹{order.totalPrice.toLocaleString('en-IN')}
                </strong>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Account
