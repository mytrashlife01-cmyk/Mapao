import { Link } from 'react-router-dom'

const DomainBuilderPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 dark:from-slate-950 dark:to-indigo-900 py-12">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">🌐 Own a domain. Build a site.</h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-6">
            Upgrade your MAPAO blog with a custom domain to build trust, improve sharing, and unlock new visibility features.
          </p>

          <div className="grid gap-4 md:grid-cols-2 mb-8">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Why a custom domain?</h3>
              <ul className="list-disc list-inside text-slate-600 dark:text-slate-300 space-y-1">
                <li>Brand authority for your blog and portfolio.</li>
                <li>Better SEO and discoverability.</li>
                <li>Smart redirecting for your content.</li>
              </ul>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">What you get</h3>
              <ul className="list-disc list-inside text-slate-600 dark:text-slate-300 space-y-1">
                <li>Easy setup wizard (DNS and SSL auto-config).</li>
                <li>Custom email forwarding (you@yourdomain.com).</li>
                <li>Domain forwarding from existing links.</li>
              </ul>
            </div>
          </div>

          <div className="flex gap-3 flex-wrap">
            <Link to="/profile/services" className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg font-medium">Explore domains</Link>
            <Link to="/learn/getting-hired" className="border border-slate-300 dark:border-slate-700 px-5 py-2 rounded-lg text-slate-700 dark:text-slate-200">Learn more</Link>
          </div>

          <div className="mt-8 bg-slate-100 dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-700">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Quick starter</h3>
            <ol className="list-decimal list-inside text-slate-600 dark:text-slate-300 space-y-2">
              <li>Pick a domain name in the domain search tool.</li>
              <li>Verify ownership and connect through DNS.</li>
              <li>Enable SSL and redirect your MAPAO page.</li>
              <li>Publish under your brand domain (blog.yourname.com).</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DomainBuilderPage
