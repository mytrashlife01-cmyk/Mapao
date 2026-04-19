import { Link, useLocation } from 'react-router-dom'

const Footer = () => {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')

  return (
    <footer className={`bg-slate-100 text-slate-700 border-t border-slate-200 dark:bg-slate-950 dark:text-slate-300 dark:border-slate-800 ${isAdminRoute ? 'md:pl-64' : ''}`}>
      <div className="container mx-auto px-4 py-12 grid gap-10 lg:grid-cols-4">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-gradient-to-r from-purple-600 to-red-500 shadow-lg shadow-purple-500/20 text-white font-black text-lg">
            <span>MAPAO</span>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            MAPAO brings creators, brands, and opportunities together with a clean, modern space for sharing work, discovering talent, and growing your creative network.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#" className="text-xs uppercase tracking-[0.2em] text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition">Terms</a>
            <a href="#" className="text-xs uppercase tracking-[0.2em] text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition">Privacy</a>
            <a href="#" className="text-xs uppercase tracking-[0.2em] text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition">Support</a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-600 dark:text-slate-300 mb-4">Explore</h3>
          <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
            <li><Link to="/explore" className="hover:text-slate-900 dark:hover:text-white transition">Popular</Link></li>
            <li><Link to="/explore/new" className="hover:text-slate-900 dark:hover:text-white transition">New & Noteworthy</Link></li>
            <li><Link to="/explore/topic/Design" className="hover:text-slate-900 dark:hover:text-white transition">Design Stories</Link></li>
            <li><Link to="/explore/discover" className="hover:text-slate-900 dark:hover:text-white transition">Discover</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-600 dark:text-slate-300 mb-4">Community</h3>
          <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
            <li><Link to="/community/forums" className="hover:text-slate-900 dark:hover:text-white transition">Forums</Link></li>
            <li><Link to="/community/showcase" className="hover:text-slate-900 dark:hover:text-white transition">Showcase</Link></li>
            <li><Link to="/community/events" className="hover:text-slate-900 dark:hover:text-white transition">Events</Link></li>
            <li><Link to="/community/resources" className="hover:text-slate-900 dark:hover:text-white transition">Resources</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-600 dark:text-slate-300 mb-4">Get started</h3>
          <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
            <li><Link to="/create-post" className="hover:text-slate-900 dark:hover:text-white transition">Create Post</Link></li>
            <li><Link to="/hire" className="hover:text-slate-900 dark:hover:text-white transition">Hire Talent</Link></li>
            <li><Link to="/learn/hiring" className="hover:text-slate-900 dark:hover:text-white transition">Learn Hiring</Link></li>
            <li><Link to="/profile/services" className="hover:text-slate-900 dark:hover:text-white transition">Offer Services</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200 dark:border-slate-800">
        <div className="container mx-auto px-4 py-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-sm text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} MAPAO. Made for creators, collaborators, and clients.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition">Contact</a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition">Brand</a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition">Docs</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
