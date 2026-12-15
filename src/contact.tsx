
import { useState } from 'react'

function Contact({ onBack }: { onBack: () => void }) {
  const [messageSent, setMessageSent] = useState(false)

  return (
    <div className="contact-page">
      <button className="back-button" onClick={onBack}>
        ← BACK TO HOME
      </button>

      <div className="contact-content">
        <p className="contact-label">
          WE WOULD LOVE TO HEAR FROM YOU
        </p>

        <h1>Get In Touch</h1>

        <p>
          Have a question or need assistance?
          We are here to help you.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            setMessageSent(true)
            alert('Message button clicked!')
          }}
        >
          <input type="text" placeholder="Your Name" required />

          <input type="email" placeholder="Your Email" required />

          <textarea
            placeholder="Your Message"
            rows={5}
            required
          />

          <button type="submit">
            SEND MESSAGE
          </button>
        </form>

        {messageSent && (
          <p className="success-message">
            Thank you! Your message has been received.
          </p>
        )}
      </div>
    </div>
  )
}

export default Contact
