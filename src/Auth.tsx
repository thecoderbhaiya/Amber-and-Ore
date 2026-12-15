
import { useState } from 'react'

export type AuthDetails = {
  name: string
  email: string
  password: string
  mode: 'login' | 'signup'
}

function Auth({
  onBack,
  onAuthSubmit,
}: {
  onBack: () => void
  onAuthSubmit: (details: AuthDetails) => void
}) {
  const [mode, setMode] = useState<'login' | 'signup'>('signup')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    onAuthSubmit({
      name,
      email,
      password,
      mode,
    })
  }

  return (
    <div className="auth-page">
      <button className="back-button" onClick={onBack}>
        ← BACK TO HOME
      </button>

      <div className="auth-card">
        <div className="auth-brand">A&O</div>

        <p className="checkout-label">AMBER AND ORE</p>

        <h1>
          {mode === 'signup' ? 'Create Your Account' : 'Welcome Back'}
        </h1>

        <p className="auth-description">
          {mode === 'signup'
            ? 'Begin your journey into timeless elegance.'
            : 'Sign in to continue your luxury experience.'}
        </p>

        <div className="auth-tabs">
          <button
            className={mode === 'login' ? 'active' : ''}
            onClick={() => setMode('login')}
            type="button"
          >
            LOGIN
          </button>

          <button
            className={mode === 'signup' ? 'active' : ''}
            onClick={() => setMode('signup')}
            type="button"
          >
            CREATE ACCOUNT
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <>
              <label>FULL NAME</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </>
          )}

          <label>EMAIL ADDRESS</label>
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>PASSWORD</label>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
          />

          <label className="show-password">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
            />
            Show password
          </label>

          <button className="auth-submit" type="submit">
            {mode === 'signup' ? 'CREATE ACCOUNT' : 'SIGN IN'}
          </button>
        </form>

        <p className="auth-switch">
          {mode === 'signup'
            ? 'Already have an account?'
            : "Don't have an account?"}

          <button
            type="button"
            onClick={() =>
              setMode(mode === 'signup' ? 'login' : 'signup')
            }
          >
            {mode === 'signup' ? 'LOGIN' : 'SIGN UP'}
          </button>
        </p>

        <p className="auth-footer">
          TIMELESS ELEGANCE · FINE JEWELLERY
        </p>
      </div>
    </div>
  )
}

export default Auth
