import { Link } from 'react-router-dom'

const OpportunitiesBriefsPage = () => {
  const briefs = [
    {
      id: 101,
      title: 'Brand redesign for fintech startup',
      category: 'Branding',
      budget: '$3,000 - $5,000',
      deadline: '2026-05-15',
      description: 'Full visual identity and landing page content for an early-stage fintech platform.'
    },
    {
      id: 102,
      title: 'Technical blog series on AI in healthcare',
      category: 'Writing',
      budget: '$1,500 - $2,000',
      deadline: '2026-04-28',
      description: 'Write 4 long-form articles with data-backed insights, citations, and SEO titles.'
    },
    {
      id: 103,
      title: 'Animated social ads for product launch',
      category: 'Animation',
      budget: '$2,000 - $3,200',
      deadline: '2026-05-01',
      description: 'Create 3 short 15s ads for Instagram/Reels and YouTube discovery.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900 py-12 animate-fadeInUp">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-3">📋 Browse Opportunities</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">Discover project briefs from clients looking for creators like you. Apply with your best pitch and sample work.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {briefs.map(brief => (
            <div key={brief.id} className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 animate-fadeInUp">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{brief.title}</h2>
              <p className="text-sm text-slate-500 dark:text-slate-300 mt-1 mb-3">{brief.category} • Budget: {brief.budget}</p>
              <p className="text-slate-600 dark:text-slate-400">{brief.description}</p>
              <div className="mt-4 flex justify-between items-center">
                <span className="text-xs text-slate-500 dark:text-slate-400">Deadline: {brief.deadline}</span>
                <Link to="/hire/brief" className="text-sm bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg">Submit Proposal</Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm animate-fadeInUp">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">How to get selected</h3>
          <ul className="list-disc list-inside mt-3 text-slate-600 dark:text-slate-300">
            <li>Write a clear, client-first proposal.</li>
            <li>Show portfolio links with similar projects.</li>
            <li>Confirm timeline and milestones upfront.</li>
            <li>Keep communication professional and prompt.</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default OpportunitiesBriefsPage
