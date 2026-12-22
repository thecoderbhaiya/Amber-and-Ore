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

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setBusy(true)
    setMessage('')
    try {
      if (otpSent && !/^\d{6}$/.test(otp.trim())) {
        throw new Error('Enter the 6-digit verification code.');
      }
      const normalizedPhone = phone.replace(/[\s()-]/g, '')
      if (method === 'phone' && ! /^\+[1-9]\d{7,14}$/.test(normalizedPhone)) {
        throw new Error('Enter a valid mobile number with country code, such as +919876543210.')
      }
      await onAuthSubmit({
        name: name.trim(), email: email.trim().toLowerCase(), phone: normalizedPhone,
        otp: otp.trim(), method, action: otpSent ? 'verify' : 'send', mode,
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
    <div className="auth-page">
      <button className="back-button" onClick={onBack}>← BACK TO HOME</button>
      <div className="auth-card">
        <div className="auth-brand">E&O</div>
        <p className="checkout-label">EMBER AND ORE</p>
        <h1>{mode === 'signup' ? 'Create Your Account' : 'Welcome Back'}</h1>
        <p className="auth-description">
          {mode === 'signup' ? 'Create your account with Gmail or mobile number.' : 'Sign in securely with Gmail or mobile number.'}
        </p>
        <div className="auth-tabs">
          <button className={mode === 'login' ? 'active' : ''} onClick={() => changeMode('login')} type="button">LOGIN</button>
          <button className={mode === 'signup' ? 'active' : ''} onClick={() => changeMode('signup')} type="button">CREATE ACCOUNT</button>
        </div>
        <p className="auth-method-label">{mode === 'signup' ? 'CHOOSE HOW TO CREATE YOUR ACCOUNT' : 'CHOOSE HOW TO SIGN IN'}</p>
        <div className="auth-tabs auth-method-tabs">
          <button className={method === 'email' ? 'active' : ''} onClick={() => changeMethod('email')} type="button">✉ CONTINUE WITH GMAIL</button>
          <button className={method === 'phone' ? 'active' : ''} onClick={() => changeMethod('phone')} type="button">▯ CONTINUE WITH MOBILE</button>
        </div>
        <form className="auth-form" onSubmit={submit}>
          {mode === 'signup' && <>
            <label>FULL NAME</label>
            <input type="text" placeholder="Enter your full name" value={name} onChange={e => setName(e.target.value)} required disabled={otpSent} />
          </>}
          {method === 'email' ? <>
            <label>GMAIL / EMAIL ADDRESS</label>
            <input type="email" placeholder="Enter your Gmail address" value={email} onChange={e => setEmail(e.target.value)} required disabled={otpSent} />
          </> : <>
            <label>MOBILE NUMBER</label>
            <input type="tel" placeholder="+91 9876543210" value={phone} onChange={e => setPhone(e.target.value)} required disabled={otpSent} />
            <p className="auth-description">Include your country code, for example +91 for India. SMS delivery must be enabled.</p>
          </>}
          {otpSent && <>
            <label>6-DIGIT VERIFICATION CODE</label>
            <input type="text" inputMode="numeric" autoComplete="one-time-code" placeholder="Enter 6-digit OTP" value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))} minLength={6} maxLength={6} required />
          </>}
          {message && <p role="status" className="auth-description">{message}</p>}
          <button className="auth-submit" type="submit" disabled={busy}>
            {busy ? 'PLEASE WAIT…' : otpSent ? 'VERIFY & CREATE ACCOUNT' : mode === 'signup' ? 'CREATE ACCOUNT & SEND CODE' : 'SEND LOGIN CODE'}
          </button>
          {otpSent && <button className="auth-submit" type="button" onClick={() => { setOtpSent(false); setOtp(''); setMessage('') }}>CHANGE {method === 'email' ? 'EMAIL' : 'NUMBER'}</button>}
        </form>
        <p className="auth-switch">
          {mode === 'signup' ? 'Already have an account?' : "Don't have an account?"}
          <button type="button" onClick={() => changeMode(mode === 'signup' ? 'login' : 'signup')}>{mode === 'signup' ? 'LOGIN' : 'SIGN UP'}</button>
        </p>
        <p className="auth-footer">TIMELESS ELEGANCE · FINE JEWELLERY</p>
      </div>
    </div>
  )
}
export default Auth
