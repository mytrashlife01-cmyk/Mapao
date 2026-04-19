import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { FaGoogle, FaGithub, FaTwitter, FaApple } from 'react-icons/fa'

const strengthLabel = (value) => {
  if (!value) return { label: 'Empty', color: 'bg-gray-200', width: 'w-0' }
  if (value.length < 6) return { label: 'Weak', color: 'bg-red-400', width: 'w-1/4' }
  if (value.length < 10) return { label: 'Fair', color: 'bg-yellow-400', width: 'w-2/4' }
  if (value.length < 14) return { label: 'Good', color: 'bg-emerald-400', width: 'w-3/4' }
  return { label: 'Strong', color: 'bg-emerald-600', width: 'w-full' }
}

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [magicEmail, setMagicEmail] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [isSendingMagic, setIsSendingMagic] = useState(false)
  const [error, setError] = useState('')

  const { login, loginGuest } = useAuth()
  const navigate = useNavigate()
  const passStrength = strengthLabel(password)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    const success = await login(email, password, rememberMe)
    if (success) {
      navigate('/admin')
    } else {
      setError('Invalid credentials. Please try again.')
    }
  }

  const handleMagicLink = async (e) => {
    e.preventDefault()
    if (!magicEmail) return
    setIsSendingMagic(true)
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/magic-link`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: magicEmail })
      })
      setMagicEmail('')
      setTimeout(() => window.alert('Magic link sent! Check your inbox.'), 100)
    } catch {
      window.alert('Failed to send magic link. Please retry.')
    } finally {
      setIsSendingMagic(false)
    }
  }

  const socialLogin = (provider) => {
    window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/auth/${provider}`
  }

  // OAuth enabled - Google credentials configured
  const showSocialButtons = true

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center py-12 px-4 animate-fadeIn">
      <div className="max-w-5xl w-full grid gap-0 md:grid-cols-2 bg-white dark:bg-slate-800 rounded-3xl shadow-2xl overflow-hidden animate-fadeInUp">
        {/* Left Side - Gradient Branding */}
        <div className="p-12 bg-gradient-to-br from-purple-600 via-purple-700 to-red-600 text-white flex flex-col justify-center hidden md:flex">
          <h2 className="text-5xl font-black tracking-tight mb-4">🎉 Welcome back!</h2>
          <p className="text-lg text-purple-100 leading-relaxed mb-8">Sign in to manage your amazing creative stories, engage with comments, and share your work.</p>
          
          {/* Social Login Buttons */}
          {showSocialButtons && (
            <div>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <button 
                  type="button" 
                  onClick={() => socialLogin('google')}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-white/20 hover:bg-white/30 text-white font-semibold transition border border-white/30"
                >
                  <FaGoogle /> Google
                </button>
                <button 
                  type="button" 
                  onClick={() => socialLogin('github')}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-white/20 hover:bg-white/30 text-white font-semibold transition border border-white/30"
                >
                  <FaGithub /> GitHub
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  type="button" 
                  onClick={() => socialLogin('twitter')}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-white/20 hover:bg-white/30 text-white font-semibold transition border border-white/30"
                >
                  <FaTwitter /> Twitter
                </button>
                <button 
                  type="button" 
                  onClick={() => socialLogin('apple')}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-white/20 hover:bg-white/30 text-white font-semibold transition border border-white/30"
                >
                  <FaApple /> Apple
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Side - Login Form */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-8">✉️ Email Sign In</h2>

          {/* Continue as Guest Button */}
          <button 
            type="button" 
            onClick={async () => { 
              const success = await loginGuest(rememberMe)
              if (success) navigate('/admin') 
            }} 
            className="btn-brand w-full mb-6 text-lg font-bold"
          >
            👤 Continue as Guest
          </button>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl">
              <p className="text-red-600 dark:text-red-400 font-semibold text-sm">❌ {error}</p>
            </div>
          )}

          {/* Email and Password Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-bold text-slate-900 dark:text-white mb-3">Email Address</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
                className="w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 dark:bg-slate-700/50 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                placeholder="you@example.com"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-bold text-slate-900 dark:text-white mb-3">Password</label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
                className="w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 dark:bg-slate-700/50 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                placeholder="••••••••"
              />
            </div>

            {/* Password Strength */}
            <div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                <div className={`${passStrength.color} h-2 transition-all duration-300`} style={{width: passStrength.width === 'w-0' ? '0%' : passStrength.width === 'w-1/4' ? '25%' : passStrength.width === 'w-2/4' ? '50%' : passStrength.width === 'w-3/4' ? '75%' : '100%'}} />
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">🔐 Strength: <span className="font-bold">{passStrength.label}</span></p>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm pt-2">
              <label className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer hover:text-slate-900 dark:hover:text-white transition">
                <input 
                  type="checkbox" 
                  checked={rememberMe} 
                  onChange={() => setRememberMe(!rememberMe)}
                  className="w-5 h-5 rounded accent-purple-500 dark:accent-purple-400"
                />
                Keep me signed in
              </label>
              <Link to="/forgot-password" className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-bold">
                Forgot password?
              </Link>
            </div>

            {/* Login Button */}
            <button 
              type="submit" 
              className="btn-brand w-full text-lg font-bold mt-8 shadow-lg"
            >
              🚀 Login
            </button>
          </form>

          {/* Magic Link Section */}
          <div className="mt-8 p-6 border-2 border-purple-200 dark:border-purple-800 rounded-2xl bg-gradient-to-br from-purple-50 to-red-50 dark:from-purple-900/20 dark:to-red-900/20">
            <h3 className="text-sm font-black text-slate-900 dark:text-white mb-1">✨ Magic Link</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">Passwordless email authentication (expires in 15 minutes)</p>
            <form onSubmit={handleMagicLink} className="flex gap-2">
              <input 
                type="email" 
                value={magicEmail} 
                onChange={(e) => setMagicEmail(e.target.value)} 
                placeholder="your@work.email"
                className="flex-1 border-2 border-slate-200 dark:border-slate-700 dark:bg-slate-700/50 dark:text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              />
              <button 
                type="submit"
                disabled={isSendingMagic} 
                className="btn-secondary px-4 py-2 text-sm font-bold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSendingMagic ? '⏳ Sending...' : '📧 Send'}
              </button>
            </form>
          </div>

          {/* Sign Up Link */}
          <p className="mt-8 text-center text-slate-600 dark:text-slate-400 text-sm">
            New here? <Link to="/register" className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-bold text-base">
              Create an account →
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
