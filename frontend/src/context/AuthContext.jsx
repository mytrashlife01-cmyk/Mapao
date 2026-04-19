/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext, useEffect, useCallback } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'

const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token') || sessionStorage.getItem('token') || '')
  const [loading, setLoading] = useState(true)

  const API_URL = process.env.NEXT_PUBLIC_API_URL || process.env.VITE_API_URL || 'http://localhost:5000/api'
  axios.defaults.baseURL = API_URL

  const fetchUser = useCallback(async (currentToken) => {
    try {
      console.log('🔍 Fetching user profile with token:', currentToken.substring(0, 20) + '...')
      console.log('🌐 fetchUser API URL:', API_URL)
      const response = await axios.get('/auth/me', {
        headers: { Authorization: `Bearer ${currentToken}` }
      })
      console.log('📦 User profile response:', response.data)
      setUser(response.data)
      setToken(currentToken)
      console.log('✅ User profile set successfully')
    } catch (error) {
      console.error('❌ Failed fetching user profile:', error.message)
      console.error('API URL:', API_URL)
      console.error('Request config:', error.config)
      console.error('Response status:', error.response?.status)
      console.error('Response data:', error.response?.data)
      console.error('Request error:', error.request)
      localStorage.removeItem('token')
      sessionStorage.removeItem('token')
      setUser(null)
      setToken('')
    } finally {
      setLoading(false)
    }
  }, [API_URL])

  useEffect(() => {
    const storedToken = localStorage.getItem('token') || sessionStorage.getItem('token')
    if (storedToken) {
      setToken(storedToken)
      axios.defaults.headers.common.Authorization = `Bearer ${storedToken}`
      fetchUser(storedToken)
    } else {
      setLoading(false)
    }
  }, [fetchUser])

  const setTokenStorage = (tokenValue, remember) => {
    if (remember) {
      localStorage.setItem('token', tokenValue)
      sessionStorage.removeItem('token')
    } else {
      sessionStorage.setItem('token', tokenValue)
      localStorage.removeItem('token')
    }
    setToken(tokenValue)
    axios.defaults.headers.common.Authorization = `Bearer ${tokenValue}`
  }

  const login = async (email, password, remember = true) => {
    try {
      console.log('🔵 Attempting login with email:', email)
      console.log('🌐 login API URL:', API_URL)
      const response = await axios.post('/auth/login', { email, password })
      console.log('✅ Login response received')
      
      const tokenValue = response.data.token
      if (!tokenValue) throw new Error('No token in response')
      
      setTokenStorage(tokenValue, remember)
      await fetchUser(tokenValue)
      toast.success('Login successful!')
      return true
    } catch (error) {
      console.error('❌ Login error:', error.message)
      console.error('API URL:', API_URL)
      console.error('Request config:', error.config)
      console.error('Response status:', error.response?.status)
      console.error('Response data:', error.response?.data)
      console.error('Request error:', error.request)
      toast.error(error.response?.data?.message || 'Login failed')
      return false
    }
  }

  const loginGuest = async (remember = true) => {
    try {
      console.log('🔵 Attempting guest login...')
      const response = await axios.post(`${API_URL}/auth/guest`)
      console.log('✅ Guest login response received:', response.data)
      
      const tokenValue = response.data.token
      if (!tokenValue) {
        throw new Error('No token in response')
      }
      console.log('🔑 Token received:', tokenValue.substring(0, 20) + '...')
      
      setTokenStorage(tokenValue, remember)
      console.log('💾 Token stored')
      
      await fetchUser(tokenValue)
      console.log('👤 User fetched successfully')
      
      toast.success('Logged in as guest!')
      return true
    } catch (error) {
      console.error('❌ Guest login error:', error)
      console.error('Response data:', error.response?.data)
      console.error('Error message:', error.message)
      toast.error('Guest login failed: ' + (error.response?.data?.message || error.message))
      return false
    }
  }

  const register = async (userData, remember = true) => {
    try {
      console.log('🔵 Attempting registration with email:', userData.email)
      const response = await axios.post(`${API_URL}/auth/register`, userData)
      console.log('✅ Registration response received')
      
      const tokenValue = response.data.token
      if (!tokenValue) throw new Error('No token in response')
      
      setTokenStorage(tokenValue, remember)
      await fetchUser(tokenValue)
      toast.success('Registration successful!')
      return true
    } catch (error) {
      console.error('❌ Register error:', error)
      console.error('Response data:', error.response?.data)
      toast.error(error.response?.data?.message || 'Registration failed')
      return false
    }
  }

  const setSessionToken = async (tokenValue, remember = true) => {
    setTokenStorage(tokenValue, remember)
    await fetchUser(tokenValue)
  }

  const logout = () => {
    localStorage.removeItem('token')
    sessionStorage.removeItem('token')
    delete axios.defaults.headers.common.Authorization
    setUser(null)
    setToken('')
    toast.success('Logged out successfully')
  }

  return (
    <AuthContext.Provider value={{ user, token, login, loginGuest, register, setSessionToken, logout, fetchUser, loading }}>
      {children}
    </AuthContext.Provider>
  )
}
