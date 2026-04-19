import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

const ProfileServicesPage = () => {
  const { user } = useAuth()
  const services = [
    {
      id: 301,
      title: 'SEO blog post + research (2k words)',
      price: '$250',
      delivery: '7 days',
      description: 'High-quality, optimized blog article with keyword research and meta copy.'
    },
    {
      id: 302,
      title: 'Brand identity + style guide',
      price: '$1,200',
      delivery: '14 days',
      description: 'Logo + palette + typography + usage guidelines for consistent branding.'
    },
    {
      id: 303,
      title: 'Motion ad package (3x videos)',
      price: '$800',
      delivery: '10 days',
      description: 'Social video ads with storyboard, animation and background music.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50 dark:from-slate-950 dark:to-slate-900 py-12 animate-fadeInUp">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-3">🎁 Offer Services</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">Showcase your service packages and attract clients looking for creators.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map(service => (
            <div key={service.id} className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 p-6 animate-fadeInUp">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{service.title}</h2>
              <p className="text-sm text-slate-500 dark:text-slate-300 mt-2">{service.description}</p>
              <div className="mt-4 text-slate-700 dark:text-slate-200 font-semibold">{service.price} • {service.delivery}</div>
              <button className="mt-5 w-full bg-pink-500 hover:bg-pink-600 text-white font-medium px-4 py-2 rounded-lg">Promote this Service</button>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm text-slate-600 dark:text-slate-300 animate-fadeInUp">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">For Creators</h3>
          <ul className="list-disc list-inside mt-3">
            <li>Set clear deliverables and timelines.</li>
            <li>Showcase results with case studies and post links.</li>
            <li>Use the MAPAO messager to chat with buyers directly.</li>
          </ul>
          {!user && (
            <p className="mt-4">Login to manage your offerings and share your profile with clients. <Link to="/login" className="text-pink-500 hover:underline">Sign in</Link></p>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProfileServicesPage
