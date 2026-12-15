
type CartItem = {
  name: string
  price: string
  category: string
  quantity: number
}

function Cart({
  onBack,
  items,
  onRemove,
  onUpdateQuantity,
  onCheckout,
}: {
  onBack: () => void
  items: CartItem[]
  onRemove: (index: number) => void
  onUpdateQuantity: (index: number, change: number) => void
  onCheckout: () => void
}) {
  const totalPrice = items.reduce((total, item) => {
    const price = Number(item.price.replace(/[^\d.]/g, ''))
    return total + price * item.quantity
  }, 0)

  return (
    <div className="cart-page">
      <button className="back-button" onClick={onBack}>
        ← BACK TO HOME
      </button>

      <div className="cart-content">
        <p className="cart-label">YOUR SELECTION</p>
        <h1>Shopping Bag</h1>

        {items.length === 0 ? (
          <p className="empty-cart">
            Your shopping bag is currently empty.
          </p>
        ) : (
          items.map((item, index) => (
            <div className="cart-item" key={index}>
              <h3>{item.name}</h3>
              <p>{item.category}</p>
              <strong>{item.price}</strong>

              <div className="quantity-control">
                <button onClick={() => onUpdateQuantity(index, -1)}>
                  −
                </button>

                <span>{item.quantity}</span>

                <button onClick={() => onUpdateQuantity(index, 1)}>
                  +
                </button>
              </div>

              <button onClick={() => onRemove(index)}>
                REMOVE
              </button>
            </div>
          ))
        )}

        {items.length > 0 && (
          <>
            <div className="cart-total">
              <h2>Total Amount</h2>
              <strong>₹{totalPrice.toLocaleString('en-IN')}</strong>
            </div>

            <button
              className="checkout-button"
              onClick={onCheckout}
            >
              PROCEED TO CHECKOUT
            </button>
          </>
        )}

        <button className="continue-shopping" onClick={onBack}>
          CONTINUE SHOPPING
        </button>
      </div>
    </div>
  )
}

export default Cart
