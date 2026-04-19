import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const EventsPage = () => {
  const { user } = useAuth()
  const [selectedType, setSelectedType] = useState('all')

  const eventTypes = [
    { id: 'all', name: '🎯 All Events' },
    { id: 'challenge', name: '🏆 Challenges' },
    { id: 'webinar', name: '📹 Webinars' },
    { id: 'meetup', name: '👥 Meetups' },
    { id: 'workshop', name: '🎓 Workshops' }
  ]

  const events = [
    {
      id: 1,
      title: '30-Day Design Challenge',
      type: 'challenge',
      icon: '🎨',
      date: '2024-04-15',
      endDate: '2024-05-15',
      participants: 2341,
      description: 'Create a design piece every day for 30 days and showcase your progression',
      prize: '$500 + Featured on MAPAO',
      status: 'active'
    },
    {
      id: 2,
      title: 'Content Creation Masterclass',
      type: 'webinar',
      icon: '📹',
      date: '2024-04-10',
      time: '2:00 PM EST',
      participants: 1205,
      description: 'Learn content strategy, filming techniques, and editing tips from industry experts',
      speakers: 'Sarah Chen, Marcus Johnson, Priya Patel',
      status: 'upcoming'
    },
    {
      id: 3,
      title: 'MAPAO Creators Meetup - New York',
      type: 'meetup',
      icon: '🗽',
      date: '2024-04-20',
      location: 'New York, NY',
      participants: 342,
      description: 'Network with fellow creators, share experiences, and collaborate on projects',
      price: 'Free',
      status: 'upcoming'
    },
    {
      id: 4,
      title: 'Web Design for Beginners',
      type: 'workshop',
      icon: '🌐',
      date: '2024-04-18',
      duration: '6 weeks',
      participants: 856,
      description: 'Master the fundamentals of web design: layout, color, typography, and UX principles',
      instructor: 'David Kim',
      price: '$99',
      status: 'active'
    },
    {
      id: 5,
      title: 'Creative Writing Sprint',
      type: 'challenge',
      icon: '✍️',
      date: '2024-05-01',
      endDate: '2024-05-31',
      participants: 1876,
      description: 'Write a short story (500-2000 words) on any topic and compete for recognition',
      prize: 'Featured + Reader\'s Choice Award',
      status: 'upcoming'
    },
    {
      id: 6,
      title: 'Branding Deep Dive',
      type: 'webinar',
      icon: '🏷️',
      date: '2024-04-25',
      time: '3:30 PM EST',
      participants: 654,
      description: 'Explore brand strategy, identity design, and creating cohesive visual systems',
      speakers: 'Emma Wilson, Alex Rivera',
      status: 'upcoming'
    },
    {
      id: 7,
      title: 'MAPAO Creator Summit 2024',
      type: 'meetup',
      icon: '🌟',
      date: '2024-06-15',
      location: 'Virtual + Los Angeles',
      participants: 5234,
      description: 'Annual gathering of top creators with keynotes, panels, networking, and workshops',
      price: '$199 (Early Bird: $149)',
      status: 'registration'
    },
    {
      id: 8,
      title: 'Photography Fundamentals',
      type: 'workshop',
      icon: '📸',
      date: '2024-04-22',
      duration: '4 weeks',
      participants: 432,
      description: 'Learn composition, lighting, editing, and storytelling through photography',
      instructor: 'Lisa Zhang',
      price: '$79',
      status: 'active'
    }
  ]

  const filtered = selectedType === 'all' ? events : events.filter(e => e.type === selectedType)

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
      case 'upcoming':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
      case 'registration':
        return 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400'
      default:
        return 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'active':
        return '🔴 Active Now'
      case 'upcoming':
        return '⏰ Coming Soon'
      case 'registration':
        return '📝 Register Now'
      default:
        return status
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-pink-50 dark:from-slate-950 dark:to-slate-900 py-12 animate-fadeInUp">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">🎯 Events & Challenges</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Join community challenges, attend webinars, workshops, and network with fellow creators
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 text-center">
            <div className="text-3xl mb-2">🏆</div>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">12</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Active Challenges</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 text-center">
            <div className="text-3xl mb-2">📹</div>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">24</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Upcoming Webinars</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 text-center">
            <div className="text-3xl mb-2">👥</div>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">156K</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Total Participants</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 text-center">
            <div className="text-3xl mb-2">🎁</div>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">$50K+</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Total Prizes</p>
          </div>
        </div>

        {/* Filter */}
        <div className="mb-8 flex flex-wrap gap-2">
          {eventTypes.map(type => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`px-4 py-2 rounded-full font-medium transition ${
                selectedType === type.id
                  ? 'bg-pink-500 text-white shadow-lg'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-pink-500'
              }`}
            >
              {type.name}
            </button>
          ))}
        </div>

        {/* Events List */}
        <div className="space-y-4 mb-12">
          {filtered.map(event => (
            <div
              key={event.id}
              className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 hover:shadow-lg hover:border-pink-300 dark:hover:border-pink-500 transition group cursor-pointer animate-fadeInUp"
            >
              <div className="flex gap-6">
                <div className="text-5xl flex-shrink-0">{event.icon}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 flex-wrap mb-2">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-pink-500 transition">
                          {event.title}
                        </h3>
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getStatusColor(event.status)}`}>
                          {getStatusText(event.status)}
                        </span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 mb-3">{event.description}</p>

                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm mb-3">
                        {event.date && (
                          <div className="text-slate-700 dark:text-slate-300">
                            📅 {new Date(event.date).toLocaleDateString()}
                            {event.endDate && ` - ${new Date(event.endDate).toLocaleDateString()}`}
                            {event.time && ` at ${event.time}`}
                            {event.duration && ` (${event.duration})`}
                          </div>
                        )}
                        {event.location && (
                          <div className="text-slate-700 dark:text-slate-300">
                            📍 {event.location}
                          </div>
                        )}
                        {event.speakers && (
                          <div className="text-slate-700 dark:text-slate-300">
                            👤 {event.speakers}
                          </div>
                        )}
                        {event.instructor && (
                          <div className="text-slate-700 dark:text-slate-300">
                            🎓 {event.instructor}
                          </div>
                        )}
                        {event.prize && (
                          <div className="text-slate-700 dark:text-slate-300">
                            🎁 {event.prize}
                          </div>
                        )}
                        {event.price && (
                          <div className="text-slate-700 dark:text-slate-300">
                            💰 {event.price}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                        <span>👥 {event.participants.toLocaleString()} registered</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2">
                    {user ? (
                      <>
                        <button className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-6 py-2 rounded-lg transition">
                          {event.type === 'challenge' ? '🚀 Join Challenge' : '📝 Register'}
                        </button>
                        <button className="bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-600 font-medium px-4 py-2 rounded-lg transition">
                          💾 Save
                        </button>
                      </>
                    ) : (
                      <Link
                        to="/login"
                        className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-6 py-2 rounded-lg transition inline-block"
                      >
                        Sign in to {event.type === 'challenge' ? 'join' : 'register'}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Create Event CTA */}
        <div className="bg-gradient-to-r from-pink-600 to-orange-600 dark:from-pink-900 dark:to-orange-900 rounded-xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Organizing an Event?</h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Host your own challenge, webinar, or workshop to grow your audience and help the MAPAO community
          </p>
          {user && (
            <button className="bg-white text-pink-600 font-bold px-8 py-3 rounded-lg hover:bg-slate-100 transition">
              Create an Event
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default EventsPage
