import { Link } from 'react-router-dom'

const DomainPromo = () => {
  return (
    <div className="relative overflow-hidden rounded-[32px] border border-slate-200 bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600 p-6 text-white shadow-lg shadow-indigo-600/20 dark:border-transparent dark:bg-gradient-to-br dark:from-slate-950 dark:via-indigo-950 dark:to-violet-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.12),_transparent_35%)]" />
      <div className="relative z-10">
        <p className="text-xs uppercase tracking-[0.3em] text-white/70 mb-3">Growth tools</p>
        <h3 className="text-2xl font-bold mb-3">Own a domain. Build a standout site.</h3>
        <p className="text-sm text-white/85 leading-7">Gain trust and unlock custom brand features with a professional domain plugged into your creator portfolio.</p>
        <div className="mt-5 space-y-3 text-sm text-white/80">
          <p>• Branded landing pages for your work</p>
          <p>• Faster discovery by clients and collaborators</p>
          <p>• Cleaner profile sharing with a memorable URL</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link to="/domain-builder" className="rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-indigo-700 shadow-lg shadow-white/10 transition hover:bg-slate-100">
            Explore domains
          </Link>
          <Link to="/learn/getting-hired" className="rounded-2xl border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20">
            Learn more
          </Link>
        </div>
      </div>
    </div>
  )
}

export default DomainPromo
