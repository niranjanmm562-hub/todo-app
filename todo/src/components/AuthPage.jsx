import { useState } from 'react'
import './AuthPage.css'

function Brand({ onHome }) {
  return <a className="auth-brand" href="/" onClick={(event) => { event.preventDefault(); onHome() }}><span className="brand-mark"><i /><i /><i /></span><span>daymark<span className="brand-period">.</span></span></a>
}

export default function AuthPage({ mode, onModeChange, onSuccess, onHome }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const isSignup = mode === 'signup'

  function switchMode(nextMode) {
    setError('')
    setNotice('')
    onModeChange(nextMode)
  }

  function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setNotice('')
    if (isSignup && name.trim().length < 2) {
      setError('Please enter your name.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.')
      return
    }
    if (password.length < 8) {
      setError('Your password must be at least 8 characters.')
      return
    }
    if (isSignup && password !== confirmPassword) {
      setError('Those passwords do not match yet.')
      return
    }
    if (isSignup && !acceptedTerms) {
      setError('Please agree to the terms to create an account.')
      return
    }
    setNotice(isSignup ? 'Your Daymark profile is ready.' : 'Welcome back to Daymark.')
    window.setTimeout(() => onSuccess(isSignup ? name.trim() : email.split('@')[0]), 650)
  }

  return (
    <main className="auth-layout">
      <section className="auth-story">
        <Brand onHome={onHome} />
        <div className="story-content">
          <div className="story-pill"><span>✳</span> A LITTLE MORE INTENTIONAL</div>
          <h1>Make space for<br />what <em>matters.</em></h1>
          <p>Good days don’t happen by accident. Bring your plans, priorities, and progress into one calm place.</p>
          <div className="story-art" aria-hidden="true">
            <div className="art-sun" />
            <div className="art-note note-back"><span className="note-line short" /><span className="note-line" /><span className="note-line medium" /></div>
            <div className="art-note note-front"><span className="note-check">✓</span><span>Make room for<br />your next big thing.</span><i>daymark · today</i></div>
            <div className="art-leaf leaf-one" /><div className="art-leaf leaf-two" />
            <span className="art-spark spark-one">✳</span><span className="art-spark spark-two">✦</span>
          </div>
        </div>
        <div className="story-footer"><span>© 2026 Daymark</span><span>Thoughtful plans, lighter days.</span></div>
      </section>

      <section className="auth-main">
        <div className="auth-main-top"><span>{isSignup ? 'Already have an account?' : 'New around here?'}</span><button className="text-link" type="button" onClick={() => switchMode(isSignup ? 'login' : 'signup')}>{isSignup ? 'Sign in' : 'Create an account'} <span>↗</span></button></div>
        <div className="auth-form-wrap">
          <div className="mobile-brand"><Brand onHome={onHome} /></div>
          <span className="form-kicker">{isSignup ? 'A FRESH START' : 'WELCOME BACK'}</span>
          <h2>{isSignup ? 'Create your account' : 'Sign in to Daymark'}</h2>
          <p className="form-intro">{isSignup ? 'Start making a little more room for what matters.' : 'Pick up right where you left off.'}</p>
          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            {isSignup && <label className="auth-field"><span>Your name</span><div className="input-wrap"><span className="input-icon">♙</span><input autoComplete="name" placeholder="Alex Morgan" value={name} onChange={(event) => setName(event.target.value)} /></div></label>}
            <label className="auth-field"><span>Email address</span><div className="input-wrap"><span className="input-icon">✉</span><input type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} /></div></label>
            <label className="auth-field"><span>Password</span><div className="input-wrap"><span className="input-icon">♧</span><input type={showPassword ? 'text' : 'password'} autoComplete={isSignup ? 'new-password' : 'current-password'} placeholder="At least 8 characters" value={password} onChange={(event) => setPassword(event.target.value)} /><button className="password-toggle" type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? 'Hide' : 'Show'}</button></div></label>
            {isSignup && <>
              <label className="auth-field"><span>Confirm password</span><div className="input-wrap"><span className="input-icon">♧</span><input type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Enter your password again" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} /></div></label>
              <div className="terms-check"><input aria-label="Agree to terms of service and privacy policy" type="checkbox" checked={acceptedTerms} onChange={(event) => setAcceptedTerms(event.target.checked)} /><span>I agree to the <button type="button" onClick={() => setNotice('Terms of service will be available when account services are connected.')}>Terms of Service</button> and <button type="button" onClick={() => setNotice('Privacy details will be available when account services are connected.')}>Privacy Policy</button>.</span></div>
            </>}
            {!isSignup && <div className="auth-options"><label className="remember-check"><input type="checkbox" checked={rememberMe} onChange={(event) => setRememberMe(event.target.checked)} /><span>Keep me signed in</span></label><button className="text-link small-link" type="button" onClick={() => setNotice('Password reset will be available when account services are connected.')}>Forgot password?</button></div>}
            {error && <div className="auth-message auth-error" role="alert">{error}</div>}
            {notice && <div className="auth-message auth-notice" role="status">{notice}</div>}
            <button className="auth-submit" type="submit">{isSignup ? 'Create account' : 'Sign in'} <span>→</span></button>
          </form>
          <div className="auth-divider"><span />or<span /></div>
          <button className="guest-button" type="button" onClick={onHome}>Continue without an account <span>↗</span></button>
          <p className="auth-footnote">Your tasks stay in this browser. Account access is a demo flow until a sign-in service is connected.</p>
        </div>
        <div className="auth-bottom"><span>Made for the things that matter.</span><span>NEED A HAND? <a href="mailto:hello@daymark.app">GET IN TOUCH</a></span></div>
      </section>
    </main>
  )
}
