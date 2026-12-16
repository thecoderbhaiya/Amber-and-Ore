
function TermsConditions({ onBack }: { onBack: () => void }) {
  return (
    <main className="policy-page">
      <div className="policy-container">
        <button onClick={onBack} type="button">
          ← Back to Home
        </button>

        <p className="policy-eyebrow">EMBER AND ORE</p>
        <h1>Terms & Conditions</h1>
        <p className="policy-updated">Last updated: December 2026</p>

        <p>
          Welcome to Ember and Ore. By accessing or using our website,
          you agree to the terms described below.
        </p>

        <section>
          <h2>1. About Our Website</h2>
          <p>
            Ember and Ore is a jewellery website currently being developed.
            Some features are for demonstration purposes.
          </p>
        </section>

        <section>
          <h2>2. Products and Descriptions</h2>
          <p>
            We aim to display accurate product information. Product details
            and prices may change without prior notice.
          </p>
        </section>

        <section>
          <h2>3. Orders and Payments</h2>
          <p>
            The current website is a prototype. Real order placement and
            payment services will be enabled after backend integration.
          </p>
        </section>

        <section>
          <h2>4. Pricing</h2>
          <p>
            Prices currently displayed may be sample prices. Final prices,
            taxes and charges will be confirmed before launch.
          </p>
        </section>

        <section>
          <h2>5. Shipping and Returns</h2>
          <p>
            Shipping, cancellation, return and refund arrangements will
            follow the final official policy published by Ember and Ore.
          </p>
        </section>

        <section>
          <h2>6. User Accounts</h2>
          <p>
            Account features may be under development. Users must provide
            accurate information when account services become active.
          </p>
        </section>

        <section>
          <h2>7. Intellectual Property</h2>
          <p>
            Website content, branding, design and materials belonging to
            Ember and Ore may not be copied or commercially used without
            permission.
          </p>
        </section>

        <section>
          <h2>8. Website Usage</h2>
          <p>
            Users must not misuse the website, attempt unauthorized access
            or use it for unlawful activities.
          </p>
        </section>

        <section>
          <h2>9. Changes to These Terms</h2>
          <p>
            We may update these terms as the website and its services develop.
            Updated terms will be published on this page.
          </p>
        </section>

        <section>
          <h2>10. Contact</h2>
          <p>
            For questions about these terms, please use the Contact page.
          </p>
        </section>

        <p className="policy-note">
          These are provisional terms for the development version.
          Final terms should be reviewed before accepting real customer orders.
        </p>
      </div>
    </main>
  )
}

export default TermsConditions
