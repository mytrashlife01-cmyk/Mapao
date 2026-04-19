import { Link } from 'react-router-dom'

const LearnGettingHiredPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-cyan-50 dark:from-slate-950 dark:to-cyan-900 py-12 animate-fadeInUp">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-3">📘 Learn More About Getting Hired</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">A complete guide for creators who want to win jobs, proposals, and long-term clients on MAPAO.</p>
        </div>

        <section className="mb-8 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 p-6 animate-fadeInUp">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">1. Complete your creator profile</h2>
          <ul className="list-disc list-inside text-slate-600 dark:text-slate-300 space-y-2">
            <li>Add a professional avatar and short bio describing your strengths.</li>
            <li>Attach portfolio pieces and clear samples of completed work.</li>
            <li>Define your services, rate ranges, and delivery times.</li>
          </ul>
        </section>

        <section className="mb-8 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 p-6 animate-fadeInUp">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">2. Find opportunities smartly</h2>
          <ul className="list-disc list-inside text-slate-600 dark:text-slate-300 space-y-2">
            <li>Use <Link to="/opportunities/briefs" className="text-pink-500 hover:underline">Browse Opportunities</Link> to find briefs matching your skills.</li>
            <li>Filter by tags like Design, Writing, Animation, Branding, etc.</li>
            <li>Save interesting jobs and come back with a polished proposal.</li>
          </ul>
        </section>

        <section className="mb-8 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 p-6 animate-fadeInUp">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">3. Apply to jobs with confidence</h2>
          <ul className="list-disc list-inside text-slate-600 dark:text-slate-300 space-y-2">
            <li>Create personalized proposals for each listing.</li>
            <li>Share clear deliverables, timelines, and ready-to-start availability.</li>
            <li>Link to relevant posts and portfolio pieces instead of generic descriptions.</li>
          </ul>
        </section>

        <section className="mb-8 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 p-6 animate-fadeInUp">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">4. Build long-term client relationships</h2>
          <ul className="list-disc list-inside text-slate-600 dark:text-slate-300 space-y-2">
            <li>Communicate clearly and respond quickly to messages.</li>
            <li>Provide progress updates and ask for feedback.</li>
            <li>After successful delivery, request reviews and referrals.</li>
          </ul>
        </section>

        <div className="text-center mt-10 animate-fadeInUp">
          <Link to="/profile/services" className="inline-block bg-pink-500 hover:bg-pink-600 text-white font-semibold px-8 py-3 rounded-lg transition">Start Offering Services</Link>
        </div>
      </div>
    </div>
  )
}

export default LearnGettingHiredPage
