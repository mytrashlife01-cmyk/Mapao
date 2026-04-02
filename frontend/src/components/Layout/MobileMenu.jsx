import Sidebar from './Sidebar'

const MobileMenu = ({ open, onClose, collapsed, onToggleCollapsed }) => {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-40 flex md:hidden">
      <div className="fixed inset-0 bg-black opacity-40" onClick={onClose}></div>
      <div className="relative w-64 bg-slate-900 text-white">
        <Sidebar collapsed={collapsed} onToggle={onToggleCollapsed} mobileOpen={open} onClose={onClose} />
      </div>
    </div>
  )
}

export default MobileMenu
