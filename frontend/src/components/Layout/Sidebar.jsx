import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const MENU_ITEMS = [
  { label: 'Dashboard', to: '/admin', icon: '🏠' },
  { label: 'Posts', to: '/admin/posts', icon: '📝' },
  { label: 'Media', to: '/admin/media', icon: '🖼️' },
  { label: 'Comments', to: '/admin/comments', icon: '💬' },
  { label: 'Users', to: '/admin/users', icon: '👥', admin: true },
  { label: 'Settings', to: '/admin/settings', icon: '⚙️', admin: true }
]

const Sidebar = ({ collapsed, onToggle, mobileOpen, onClose }) => {
  const { user } = useAuth()

  return (
    <aside className={`fixed top-0 left-0 z-30 h-full bg-slate-900 text-white transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'} ${mobileOpen ? 'block' : 'hidden'} md:block`}>
      <div className="flex items-center justify-between p-4 border-b border-slate-800">
        {!collapsed ? <h1 className="text-lg font-bold">MyBlog Admin</h1> : <span className="text-lg font-bold">MB</span>}
        <button onClick={onToggle} className="text-slate-300 hover:text-white md:hidden">✕</button>
      </div>
      <nav className="overflow-y-auto h-[calc(100%-116px)]">
        {MENU_ITEMS.filter(item => !item.admin || (item.admin && user?.isAdmin)).map((item) => {
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `flex items-center gap-3 px-4 py-3 hover:bg-slate-800 ${isActive ? 'bg-slate-800' : ''}`}
              end
              onClick={onClose}
            >
              <span>{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
            </NavLink>
          )
        })}
      </nav>
      <div className="absolute bottom-0 w-full border-t border-slate-800 p-4">
        <button onClick={onToggle} className="flex items-center gap-2 text-sm text-slate-300 hover:text-white">
          <span>⬅️</span>{!collapsed && 'Collapse'}
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
