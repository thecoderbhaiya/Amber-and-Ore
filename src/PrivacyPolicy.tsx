function PrivacyPolicy({ onBack }: { onBack: () => void }) {
  const sections = [
    { title: '1. Information We Collect', text: 'Depending on the features you use, we may collect your name, email address, phone number, delivery address, order details, newsletter subscription and basic website usage information.' },
    { title: '2. Accounts & Authentication', text: 'The website code supports account registration and sign-in using one-time verification codes sent by email or, when an SMS provider is configured, mobile number. Authentication is provided by Supabase. Email and mobile verification availability depends on the live provider configuration.' },
    { title: '3. Orders & Shopping Activity', text: 'When an authenticated customer places an order, the checkout code saves order and item details to the Supabase database. Account order history and recently viewed products are designed to be associated with the signed-in customer. Some shopping preferences, including the current cart and wishlist, are presently stored in the browser on that device.' },
    { title: '4. Payments', text: 'Online payment processing has not yet been integrated. Orders placed in the current build are not proof of successful payment. Do not enter card numbers, banking passwords, UPI PINs or other payment credentials into this website.' },
    { title: '5. Newsletter', text: 'If you subscribe, your email address is stored in the newsletter subscriber database so that updates may be sent when a mailing service is configured.' },
    { title: '6. How Information Is Used', text: 'Information may be used to create and secure accounts, manage shopping activity, record orders, arrange delivery, respond to customer support requests and improve website functionality.' },
    { title: '7. Storage & Service Providers', text: 'The project uses Supabase for authentication and database services. Browser local storage is used for selected shopping preferences. Email delivery, payment and fulfilment providers will be identified here when they are selected and enabled.' },
    { title: '8. Data Security', text: 'Database row-level security policies are configured to restrict account records to their owners. We continue to test the application and its access controls. No internet transmission or storage method can be guaranteed completely secure.' },
    { title: '9. Your Choices & Requests', text: 'You may contact Ember and Ore through the Contact page to request access, correction or deletion of personal information. Some locally stored cart or wishlist data can also be cleared through your browser settings.' },
    { title: '10. Policy Changes', text: 'This policy will be updated as new services are enabled. The version published on this page is the version intended to apply to the current website build.' },
    { title: '11. Contact', text: 'For privacy questions or requests, please use the Contact page on Ember and Ore.' },
  ]
  return (
    <main className="shop-page">
      <section className="shop-heading">
        <button className="back-button" onClick={onBack}>← BACK TO HOME</button>
        <p className="eyebrow">EMBER AND ORE CUSTOMER CARE</p>
        <h1>Privacy Policy</h1>
        <p>How information is handled on the current Ember and Ore website.</p>
      </section>
      <section style={{ maxWidth: '900px', margin: '0 auto', padding: '20px 7% 80px' }}>
        <div style={{ background: '#f3eee5', border: '1px solid #d8c5a5', padding: '22px', marginBottom: '30px', color: '#514638', lineHeight: 1.8 }}>
          <strong>Development notice</strong>
          <p style={{ marginBottom: 0 }}>This is a working policy draft for the current website build, not legal advice. Before public commercial launch, confirm the business identity, contact details, retention periods, applicable law and all active service providers with a qualified legal professional.</p>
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
export default PrivacyPolicy
