import { useState } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import MobileMenu from './MobileMenu'

const AdminLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(localStorage.getItem('adminSidebarCollapsed') === 'true')
  const [mobileOpen, setMobileOpen] = useState(false)

  const toggleCollapsed = () => {
    const next = !collapsed
    setCollapsed(next)
    localStorage.setItem('adminSidebarCollapsed', next)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 text-slate-800 dark:text-slate-200">
      <Sidebar collapsed={collapsed} onToggle={toggleCollapsed} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className={`transition-all duration-300 ${collapsed ? 'pl-20' : 'pl-64'} md:pl-64`}>
        <Header onMobileMenu={() => setMobileOpen(true)} />
        <main className="p-4 md:p-6 lg:p-8 space-y-4 glass-card">{children}</main>
      </div>
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} collapsed={collapsed} onToggleCollapsed={toggleCollapsed} />
    </div>
  )
}

export default AdminLayout
