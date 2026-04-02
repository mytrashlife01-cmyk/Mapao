import { Link } from 'react-router-dom'

const QuickLinks = () => {
  const links = [
    { label: 'Write blog post', to: '/create-post' },
    { label: 'Promote with Blaze', to: '/admin/feedback' },
    { label: 'Manage comments', to: '/admin/comments' },
    { label: 'Media library', to: '/admin/media' }
  ]

  return (
    <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-slate-800">
      <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
      <div className="grid grid-cols-2 gap-3">
        {links.map((link) => (
          <Link key={link.to} to={link.to} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700">
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  )
}

export default QuickLinks
