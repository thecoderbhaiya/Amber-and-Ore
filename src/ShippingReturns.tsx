
function ShippingReturns({ onBack }: { onBack: () => void }) {
  const sections = [
    { title: '1. Shipping Information', text: 'Orders are processed after confirmation. Delivery availability and serviceability are checked for the address provided at checkout.' },
    { title: '2. Delivery Timeline', text: 'Delivery timelines depend on the destination, product availability and courier service. The estimated timeline will be shared after order confirmation.' },
    { title: '3. Shipping Charges', text: 'Any applicable shipping charges will be shown at checkout before the order is placed. Promotional free-shipping offers are subject to their stated conditions.' },
    { title: '4. 7-Day Return Window', text: 'Customers may request a return within 7 calendar days from the date the order is delivered. Return requests submitted after this period may not be accepted.' },
    { title: '5. Return Request & Inspection', text: 'To request a return, contact Ember and Ore through the Contact page and provide your order number and reason for return. Returned items must be sent back for inspection. Please wait for return instructions before shipping an item back.' },
    { title: '6. Refunds', text: 'Refunds for approved returns will be initiated after the returned item is received and inspected. The refund method and processing timeline will be confirmed by our support team.' },
    { title: '7. Damaged or Incorrect Products', text: 'If an item arrives damaged or incorrect, contact our support team as soon as possible with your order number and clear photographs of the item and packaging.' },
    { title: '8. Need Help?', text: 'For shipping, return or exchange questions, use the Contact page and keep your order details available.' },
  ]

  return (
    <main className="shop-page">
      <section className="shop-heading">
        <button className="back-button" onClick={onBack}>
          ← BACK TO HOME
        </button>

        <p className="eyebrow">EMBER AND ORE CUSTOMER CARE</p>
        <h1>Shipping & Returns</h1>
        <p>
          Everything you need to know about receiving and returning your
          jewellery.
        </p>
      </section>

      <section
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: '20px 7% 80px',
        }}
      >
        <div
          style={{
            background: '#f3eee5',
            border: '1px solid #d8c5a5',
            padding: '22px',
            marginBottom: '30px',
            color: '#514638',
            lineHeight: 1.8,
          }}
        >
          <strong>7-day return policy</strong>
          <p style={{ marginBottom: 0 }}>
            Return requests must be raised within 7 calendar days from delivery.
            Please contact our support team before sending any item back.
          </p>
        </div>

        {sections.map((section) => (
          <article
            key={section.title}
            style={{
              padding: '25px 0',
              borderBottom: '1px solid #dfd5c6',
            }}
          >
            <h2
              style={{
                color: '#8c6b3e',
                fontFamily: 'Georgia, serif',
                fontSize: '23px',
                marginBottom: '12px',
              }}
            >
              {section.title}
            </h2>

            <p
              style={{
                color: '#62594e',
                lineHeight: 1.9,
                fontSize: '15px',
                margin: 0,
              }}
            >
              {section.text}
            </p>
          </article>
        ))}

        <div style={{ textAlign: 'center', marginTop: '35px' }}>
          <button
            className="add-to-bag"
            onClick={onBack}
            style={{ padding: '14px 28px' }}
          >
            BACK TO HOME
          </button>
        </div>
      </section>
    </main>
  )
}

export default ShippingReturns
