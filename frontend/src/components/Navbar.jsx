import { useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import NotificationsBell from './NotificationsBell'
import { CATEGORIES } from '../constants/categories'

const Navbar = () => {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [openMenu, setOpenMenu] = useState(null)
  const closeTimer = useRef(null)

  const openDropdown = (menu) => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
    }
    setOpenMenu(menu)
  }

  const closeDropdown = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150)
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-wrap items-center gap-4 justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-red-500 rounded-xl flex items-center justify-center group-hover:shadow-lg transition">
              <span className="text-white font-black text-lg">M</span>
            </div>
            <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-purple-600 to-red-500 bg-clip-text text-transparent">MAPAO</span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 min-w-[220px] max-w-xl">
            <div className="relative group">
              <input
                type="search"
                placeholder="Search posts, people, ideas..."
                className="w-full rounded-full border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-2.5 pl-4 pr-12 text-sm outline-none transition focus:border-purple-500 focus:bg-white dark:focus:bg-slate-700 focus:shadow-md"
              />
              <button onClick={() => navigate('/explore/discover')} className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-purple-600 to-red-500 px-4 py-1.5 text-sm text-white font-semibold hover:shadow-lg transition">Search</button>
            </div>
          </div>

          {/* Navigation Items */}
          <div className="hidden sm:flex items-center gap-1 text-sm font-semibold text-slate-700 dark:text-slate-200">
            <div className="relative" onMouseEnter={() => openDropdown('explore')} onMouseLeave={closeDropdown}>
              <button className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition">Explore ▾</button>
              <div className={`${openMenu === 'explore' ? 'block' : 'hidden'} absolute left-0 mt-1 w-56 rounded-2xl bg-white dark:bg-slate-800 shadow-2xl border border-slate-200 dark:border-slate-700 z-40 p-3 animate-fadeIn`}>
                <Link to="/explore" className="block px-3 py-2 text-sm font-semibold text-slate-900 dark:text-white hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-lg transition">
                  📈 Popular
                  <p className="text-xs font-normal text-slate-500 dark:text-slate-400 mt-1">Trending posts and top creators</p>
                </Link>
                <Link to="/explore/new" className="block px-3 py-2 text-sm font-semibold text-slate-900 dark:text-white hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-lg mt-2 transition">
                  ⭐ New and Noteworthy
                  <p className="text-xs font-normal text-slate-500 dark:text-slate-400 mt-1">Latest posts and fresh perspectives</p>
                </Link>
                <div className="border-t border-slate-200 dark:border-slate-700 my-2" />
                <div className="grid grid-cols-2 gap-1">
                  {CATEGORIES.map(topic => (
                    <Link 
                      key={topic} 
                      to={`/explore/topic/${topic}`}
                      className="px-2 py-1.5 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-700 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 hover:text-purple-600 transition text-center font-semibold"
                    >
                      {topic}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div className="relative" onMouseEnter={() => openDropdown('hireTalent')} onMouseLeave={closeDropdown}>
              <button className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition">Hire Talent ▾</button>
              <div className={`${openMenu === 'hireTalent' ? 'block' : 'hidden'} absolute left-0 mt-1 w-56 rounded-2xl bg-white dark:bg-slate-800 shadow-2xl border border-slate-200 dark:border-slate-700 z-40 p-3 animate-fadeIn`}>
                <Link to="/hire" className="block px-3 py-2 text-sm font-semibold text-slate-900 dark:text-white hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-lg transition">
                  💼 Hire Talent Hub
                  <p className="text-xs font-normal text-slate-500 dark:text-slate-400 mt-1">Browse all hiring options</p>
                </Link>
                <div className="border-t border-slate-200 dark:border-slate-700 my-2" />
                <Link to="/hire/brief" className="block px-3 py-2 text-sm font-semibold text-slate-900 dark:text-white hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-lg transition">
                  📝 Post a Project
                  <p className="text-xs font-normal text-slate-500 dark:text-slate-400 mt-1">Get proposals from talented creators</p>
                </Link>
                <Link to="/hire/profiles" className="block px-3 py-2 text-sm font-semibold text-slate-900 dark:text-white hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-lg mt-2 transition">
                  👥 Browse Creators
                  <p className="text-xs font-normal text-slate-500 dark:text-slate-400 mt-1">Find and contact talented professionals</p>
                </Link>
                <Link to="/hire/services" className="block px-3 py-2 text-sm font-semibold text-slate-900 dark:text-white hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-lg mt-2 transition">
                  🎯 Explore Services
                  <p className="text-xs font-normal text-slate-500 dark:text-slate-400 mt-1">Browse pre-packaged services</p>
                </Link>
                <div className="border-t border-slate-200 dark:border-slate-700 my-2" />
                <Link to="/learn/hiring" className="block px-3 py-2 text-sm text-purple-600 dark:text-purple-400 font-semibold hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-lg transition">
                  📖 Learn more about hiring
                </Link>
              </div>
            </div>
            <div className="relative" onMouseEnter={() => openDropdown('community')} onMouseLeave={closeDropdown}>
              <button className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition">Community ▾</button>
              <div className={`${openMenu === 'community' ? 'block' : 'hidden'} absolute left-0 mt-1 w-56 rounded-2xl bg-white dark:bg-slate-800 shadow-2xl border border-slate-200 dark:border-slate-700 z-40 p-3 animate-fadeIn`}>
                <Link to="/community/forums" className="block px-3 py-2 text-sm font-semibold text-slate-900 dark:text-white hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-lg transition">
                  💬 Forums
                  <p className="text-xs font-normal text-slate-500 dark:text-slate-400 mt-1">Connect and discuss inspiration</p>
                </Link>
                <Link to="/community/showcase" className="block px-3 py-2 text-sm font-semibold text-slate-900 dark:text-white hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-lg mt-2 transition">
                  🎨 Showcase
                  <p className="text-xs font-normal text-slate-500 dark:text-slate-400 mt-1">Share and discover amazing work</p>
                </Link>
                <Link to="/community/events" className="block px-3 py-2 text-sm font-semibold text-slate-900 dark:text-white hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-lg mt-2 transition">
                  🎯 Events & Challenges
                  <p className="text-xs font-normal text-slate-500 dark:text-slate-400 mt-1">Join community challenges</p>
                </Link>
                <Link to="/community/resources" className="block px-3 py-2 text-sm font-semibold text-slate-900 dark:text-white hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-lg mt-2 transition">
                  📚 Resources
                  <p className="text-xs font-normal text-slate-500 dark:text-slate-400 mt-1">Learn tips and best practices</p>
                </Link>
              </div>
            </div>
            <div className="relative" onMouseEnter={() => openDropdown('getHired')} onMouseLeave={closeDropdown}>
              <button className="px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition">Get Hired ▾</button>
              <div className={`${openMenu === 'getHired' ? 'block' : 'hidden'} absolute left-0 mt-1 w-56 rounded-2xl bg-white dark:bg-slate-800 shadow-2xl border border-slate-200 dark:border-slate-700 z-40 p-3 animate-fadeIn`}>
                <Link to="/opportunities/briefs" className="block px-3 py-2 text-sm font-semibold text-slate-900 dark:text-white hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-lg transition">
                  📋 Browse Opportunities
                  <p className="text-xs font-normal text-slate-500 dark:text-slate-400 mt-1">Discover agencies and clients</p>
                </Link>
                <Link to="/opportunities/positions" className="block px-3 py-2 text-sm font-semibold text-slate-900 dark:text-white hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-lg mt-2 transition">
                  💼 View Job Listings
                  <p className="text-xs font-normal text-slate-500 dark:text-slate-400 mt-1">Explore opportunities</p>
                </Link>
                <Link to="/profile/services" className="block px-3 py-2 text-sm font-semibold text-slate-900 dark:text-white hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-lg mt-2 transition">
                  🎁 Offer Services
                  <p className="text-xs font-normal text-slate-500 dark:text-slate-400 mt-1">Sell your services</p>
                </Link>
                <div className="border-t border-slate-200 dark:border-slate-700 my-2" />
                <Link to="/learn/getting-hired" className="block px-3 py-2 text-sm text-purple-600 dark:text-purple-400 font-semibold hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-lg transition">
                  📖 Learn more
                </Link>
              </div>
            </div>
            <Link to="/hire/profiles" className="px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition">
              👥 Creators
            </Link>
            {user && (
              <>
                <Link to="/admin" className="px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition font-semibold">Dashboard</Link>
              </>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              aria-label="Toggle dark mode"
            >
              {theme === 'dark' ? '🌙' : '☀️'}
            </button>
            {user ? (
              <>
                <NotificationsBell />
                <Link to="/create-post" className="btn-brand text-sm px-4 py-2">✨ Add Post</Link>
                <div className="relative" onMouseEnter={() => openDropdown('userMenu')} onMouseLeave={closeDropdown}>
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-purple-200 dark:border-purple-800 hover:border-purple-400 transition cursor-pointer"
                  />
                  <div className={`${openMenu === 'userMenu' ? 'block' : 'hidden'} absolute right-0 top-12 w-52 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl z-50 overflow-hidden animate-fadeIn`}>
                    <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-gradient-to-r from-purple-50 to-red-50 dark:from-purple-900/20 dark:to-red-900/20">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">{user.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">@{user.username || user.name}</p>
                    </div>
                    <Link to={`/profile/${user._id}`} className="block px-4 py-3 text-sm text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition">👤 Profile</Link>
                    <Link to="/saved" className="block px-4 py-3 text-sm text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition border-t border-slate-200 dark:border-slate-700">🔖 Saved Posts</Link>
                    <Link to="/drafts" className="block px-4 py-3 text-sm text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition border-t border-slate-200 dark:border-slate-700">📝 Drafts</Link>
                    <Link to="/messages" className="block px-4 py-3 text-sm text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition border-t border-slate-200 dark:border-slate-700">💬 Messages</Link>
                    <Link to="/analytics" className="block px-4 py-3 text-sm text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition border-t border-slate-200 dark:border-slate-700">📊 Analytics</Link>
                    <Link to="/settings" className="block px-4 py-3 text-sm text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition border-t border-slate-200 dark:border-slate-700">⚙️ Settings</Link>
                    <button onClick={handleLogout} className="block w-full text-left px-4 py-3 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition border-t border-slate-200 dark:border-slate-700 font-semibold">🚪 Logout</button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-secondary text-sm px-4 py-2">Log In</Link>
                <Link to="/register" className="btn-brand text-sm px-4 py-2">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
