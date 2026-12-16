
function ShippingReturns({ onBack }: { onBack: () => void }) {
  const sections = [
    {
      title: '1. Shipping Information',
      text: 'Ember and Ore aims to deliver your jewellery safely and securely. Orders will be processed after successful order confirmation. Shipping availability and serviceability will be confirmed during checkout.',
    },
    {
      title: '2. Delivery Timeline',
      text: 'Delivery timelines may vary depending on your location, product availability and courier service. The estimated delivery timeline will be communicated once our shipping operations are finalized.',
    },
    {
      title: '3. Shipping Charges',
      text: 'Applicable shipping charges, if any, will be displayed during checkout before an order is confirmed. Any promotional free-shipping offers will be subject to their stated conditions.',
    },
    {
      title: '4. Returns & Exchanges',
      text: 'Our return and exchange eligibility rules, including the allowed return period and product conditions, are currently being finalized. Please contact our support team before sending any product back.',
    },
    {
      title: '5. Refund Process',
      text: 'Eligible refunds will be processed after the returned product has been received and inspected. Refund methods and processing timelines will be communicated once the final refund policy is established.',
    },
    {
      title: '6. Damaged or Incorrect Products',
      text: 'If your order arrives damaged or contains an incorrect item, please contact our support team with your order details and clear photographs of the product and packaging. We will review the issue and guide you through the next steps.',
    },
    {
      title: '7. Need Help?',
      text: 'For shipping, return or exchange-related questions, please reach out through our Contact page. Keep your order details available so our team can assist you.',
    },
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
          <strong>Policy information</strong>
          <p style={{ marginBottom: 0 }}>
            This page currently contains draft policy information. Final
            shipping charges, delivery timelines, return eligibility and
            refund conditions will be published before the store officially
            accepts customer orders.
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
