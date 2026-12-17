
function PrivacyPolicy({ onBack }: { onBack: () => void }) {
  const sections = [
    {
      title: '1. Information We Collect',
      text: 'Depending on the features you use, information may include your name, email address, phone number, delivery details and order information. Only information needed to operate the relevant website features should be collected.',
    },
    {
      title: '2. Account & Login Information',
      text: 'Customers can create an account and sign in using their email address and password. Account access is managed through Supabase Authentication.',
    },
    {
      title: '3. Orders & Shopping Information',
      text: 'Signed-in customers can access their order history and recently viewed products through their account. Order and account records are stored in the website database and are protected by user-specific access rules.',
    },
    {
      title: '4. Payment Information',
      text: 'Online payment processing has not yet been integrated into this website prototype. Do not enter or share card details, banking passwords, UPI PINs or other confidential payment credentials through the current demo.',
    },
    {
      title: '5. Cookies & Local Storage',
      text: 'The website may use browser storage for local shopping preferences and session-related functionality. Account order history and recently viewed records are stored in the database.',
    },
    {
      title: '6. How Information May Be Used',
      text: 'Information collected through future active services may be used to manage customer accounts, process orders, arrange delivery, respond to support requests and improve the shopping experience.',
    },
    {
      title: '7. Data Security',
      text: 'We intend to use appropriate technical and organisational safeguards when customer data services are enabled. No method of electronic storage or transmission can be guaranteed to be completely secure.',
    },
    {
      title: '8. Sharing of Information',
      text: 'If order fulfilment services are introduced, relevant information may need to be shared with service providers such as delivery or payment partners. We will update this policy to explain applicable sharing practices before those services are launched.',
    },
    {
      title: '9. Your Privacy Choices',
      text: 'You may clear the current prototype’s saved wishlist and order history through your browser storage settings. Once account and backend services are introduced, the process for accessing, correcting or requesting deletion of personal information will be explained here.',
    },
    {
      title: '10. Policy Updates',
      text: 'This policy may be updated when new website features and customer services are introduced. The latest version will be published on this page.',
    },
    {
      title: '11. Contact Us',
      text: 'For questions about this draft privacy policy, please use the Contact page on Ember and Ore.',
    },
  ]

  return (
    <main className="shop-page">
      <section className="shop-heading">
        <button className="back-button" onClick={onBack}>
          ← BACK TO HOME
        </button>

        <p className="eyebrow">EMBER AND ORE CUSTOMER CARE</p>
        <h1>Privacy Policy</h1>
        <p>Your privacy matters. Learn how information is handled on our website.</p>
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
          <strong>Important: Website prototype</strong>
          <p style={{ marginBottom: 0 }}>
            Ember and Ore is currently being developed. Login, backend
            customer accounts and online payment processing are not yet
            active. This page describes the current prototype and planned
            practices; it is not a final legal policy.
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

export default PrivacyPolicy
