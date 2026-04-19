import { Link } from 'react-router-dom'

const QuickLinks = () => {
  const links = [
    { label: 'Write blog post', to: '/create-post' },
    { label: 'Promote with Blaze', to: '/admin/feedback' },
    { label: 'Manage comments', to: '/admin/comments' },
    { label: 'Media library', to: '/admin/media' }
  ]

  return (
    <div className="rounded-[32px] border border-slate-200 bg-gradient-to-br from-slate-50 via-slate-100 to-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400 mb-2">Fast actions</p>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Quick Links</h3>
        </div>
        <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-900 dark:text-indigo-200">Ready now</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-sm transition hover:border-indigo-400 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:bg-slate-800"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  )
}

export default QuickLinks
