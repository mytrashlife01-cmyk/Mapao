import { useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const AuthSuccess = () => {
  const { setSessionToken } = useAuth()
  const navigate = useNavigate()
  const { search } = useLocation()

  useEffect(() => {
    const params = new URLSearchParams(search)
    const token = params.get('token')
    if (!token) {
      toast.error('OAuth login failed')
      return navigate('/login')
    }

    const completeLogin = async () => {
      try {
        await setSessionToken(token)
        toast.success('Logged in successfully')
        navigate('/admin')
      } catch (err) {
        console.error(err)
        toast.error('Authentication failed')
        navigate('/login')
      }
    }

    completeLogin()
  }, [search, setSessionToken, navigate])

  return <div className="flex justify-center items-center h-screen">Completing login...</div>
}

export default AuthSuccess
