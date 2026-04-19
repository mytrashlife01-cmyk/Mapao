import { Link } from 'react-router-dom'

const OpportunitiesPositionsPage = () => {
  const jobs = [
    {
      id: 201,
      title: 'Senior Content Strategist (Remote)',
      company: 'Mapao Media',
      type: 'Contract',
      salary: '$70k - $95k',
      location: 'Remote',
      description: 'Lead content planning for product blogging, case studies, and creator education.'
    },
    {
      id: 202,
      title: 'UI/UX Designer (Part-time)',
      company: 'Spark Agency',
      type: 'Part-time',
      salary: '$45/hr',
      location: 'Remote/Hybrid',
      description: 'Design user flows, wireframes, and visual UI for enterprise SaaS dashboard.'
    },
    {
      id: 203,
      title: 'Motion Graphics Creator',
      company: 'NextGen Studio',
      type: 'Contract',
      salary: '$30/hr',
      location: 'Remote',
      description: 'Create 2D/3D animations for product updates and social campaigns.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 dark:from-slate-950 dark:to-slate-900 py-12 animate-fadeInUp">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-3">💼 View Job Listings</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">Explore full-time, part-time, and contract openings tailored for creators and developers.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {jobs.map(job => (
            <div key={job.id} className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 animate-fadeInUp">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{job.title}</h2>
              <p className="text-sm text-slate-500 dark:text-slate-300 mt-1">{job.company} • {job.location} • {job.type}</p>
              <p className="text-slate-600 dark:text-slate-400 mt-3">{job.description}</p>
              <div className="flex justify-between items-center mt-4">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">{job.salary}</span>
                <Link to="/profile/services" className="text-sm bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg">Apply Now</Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm animate-fadeInUp">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Job Search Tips</h3>
          <ul className="list-disc list-inside mt-3 text-slate-600 dark:text-slate-300">
            <li>Update your profile with latest portfolio and biometrics.</li>
            <li>Customize your proposal for each listing.</li>
            <li>Use direct messaging on MAPAO for quick follow-up.</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default OpportunitiesPositionsPage
