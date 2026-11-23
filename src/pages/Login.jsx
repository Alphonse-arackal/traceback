import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import {
  MapPin,
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
} from 'lucide-react'

import { loginUser } from '../services/api'
import '../styles/Login.css'

export default function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // ============================================
  // LOGIN
  // ============================================
  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')

    try {
      setLoading(true)

      const data = await loginUser({
        email,
        password,
      })

      // Store authentication data
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))

      // Redirect to homepage
      navigate('/')

    } catch (err) {
      console.error('Login error:', err)

      setError(
        err.message || 'Login failed. Please try again.'
      )

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">

      <div className="auth-background" />

      {/* BRAND */}
      <Link to="/" className="auth-brand">
        <div className="auth-brand-icon">
          <MapPin size={28} />
        </div>

        <div className="auth-brand-text">
          <h1>TraceBack</h1>
          <span>LOST & FOUND</span>
        </div>
      </Link>

      {/* LOGIN CARD */}
      <div className="auth-card">

        {/* HEADER */}
        <div className="auth-header">
          <div className="auth-welcome-icon">
            <MapPin size={24} />
          </div>

          <h2>Welcome back</h2>

          <p>
            Sign in to your account to continue
          </p>
        </div>

        {/* FORM */}
        <form
          className="auth-form"
          onSubmit={handleSubmit}
        >

          {/* EMAIL */}
          <div className="auth-field">
            <label htmlFor="email">
              Email address
            </label>

            <div className="auth-input-wrapper">
              <Mail size={18} />

              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div className="auth-field">
            <label htmlFor="password">
              Password
            </label>

            <div className="auth-input-wrapper">
              <Lock size={18} />

              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="auth-password-toggle"
                onClick={() => setShowPassword(prev => !prev)}
                aria-label={
                  showPassword
                    ? 'Hide password'
                    : 'Show password'
                }
              >
                {showPassword
                  ? <EyeOff size={18} />
                  : <Eye size={18} />
                }
              </button>
            </div>
          </div>

          {/* FORGOT PASSWORD */}
          <div className="auth-options">
            <Link to="/forgot-password">
              Forgot password?
            </Link>
          </div>

          {/* ERROR */}
          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}

          {/* SUBMIT */}
          <button
            type="submit"
            className="auth-submit-button"
            disabled={loading}
          >
            <span>
              {loading ? 'Signing in...' : 'Sign In'}
            </span>

            {!loading && <ArrowRight size={18} />}
          </button>

        </form>

        {/* FOOTER */}
        <div className="auth-footer">
          <span>Don't have an account?</span>

          <Link to="/register">
            Create account
          </Link>
        </div>

      </div>

      {/* BOTTOM TEXT */}
      <div className="auth-bottom-text">
        <MapPin size={15} />

        <span>
          Helping people reconnect with what matters.
        </span>
      </div>

    </div>
  )
}