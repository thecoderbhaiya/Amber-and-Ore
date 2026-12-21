import { useState } from 'react'

export type AuthDetails = {
  name: string
  email: string
  phone: string
  otp: string
  method: 'email' | 'phone'
  action: 'send' | 'verify'
  mode: 'login' | 'signup'
}

function Auth({
  onBack,
  onAuthSubmit,
}: {
  onBack: () => void
  onAuthSubmit: (details: AuthDetails) => Promise<void>
}) {
  const [mode, setMode] = useState<'login' | 'signup'>('signup')
  const [method, setMethod] = useState<'email' | 'phone'>('email')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')

  const normalizedPhone = phone.replace(/[\s()-]/g, '')
  const phoneInvalid = method === 'phone' && phone.length > 0 && !/^\+[1-9]\d{7,14}$/.test(normalizedPhone)
  const otpInvalid = otpSent && otp.length > 0 && !/^\d{6}$/.test(otp)

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setBusy(true)
    setMessage('')
    try {
      if (method === 'phone' && !/^\+[1-9]\d{7,14}$/.test(normalizedPhone)) {
        throw new Error('Enter a valid mobile number with country code, such as +919876543210.')
      }
      await onAuthSubmit({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: normalizedPhone,
        otp: otp.trim(),
        method,
        action: otpSent ? 'verify' : 'send',
        mode,
      })
      if (!otpSent) {
        setOtpSent(true)
        setMessage(method === 'email'
          ? 'If email OTP is enabled, a 6-digit code will arrive in your inbox. Check Spam too.'
          : 'OTP request submitted. Enter the SMS code when it arrives.')
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not complete authentication. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  const changeMode = (next: 'login' | 'signup') => {
    setMode(next)
    setOtpSent(false)
    setOtp('')
    setMessage('')
  }

  const changeMethod = (next: 'email' | 'phone') => {
    setMethod(next)
    setOtpSent(false)
    setOtp('')
    setMessage('')
  }

  return (
    <main className="auth-page">
      <button className="back-button" onClick={onBack} type="button">
        <span aria-hidden="true">← </span>BACK TO HOME
      </button>
      <section className="auth-card" aria-labelledby="auth-heading">
        <div className="auth-brand" aria-label="Ember and Ore">E&amp;O</div>
        <p className="checkout-label">EMBER AND ORE</p>
        <h1 id="auth-heading">{mode === 'signup' ? 'Create Your Account' : 'Welcome Back'}</h1>
        <p className="auth-description" id="auth-intro">
          {mode === 'signup'
            ? 'Create your account with Gmail or mobile number.'
            : 'Sign in securely with Gmail or mobile number.'}
        </p>

        <div className="auth-tabs" role="group" aria-label="Account action">
          <button
            className={mode === 'login' ? 'active' : ''}
            onClick={() => changeMode('login')}
            type="button"
            aria-pressed={mode === 'login'}
          >
            LOGIN
          </button>
          <button
            className={mode === 'signup' ? 'active' : ''}
            onClick={() => changeMode('signup')}
            type="button"
            aria-pressed={mode === 'signup'}
          >
            CREATE ACCOUNT
          </button>
        </div>

        <p className="auth-method-label" id="auth-method-label">
          {mode === 'signup' ? 'CHOOSE HOW TO CREATE YOUR ACCOUNT' : 'CHOOSE HOW TO SIGN IN'}
        </p>
        <div className="auth-tabs auth-method-tabs" role="group" aria-labelledby="auth-method-label">
          <button
            className={method === 'email' ? 'active' : ''}
            onClick={() => changeMethod('email')}
            type="button"
            aria-pressed={method === 'email'}
          >
            <span aria-hidden="true">✉ </span>CONTINUE WITH GMAIL
          </button>
          <button
            className={method === 'phone' ? 'active' : ''}
            onClick={() => changeMethod('phone')}
            type="button"
            aria-pressed={method === 'phone'}
          >
            <span aria-hidden="true">▯ </span>CONTINUE WITH MOBILE
          </button>
        </div>

        <form
          className="auth-form"
          id="auth-form"
          onSubmit={submit}
          aria-labelledby="auth-heading"
          aria-describedby="auth-intro"
        >
          {mode === 'signup' && (
            <div className="auth-field">
              <label htmlFor="auth-full-name">FULL NAME</label>
              <input
                id="auth-full-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                value={name}
                onChange={event => setName(event.target.value)}
                required
                disabled={otpSent}
              />
            </div>
          )}

          {method === 'email' ? (
            <div className="auth-field">
              <label htmlFor="auth-email">GMAIL / EMAIL ADDRESS</label>
              <input
                id="auth-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your Gmail address"
                value={email}
                onChange={event => setEmail(event.target.value)}
                required
                disabled={otpSent}
              />
            </div>
          ) : (
            <div className="auth-field">
              <label htmlFor="auth-mobile">MOBILE NUMBER</label>
              <input
                id="auth-mobile"
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="+91 9876543210"
                value={phone}
                onChange={event => setPhone(event.target.value)}
                required
                disabled={otpSent}
                aria-invalid={phoneInvalid}
                aria-describedby="auth-mobile-help"
              />
              <p className="auth-description" id="auth-mobile-help">
                Include your country code, for example +91 for India. SMS delivery must be enabled.
              </p>
            </div>
          )}

          {otpSent && (
            <div className="auth-field">
              <label htmlFor="auth-otp">6-DIGIT VERIFICATION CODE</label>
              <input
                id="auth-otp"
                name="otp"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={event => setOtp(event.target.value.replace(/\D/g, '').slice(0, 6))}
                minLength={6}
                maxLength={6}
                pattern="[0-9]{6}"
                required
                aria-invalid={otpInvalid}
                aria-describedby="auth-otp-help"
              />
              <p className="auth-description" id="auth-otp-help">
                Enter the 6-digit verification code sent to your {method === 'email' ? 'email address' : 'mobile number'}.
              </p>
            </div>
          )}

          <p className="auth-description" role="status" aria-live="polite" aria-atomic="true">
            {message}
          </p>

          <button className="auth-submit" type="submit" disabled={busy}>
            {busy
              ? 'PLEASE WAIT…'
              : otpSent
                ? 'VERIFY & CREATE ACCOUNT'
                : mode === 'signup'
                  ? 'CREATE ACCOUNT & SEND CODE'
                  : 'SEND LOGIN CODE'}
          </button>
          {otpSent && (
            <button
              className="auth-submit"
              type="button"
              onClick={() => {
                setOtpSent(false)
                setOtp('')
                setMessage('')
              }}
            >
              CHANGE {method === 'email' ? 'EMAIL' : 'NUMBER'}
            </button>
          )}
        </form>

        <p className="auth-switch">
          {mode === 'signup' ? 'Already have an account?' : "Don't have an account?"}
          {' '}
          <button
            type="button"
            onClick={() => changeMode(mode === 'signup' ? 'login' : 'signup')}
          >
            {mode === 'signup' ? 'LOGIN' : 'SIGN UP'}
          </button>
        </p>
        <p className="auth-footer">TIMELESS ELEGANCE · FINE JEWELLERY</p>
      </section>
    </main>
  )
}

export default Auth
