import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const HirePage = () => {
  const navigate = useNavigate()
  const { user } = useAuth()

  const features = [
    {
      icon: '📝',
      title: 'Post a Project',
      description: 'Get proposals from talented creators',
      subtitle: 'Tell creators what you need',
      path: '/hire/brief',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '👥',
      title: 'Browse Creators',
      description: 'Find and contact talented professionals directly',
      subtitle: 'Find your perfect match',
      path: '/hire/profiles',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: '🎁',
      title: 'Explore Services',
      description: 'Browse pre-packaged services and packages',
      subtitle: 'Ready-made solutions',
      path: '/hire/services',
      color: 'from-pink-500 to-rose-500'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900 py-12 animate-fadeInUp">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-4">💼 Hire Talent on MAPAO</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Connect with skilled creators to bring your projects to life. Find designers, developers, writers, and more.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => (
            <Link key={index} to={feature.path} className="animate-fadeInUp">
              <div className={`group bg-gradient-to-br ${feature.color} rounded-xl p-0.5 h-full cursor-pointer hover:shadow-2xl transition`}>
                <div className="bg-white dark:bg-slate-900 rounded-xl p-8 h-full flex flex-col justify-between group-hover:bg-slate-50 dark:group-hover:bg-slate-800 transition">
                  <div>
                    <div className="text-5xl mb-4">{feature.icon}</div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{feature.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{feature.description}</p>
                  </div>
                  <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold group-hover:gap-3 transition">
                    <span>{feature.subtitle}</span>
                    <span>→</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* How It Works */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-12 mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">📋 How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { num: '1', title: 'Post or Browse', desc: 'Submit a project or find creators' },
              { num: '2', title: 'Connect', desc: 'Message creators or receive proposals' },
              { num: '3', title: 'Collaborate', desc: 'Work together on your project' },
              { num: '4', title: 'Pay & Review', desc: 'Secure payment and leave feedback' }
            ].map((step, idx) => (
              <div key={idx} className="text-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.num}
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-8">
            <h3 className="text-xl font-bold text-blue-900 dark:text-blue-300 mb-3">💡 For Project Owners</h3>
            <ul className="space-y-2 text-blue-800 dark:text-blue-200">
              <li>✓ Post unlimited projects</li>
              <li>✓ Get multiple proposals</li>
              <li>✓ Choose your preferred creator</li>
              <li>✓ Secure milestone payments</li>
              <li>✓ Direct communication</li>
            </ul>
          </div>

          <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-xl p-8">
            <h3 className="text-xl font-bold text-purple-900 dark:text-purple-300 mb-3">🚀 For Creators</h3>
            <ul className="space-y-2 text-purple-800 dark:text-purple-200">
              <li>✓ Find quality projects</li>
              <li>✓ Submit proposals</li>
              <li>✓ Showcase your services</li>
              <li>✓ Build your portfolio</li>
              <li>✓ Earn secure payments</li>
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            {user ? '✨ Ready to find your perfect match?' : '✨ Want to hire creators or showcase your services?'}
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            {!user ? (
              <>
                <Link
                  to="/register"
                  className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg transition"
                >
                  Get Started
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/hire/brief"
                  className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg transition"
                >
                  Post a Project
                </Link>
                <Link
                  to="/hire/profiles"
                  className="px-8 py-3 bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold rounded-lg hover:shadow-lg transition"
                >
                  Browse Creators
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default HirePage
