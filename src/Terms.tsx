function Terms({ onBack }: { onBack: () => void }) {
  const sections = [
    { title: '1. Website Use', text: 'By accessing Ember and Ore, you agree to use the website lawfully and not to interfere with its operation, security or other customers’ use.' },
    { title: '2. Accounts', text: 'Some features require an account. You are responsible for providing accurate information and keeping access to your email address or phone number secure. Account verification is subject to the authentication services enabled on the website.' },
    { title: '3. Product Information & Availability', text: 'Product descriptions, images, prices and availability are presented for customer information and may be updated. Product images and descriptions should be reviewed before a commercial launch. An order is subject to confirmation by Ember and Ore.' },
    { title: '4. Orders & Payment', text: 'The current website build can record order details, but an online payment gateway has not yet been connected. Do not treat an order confirmation shown by this development build as confirmation that payment has been collected or that an order has been dispatched.' },
    { title: '5. Shipping, Returns & Refunds', text: 'Please refer to the Shipping & Returns page for the currently displayed draft process. Final delivery timelines, eligibility, charges, cancellation and refund terms must be confirmed by the business before accepting live orders.' },
    { title: '6. Acceptable Conduct', text: 'You must not misuse the website, attempt unauthorised access, submit false orders, upload harmful code or use the website in a way that violates applicable law.' },
    { title: '7. Intellectual Property', text: 'Website branding, original text, design elements and other content are owned by or used with permission by Ember and Ore, unless otherwise stated. You may not reproduce or commercially exploit them without permission.' },
    { title: '8. Website Availability', text: 'The website may be changed, interrupted or unavailable while features are being developed, maintained or tested. We do not guarantee uninterrupted access to this development build.' },
    { title: '9. Changes to These Terms', text: 'These terms may be revised when the website and its services change. The latest draft will be displayed on this page.' },
    { title: '10. Contact', text: 'For questions about these terms, please use the Contact page on Ember and Ore.' },
  ]
  return (
    <main className="shop-page">
      <section className="shop-heading">
        <button className="back-button" onClick={onBack}>← BACK TO HOME</button>
        <p className="eyebrow">EMBER AND ORE CUSTOMER CARE</p>
        <h1>Terms & Conditions</h1>
        <p>Terms for using the current Ember and Ore website.</p>
      </section>
      <section style={{ maxWidth: '900px', margin: '0 auto', padding: '20px 7% 80px' }}>
        <div style={{ background: '#f3eee5', border: '1px solid #d8c5a5', padding: '22px', marginBottom: '30px', color: '#514638', lineHeight: 1.8 }}>
          <strong>Development notice</strong>
          <p style={{ marginBottom: 0 }}>This is a preliminary website terms draft, not legal advice or a final consumer contract. Before accepting real orders, the business must confirm its legal name, address, contact details, governing law, payment, cancellation, delivery, warranty and refund terms with a qualified legal professional.</p>
        </div>
        {sections.map(section => (
          <article key={section.title} style={{ padding: '25px 0', borderBottom: '1px solid #dfd5c6' }}>
            <h2 style={{ color: '#8c6b3e', fontFamily: 'Georgia, serif', fontSize: '23px', marginBottom: '12px' }}>{section.title}</h2>
            <p style={{ color: '#62594e', lineHeight: 1.9, fontSize: '15px', margin: 0 }}>{section.text}</p>
          </article>
        ))}
        <div style={{ textAlign: 'center', marginTop: '35px' }}>
          <button className="add-to-bag" onClick={onBack} style={{ padding: '14px 28px' }}>BACK TO HOME</button>
        </div>
      </section>
    </main>
  )
}
export default Terms
