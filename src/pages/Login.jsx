import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useLanguage } from '../contexts/LanguageContext'
import './Login.css'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const { language } = useLanguage()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await login(email, password)
      navigate('/')
    } catch (err) {
      setError(language === 'ar' ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة' : 'Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  // Generate grid spans
  const gridSpans = Array.from({ length: 150 }, (_, i) => <span key={i}></span>)

  return (
    <section className="login-section">
      {gridSpans}
      <div className="signin">
        <div className="content">
          <h2>{language === 'ar' ? 'تسجيل الدخول' : 'Sign In'}</h2>
          {error && (
            <div className="login-error">
              {error}
            </div>
          )}
          <form className="form" onSubmit={handleSubmit}>
            <div className="inputBx">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
              <i>{language === 'ar' ? 'البريد الإلكتروني' : 'Email'}</i>
            </div>
            <div className="inputBx">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
              <i>{language === 'ar' ? 'كلمة المرور' : 'Password'}</i>
            </div>
            <div className="inputBx">
              <input
                type="submit"
                value={loading ? (language === 'ar' ? 'جاري تسجيل الدخول...' : 'Signing in...') : (language === 'ar' ? 'تسجيل الدخول' : 'Login')}
                disabled={loading}
              />
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Login

