
import { useState } from 'react'

const faqGroups = [
  {
    title: 'ORDERS & SHOPPING',
    questions: [
      {
        question: 'How can I place an order?',
        answer: 'Browse our collections, choose your favourite jewellery and add it to your bag. Proceed to checkout to place your order.',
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
        answer: 'Available payment methods will be displayed at checkout once payment integration is enabled.',
      },
      {
        question: 'Is online payment secure?',
        answer: 'We intend to use a secure payment gateway for online transactions. Payment integration will be completed before accepting live orders.',
      },
    ],
  },
  {
    title: 'SHIPPING & DELIVERY',
    questions: [
      {
        question: 'Do you offer shipping?',
        answer: 'Our website is being prepared to offer shipping services. Available delivery locations and charges will be confirmed before checkout.',
      },
      {
        question: 'How long does delivery take?',
        answer: 'Estimated delivery timelines will be displayed once our shipping service is configured.',
      },
      {
        question: 'Can I track my order?',
        answer: 'Order tracking functionality will be introduced as part of our order and shipping integration.',
      },
    ],
  },
  {
    title: 'RETURNS & REFUNDS',
    questions: [
      {
        question: 'Can I return a product?',
        answer: 'Please refer to our Shipping & Returns page for the applicable return conditions once the policy is finalized.',
      },
      {
        question: 'How will I receive my refund?',
        answer: 'Refund methods and timelines will be confirmed in our final refund policy.',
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
        answer: 'You can explore the website without an account. Account features are being prepared for customers.',
      },
      {
        question: 'How can I contact Ember and Ore?',
        answer: 'Visit the Contact page on our website for customer support information.',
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
