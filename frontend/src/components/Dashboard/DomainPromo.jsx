import { Link } from 'react-router-dom'

const DomainPromo = () => {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-slate-800">
      <h3 className="text-xl font-bold mb-2">Own a domain. Build a site.</h3>
      <p className="text-slate-600 dark:text-slate-300 mb-4">Gain trust and unlock features with a custom domain for your blog.</p>
      <div className="flex flex-wrap gap-2">
        <Link to="/domain-builder" className="rounded-lg bg-indigo-600 px-4 py-2 text-white">Explore domains</Link>
        <Link to="/learn/getting-hired" className="rounded-lg border border-slate-300 px-4 py-2 dark:border-slate-700">Learn more</Link>
      </div>
    </div>
  )
}

export default DomainPromo
