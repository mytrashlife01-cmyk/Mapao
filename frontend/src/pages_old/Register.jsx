import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Register = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [error, setError] = useState('')
  const { register, loginGuest } = useAuth()
  const navigate = useNavigate()

  const strengthLabel = (value) => {
    if (!value) return { label: 'Empty', color: 'bg-gray-200', width: 'w-0' }
    if (value.length < 6) return { label: 'Weak', color: 'bg-red-400', width: 'w-1/4' }
    if (value.length < 10) return { label: 'Fair', color: 'bg-yellow-400', width: 'w-2/4' }
    if (value.length < 14) return { label: 'Good', color: 'bg-emerald-400', width: 'w-3/4' }
    return { label: 'Strong', color: 'bg-emerald-600', width: 'w-full' }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    const success = await register({ name, email, password }, rememberMe)
    if (success) {
      navigate('/admin')
    } else {
      setError('Unable to register. Please check details and retry.')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center py-12 px-4 animate-fadeIn">
      <div className="max-w-xl w-full bg-white dark:bg-slate-800 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 p-8 md:p-10 animate-fadeInUp">
        <div className="text-center mb-2">
          <h1 className="text-5xl mb-2">🚀</h1>
          <h2 className="text-4xl font-black text-slate-900 dark:text-white">Create Account</h2>
          <p className="text-slate-600 dark:text-slate-400 mt-2">Join our creative community today</p>
        </div>

        {/* Continue as Guest Button */}
        <button
          type="button"
          onClick={async () => {
            const success = await loginGuest(rememberMe)
            if (success) navigate('/')
          }}
          className="w-full btn-brand mb-4 text-lg font-bold"
        >
          👤 Continue as Guest
        </button>

        <div className="text-center text-sm text-slate-500 dark:text-slate-400 mb-6">or create account with email</div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl">
              <p className="text-red-600 dark:text-red-400 font-semibold text-sm">❌ {error}</p>
            </div>
          )}

          {/* Name Field */}
          <div>
            <label className="block text-sm font-bold text-slate-900 dark:text-white mb-3">Full Name</label>
            <input 
              type="text"
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required 
              className="w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 dark:bg-slate-700/50 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              placeholder="Your Full Name"
            />
          </div>

          {/* Email Field */}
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

          {/* Password Field */}
          <div>
            <label className="block text-sm font-bold text-slate-900 dark:text-white mb-3">Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              minLength={8}
              required 
              className="w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 dark:bg-slate-700/50 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              placeholder="••••••••"
            />
            <div className="mt-3 h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <div className={`${strengthLabel(password).width} ${strengthLabel(password).color} h-2 transition-all duration-300`} style={{width: strengthLabel(password).width === 'w-0' ? '0%' : strengthLabel(password).width === 'w-1/4' ? '25%' : strengthLabel(password).width === 'w-2/4' ? '50%' : strengthLabel(password).width === 'w-3/4' ? '75%' : '100%'}} />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">🔐 Password strength: <span className="font-bold">{strengthLabel(password).label}</span></p>
          </div>

          {/* Remember Me */}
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
          </div>

          {/* Sign Up Button */}
          <button 
            type="submit" 
            className="btn-brand w-full text-lg font-bold mt-8 shadow-lg"
          >
            ✨ Create Account
          </button>
        </form>

        {/* Login Link */}
        <p className="mt-8 text-center text-slate-600 dark:text-slate-400 text-sm">
          Already have an account? <Link to="/login" className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-bold text-base">
            Sign in →
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Register
