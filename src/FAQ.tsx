
import { useState } from 'react'

const faqGroups = [
  {
    title: 'ORDERS & SHOPPING',
    questions: [
      {
        question: 'How can I place an order?',
        answer: 'Browse the shop, choose your favourite jewellery and add it to your bag. You can review your items in the Shopping Bag and continue to checkout. Online payment and live order fulfilment are not enabled yet.',
      },
      {
        question: 'Can I change or cancel my order?',
        answer: 'Please contact our customer support as soon as possible after placing your order. Changes depend on the order processing status.',
      },
      {
        question: 'How can I check my order history?',
        answer: 'Visit the Account section on our website to view your order history.',
      },
    ],
  },
  {
    title: 'PAYMENT INFORMATION',
    questions: [
      {
        question: 'Which payment methods are accepted?',
        answer: 'Online payment is not available yet. Payment options will be announced after the payment gateway is configured.',
      },
      {
        question: 'Is online payment secure?',
        answer: 'Online payment is not enabled yet. We will publish payment security details when the payment gateway is ready.',
      },
    ],
  },
  {
    title: 'SHIPPING & DELIVERY',
    questions: [
      {
        question: 'Do you offer shipping?',
        answer: 'Shipping and courier fulfilment are not active yet. Delivery availability and charges will be confirmed before live orders are accepted.',
      },
      {
        question: 'How long does delivery take?',
        answer: 'Delivery timelines are not available yet. They will be shared once shipping arrangements are active.',
      },
      {
        question: 'Can I track my order?',
        answer: 'Live shipment tracking is not available yet. Tracking details will be provided once courier integration is active.',
      },
    ],
  },
  {
    title: 'RETURNS & REFUNDS',
    questions: [
      {
        question: 'Can I return a product?',
        answer: 'Yes. Return requests must be raised within 7 calendar days of delivery. Please read the Shipping & Returns page and contact support before sending an item back.',
      },
      {
        question: 'How will I receive my refund?',
        answer: 'For an approved return, the item must first be received and inspected. Our support team will confirm the refund method and processing timeline.',
      },
    ],
  },
  {
    title: 'PRODUCTS & JEWELLERY CARE',
    questions: [
      {
        question: 'How should I care for my jewellery?',
        answer: 'Keep jewellery away from perfumes, chemicals and moisture. Store each piece separately in a clean, dry place.',
      },
      {
        question: 'Are product prices displayed in Indian Rupees?',
        answer: 'Yes, the current website displays product prices in Indian Rupees (₹).',
      },
    ],
  },
  {
    title: 'ACCOUNT & SUPPORT',
    questions: [
      {
        question: 'Do I need an account to shop?',
        answer: 'You can browse the shop and use a guest shopping bag without signing in. Sign in to access your account, profile settings, order history and saved wishlist across devices.',
      },
      {
        question: 'How can I contact Ember and Ore?',
        answer: 'Use the Contact page form to send us a message. Your message is submitted to our support database; email notifications are not configured yet.',
      },
    ],
  },
]

function FAQ({ onBack }: { onBack: () => void }) {
  const [openQuestion, setOpenQuestion] = useState<string | null>(null)

  return (
    <main className="shop-page">
      <section className="shop-heading">
        <button className="back-button" onClick={onBack}>
          ← BACK TO HOME
        </button>
        <p className="eyebrow">WE ARE HERE TO HELP</p>
        <h1>Frequently Asked Questions</h1>
        <p>Find answers to your questions about Ember and Ore.</p>
      </section>

      <section
        className="shop-products"
        style={{ maxWidth: '950px', margin: '0 auto' }}
      >
        {faqGroups.map((group) => (
          <div key={group.title} style={{ marginBottom: '35px' }}>
            <h2
              style={{
                fontSize: '15px',
                letterSpacing: '2px',
                color: '#94713e',
                marginBottom: '15px',
              }}
            >
              {group.title}
            </h2>

            {group.questions.map((item) => {
              const key = `${group.title}-${item.question}`
              const isOpen = openQuestion === key

              return (
                <div
                  key={key}
                  style={{
                    borderBottom: '1px solid #d8c9b2',
                    padding: '18px 0',
                  }}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenQuestion(isOpen ? null : key)
                    }
                    aria-expanded={isOpen}
                    style={{
                      width: '100%',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '15px',
                      background: 'none',
                      border: 'none',
                      textAlign: 'left',
                      cursor: 'pointer',
                      color: '#29231c',
                      fontSize: '16px',
                      fontWeight: 600,
                      padding: '5px 0',
                    }}
                  >
                    <span>{item.question}</span>
                    <span style={{ color: '#94713e', fontSize: '22px' }}>
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <p
                      style={{
                        color: '#6b6257',
                        lineHeight: 1.8,
                        fontSize: '14px',
                        marginTop: '14px',
                      }}
                    >
                      {item.answer}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        ))}
      </section>

      <section style={{ textAlign: 'center', padding: '40px 20px' }}>
        <p className="eyebrow">NEED MORE HELP?</p>
        <h2>We're Here For You.</h2>
        <p>Visit our Contact page for assistance.</p>
        <button className="add-to-bag" onClick={onBack}>
          BACK TO HOME
        </button>
      </section>
    </main>
  )
}

export default FAQ
