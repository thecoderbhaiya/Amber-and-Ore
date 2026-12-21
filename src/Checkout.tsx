
import { useState } from 'react'
import type { OrderRecord } from './Account'
import { supabase } from './supabase'

type CheckoutItem = {
  name: string
  price: string
  category: string
  quantity: number
}

function Checkout({
  onBack,
  items,
  onOrderPlaced,
  userId,
  onRequireAuth,
}: {
  onBack: () => void
  items: CheckoutItem[]
  onOrderPlaced: (order: OrderRecord) => void
  userId: string | null
  onRequireAuth: () => void
}) {
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderId, setOrderId] = useState('')
  const [saving, setSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [pincode, setPincode] = useState('')

  const totalPrice = items.reduce((total, item) => {
    const price = Number(item.price.replace(/[^\d.]/g, ''))
    return total + price * item.quantity
  }, 0)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (items.length === 0) {
      setErrorMessage('Your shopping bag is empty. Add a product before checkout.')
      return
    }
    if (!userId) { window.alert('Please sign in before placing an order.'); onRequireAuth(); return }
    setSaving(true)
    setErrorMessage('')

    const newOrderId = 'AO' + Date.now().toString().slice(-8)

    const newOrder: OrderRecord = {
      orderId: newOrderId,
      name,
      phone,
      address,
      city,
      pincode,
      totalPrice,
      date: new Date().toLocaleDateString('en-IN'),
      items: items.map((item) => ({ ...item })),
    }

    try {
      const { data: savedOrder, error: orderError } = await supabase.rpc('place_customer_order', {
        p_order_number: newOrderId,
        p_shipping_address: { name, phone, address, city, pincode },
        p_items: items.map(item => ({ name: item.name, quantity: item.quantity })),
      }).single()
      if (orderError) throw orderError
      if (!savedOrder) throw new Error('The order could not be confirmed. Please try again.')
      onOrderPlaced(newOrder)
      setOrderId(newOrderId)
      setOrderPlaced(true)
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Could not save your order. Please try again.')
    } finally { setSaving(false) }
  }

  return (
    <div className="checkout-page">
      <button className="back-button" onClick={onBack}>
        ← BACK TO CART
      </button>

      <div className="checkout-content">
        <p className="checkout-label">EMBER AND ORE</p>

        {orderPlaced ? (
          <div className="order-success">
            <p className="checkout-label">ORDER CONFIRMATION</p>
            <h2>Thank You, {name}!</h2>
            <p>Your order details have been submitted successfully.</p>

            <div className="confirmation-details">
              <p>ORDER ID</p>
              <strong>{orderId}</strong>

              <p>CUSTOMER NAME</p>
              <strong>{name}</strong>

              <p>MOBILE NUMBER</p>
              <strong>{phone}</strong>

              <p>DELIVERY ADDRESS</p>
              <strong>{address}, {city} - {pincode}</strong>

              <p>ORDER TOTAL</p>
              <strong>₹{totalPrice.toLocaleString('en-IN')}</strong>
            </div>

            <p className="confirmation-note">
              Payment processing will be connected later.
            </p>

            <button onClick={onBack}>BACK TO CART</button>
          </div>
        ) : (
          <>
            <h1>Secure Checkout</h1>
            <p className="checkout-description">
              Please enter your delivery details.
            </p>

            <div className="order-summary">
              <h2>ORDER SUMMARY</h2>

              {items.map((item, index) => {
                const price = Number(item.price.replace(/[^\d.]/g, ''))

                return (
                  <div className="summary-item" key={index}>
                    <div>
                      <h3>{item.name}</h3>
                      <p>{item.category} · Qty: {item.quantity}</p>
                    </div>

                    <strong>
                      ₹{(price * item.quantity).toLocaleString('en-IN')}
                    </strong>
                  </div>
                )
              })}

              <div className="summary-total">
                <span>Total Amount</span>
                <strong>₹{totalPrice.toLocaleString('en-IN')}</strong>
              </div>
            </div>

            <form className="checkout-form" onSubmit={handleSubmit}>\n              {errorMessage && <p role="alert">{errorMessage}</p>}
              <label>FULL NAME</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <label>MOBILE NUMBER</label>
              <input
                type="tel"
                placeholder="Enter your mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                pattern="[0-9]{10}"
                title="Enter a 10 digit mobile number"
                required
              />

              <label>DELIVERY ADDRESS</label>
              <textarea
                placeholder="House number, street and area"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />

              <label>CITY</label>
              <input
                type="text"
                placeholder="Enter your city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
              />

              <label>PINCODE</label>
              <input
                type="text"
                placeholder="6 digit pincode"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                pattern="[0-9]{6}"
                title="Enter a 6 digit pincode"
                required
              />

              <button type="submit" disabled={saving || items.length === 0}>{saving ? "SAVING ORDER…" : "PLACE ORDER"}</button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

export default Checkout
