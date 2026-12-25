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
    <main className="cart-page">
      <button className="back-button" onClick={onBack} type="button">
        ← BACK TO HOME
      </button>

      <section className="cart-content" aria-labelledby="cart-title">
        <p className="cart-label">YOUR SELECTION</p>
        <h1 id="cart-title">Shopping Bag</h1>
        <p className="cart-count" aria-live="polite">
          {items.reduce((total, item) => total + item.quantity, 0)} items in your bag
        </p>

        {items.length === 0 ? (
          <div className="empty-cart-state">
            <p className="empty-cart">Your shopping bag is currently empty.</p>
            <button className="continue-shopping" onClick={onBack} type="button">
              EXPLORE THE COLLECTION
            </button>
          </div>
        ) : (
          <div className="cart-items-list">
            {items.map((item, index) => (
              <article className="cart-item" key={item.name}>
                <div className="cart-item-details">
                  <h2>{item.name}</h2>
                  <p>{item.category}</p>
                  <strong>{item.price}</strong>
                </div>

                <div className="cart-item-actions">
                  <div className="quantity-control" aria-label={`Quantity for ${item.name}`}>
                    <button type="button" onClick={() => onUpdateQuantity(index, -1)} aria-label={`Decrease ${item.name} quantity`}>−</button>
                    <span aria-live="polite">{item.quantity}</span>
                    <button type="button" onClick={() => onUpdateQuantity(index, 1)} aria-label={`Increase ${item.name} quantity`}>+</button>
                  </div>
                  <button className="cart-remove-button" type="button" onClick={() => onRemove(index)}>
                    REMOVE
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {items.length > 0 && (
          <>
            <div className="cart-total">
              <h2>Total Amount</h2>
              <strong>₹{totalPrice.toLocaleString('en-IN')}</strong>
            </div>
            <button className="checkout-button" onClick={onCheckout} type="button">
              PROCEED TO CHECKOUT
            </button>
          </>
        )}

        {items.length > 0 && (
          <button className="continue-shopping" onClick={onBack} type="button">
            CONTINUE SHOPPING
          </button>
        )}
      </section>
    </main>
  )
}

export default Cart
