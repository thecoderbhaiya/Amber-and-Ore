import { useState, type FormEvent } from 'react'
import { supabase } from './supabase'

function Contact({ onBack }: { onBack: () => void }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)
  const [messageSent, setMessageSent] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (sending) return

    const cleanName = name.trim()
    const cleanEmail = email.trim().toLowerCase()
    const cleanMessage = message.trim()

    if (cleanName.length < 2 || cleanMessage.length < 10) {
      setErrorMessage('Please enter your name and a message of at least 10 characters.')
      return
    }

    setSending(true)
    setErrorMessage('')
    setMessageSent(false)

    try {
      const { error } = await supabase.from('contact_messages').insert({
        name: cleanName,
        email: cleanEmail,
        message: cleanMessage,
      })

      if (error) throw error

      setMessageSent(true)
      setName('')
      setEmail('')
      setMessage('')
    } catch (error) {
      console.error('Contact form submission failed:', error)
      setErrorMessage('Your message could not be sent right now. Please try again in a moment.')
    } finally {
      setSending(false)
    }
  }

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

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            aria-label="Your Name"
            autoComplete="name"
            minLength={2}
            maxLength={100}
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            aria-label="Your Email"
            autoComplete="email"
            maxLength={254}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <textarea
            placeholder="Your Message"
            aria-label="Your Message"
            rows={5}
            minLength={10}
            maxLength={5000}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            required
          />

          <button type="submit" disabled={sending}>
            {sending ? 'SENDING…' : 'SEND MESSAGE'}
          </button>
        </form>

        {messageSent && (
          <p className="success-message" role="status">
            Thank you! Your message has been sent successfully. Our team will get back to you.
          </p>
        )}

        {errorMessage && (
          <p className="error-message" role="alert">
            {errorMessage}
          </p>
        )}
      </div>
    </div>
  )
}

export default Contact
