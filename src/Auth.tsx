import { useEffect, useState } from 'react'
import { supabase } from './supabase'

export type AuthDetails = {
  name: string
  email: string
  password: string
  action: 'signup' | 'login' | 'forgot' | 'reset'
}

function Auth({
  onBack,
  onAuthSubmit,
}: {
  onBack: () => void
  onAuthSubmit: (details: AuthDetails) => Promise<void>
}) {
  const [mode, setMode] = useState<'login' | 'signup'>('signup')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'error' | 'success'>('error')
  const [forgotMode, setForgotMode] = useState(false)
  const [resetMode, setResetMode] = useState(
    () => new URLSearchParams(window.location.search).get('reset-password') === 'true',
  )

  useEffect(() => {
    const { data: listener } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        setResetMode(true)
        setForgotMode(false)
        setMode('login')
        setPassword('')
        setConfirmPassword('')
        setMessage('Enter your new password below.')
        setMessageType('success')
      }
    })
    return () => listener.subscription.unsubscribe()
  }, [])

  const showMessage = (text: string, type: 'error' | 'success' = 'error') => {
    setMessage(text)
    setMessageType(type)
  }

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setMessage('')
    try {
      if (forgotMode) {
        await onAuthSubmit({ name: '', email: email.trim().toLowerCase(), password: '', action: 'forgot' })
        showMessage('If an account exists for this email, a password reset link has been sent. Check your inbox and Spam folder.', 'success')
        return
      }
      if (resetMode) {
        if (password.length < 8) throw new Error('Password must be at least 8 characters long.')
        if (password !== confirmPassword) throw new Error('Passwords do not match.')
        await onAuthSubmit({ name: '', email: email.trim().toLowerCase(), password, action: 'reset' })
        setResetMode(false)
        window.history.replaceState({}, '', '/auth')
        setPassword('')
        setConfirmPassword('')
        showMessage('Password updated successfully. You can now log in with your new password.', 'success')
        setMode('login')
        return
      }
      if (mode === 'signup') {
        if (!name.trim()) throw new Error('Please enter your full name.')
        if (password.length < 8) throw new Error('Password must be at least 8 characters long.')
        if (password !== confirmPassword) throw new Error('Passwords do not match.')
        await onAuthSubmit({ name: name.trim(), email: email.trim().toLowerCase(), password, action: 'signup' })
        showMessage('Your account has been created successfully.', 'success')
      } else {
        if (password.length < 8) throw new Error('Password must be at least 8 characters long.')
        await onAuthSubmit({ name: '', email: email.trim().toLowerCase(), password, action: 'login' })
      }
    } catch (error) {
      showMessage(error instanceof Error ? error.message : 'Authentication failed. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  const changeMode = (next: 'login' | 'signup') => {
    setMode(next)
    setForgotMode(false)
    setResetMode(false)
    setPassword('')
    setConfirmPassword('')
    setMessage('')
    window.history.replaceState({}, '', '/auth')
  }

  const title = resetMode ? 'Set New Password' : forgotMode ? 'Reset Your Password' : mode === 'signup' ? 'Create Your Account' : 'Welcome Back'

  return (
    <div className="auth-page">
      <button className="back-button" onClick={onBack}>← BACK TO HOME</button>
      <div className="auth-card">
        <div className="auth-brand">E&O</div>
        <p className="checkout-label">EMBER AND ORE</p>
        <h1>{title}</h1>
        <p className="auth-description">
          {resetMode ? 'Choose a new password for your account.' : forgotMode ? 'Enter your account email and we will send a secure reset link.' : mode === 'signup' ? 'Create your account using your email and password.' : 'Sign in securely using your email and password.'}
        </p>
        {!forgotMode && !resetMode && (
          <div className="auth-tabs">
            <button className={mode === 'login' ? 'active' : ''} onClick={() => changeMode('login')} type="button">LOGIN</button>
            <button className={mode === 'signup' ? 'active' : ''} onClick={() => changeMode('signup')} type="button">CREATE ACCOUNT</button>
          </div>
        )}
        <form className="auth-form" onSubmit={submit}>
          {mode === 'signup' && !forgotMode && !resetMode && <>
            <label>FULL NAME</label>
            <input type="text" placeholder="Enter your full name" value={name} onChange={e => setName(e.target.value)} autoComplete="name" maxLength={100} required />
          </>}
          {!resetMode && <>
            <label>EMAIL ADDRESS</label>
            <input type="email" placeholder="Enter your email address" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" maxLength={254} required />
          </>}
          {!forgotMode && <>
            <label>{resetMode ? 'NEW PASSWORD' : 'PASSWORD'}</label>
            <input type="password" placeholder="Minimum 8 characters" value={password} onChange={e => setPassword(e.target.value)} autoComplete={resetMode || mode === 'signup' ? 'new-password' : 'current-password'} minLength={8} required />
            {(mode === 'signup' || resetMode) && <>
              <label>CONFIRM PASSWORD</label>
              <input type="password" placeholder="Re-enter your password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} autoComplete="new-password" minLength={8} required />
            </>}
          </>}
          {message && <p role="status" aria-live="polite" className="auth-description" style={{ color: messageType === 'success' ? '#52734d' : '#a33b32' }}>{message}</p>}
          <button className="auth-submit" type="submit" disabled={busy}>
            {busy ? 'PLEASE WAIT…' : resetMode ? 'UPDATE PASSWORD' : forgotMode ? 'SEND RESET LINK' : mode === 'signup' ? 'CREATE ACCOUNT' : 'LOGIN'}
          </button>
        </form>
        {!resetMode && (
          <p className="auth-switch">
            {forgotMode ? 'Remembered your password?' : mode === 'signup' ? 'Already have an account?' : 'Forgot your password?'}
            <button
              type="button"
              onClick={() => {
                if (forgotMode) {
                  setForgotMode(false)
                  setMessage('')
                } else if (mode === 'signup') {
                  changeMode('login')
                } else {
                  setForgotMode(true)
                  setMessage('')
                }
                setPassword('')
                setConfirmPassword('')
              }}
            >
              {forgotMode ? 'LOGIN' : mode === 'login' ? 'RESET PASSWORD' : 'LOGIN'}
            </button>
          </p>
        )}
        {forgotMode && <p className="auth-switch">New to Ember & Ore?<button type="button" onClick={() => changeMode('signup')}>CREATE ACCOUNT</button></p>}
        {resetMode && <p className="auth-switch"><button type="button" onClick={() => changeMode('login')}>BACK TO LOGIN</button></p>}
        <p className="auth-footer">TIMELESS ELEGANCE · FINE JEWELLERY</p>
      </div>
    </div>
  )
}
export default Auth
