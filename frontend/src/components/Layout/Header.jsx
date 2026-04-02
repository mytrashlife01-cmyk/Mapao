import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

const Header = ({ onMobileMenu }) => {
  const { user, logout } = useAuth()
  const [dark, setDark] = useState(localStorage.getItem('theme') === 'dark')

  const toggleDark = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 dark:bg-slate-800 dark:border-slate-700">
      <div className="flex items-center gap-3">
        <button className="md:hidden p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700" onClick={onMobileMenu}>
          ☰
        </button>
        <h2 className="text-xl font-semibold">My Home</h2>
      </div>
      <div className="flex items-center gap-3">
        <button onClick={toggleDark} className="p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700">
          {dark ? '🌙' : '☀️'}
        </button>
        {user && (
          <div className="flex items-center gap-2">
            <span>{user.name || 'Admin'}</span>
            <button onClick={logout} className="px-3 py-1 rounded-md bg-rose-500 text-white">Logout</button>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
