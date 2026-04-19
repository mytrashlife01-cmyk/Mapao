import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const ForumsPage = () => {
  const { user } = useAuth()
  const [selectedCategory, setSelectedCategory] = useState('general')

  const categories = [
    { id: 'general', name: '💬 General Discussion', color: 'bg-blue-500' },
    { id: 'design', name: '🎨 Design & Inspiration', color: 'bg-purple-500' },
    { id: 'writing', name: '✍️ Writing & Storytelling', color: 'bg-green-500' },
    { id: 'tech', name: '💻 Tech & Development', color: 'bg-orange-500' },
    { id: 'tips', name: '💡 Tips & Tricks', color: 'bg-pink-500' },
    { id: 'feedback', name: '👂 Feedback & Suggestions', color: 'bg-indigo-500' }
  ]

  const discussions = {
    general: [
      {
        id: 1,
        title: 'Welcome to MAPAO Community Forums!',
        author: 'MAPAO Team',
        avatar: '🎉',
        replies: 24,
        views: 1203,
        lastActive: '2 hours ago',
        pinned: true
      },
      {
        id: 2,
        title: 'Share your biggest project wins here',
        author: 'Sarah Chen',
        avatar: '🚀',
        replies: 156,
        views: 4521,
        lastActive: '30 minutes ago'
      },
      {
        id: 3,
        title: 'Tips for getting your first client on MAPAO',
        author: 'Marcus Johnson',
        avatar: '💼',
        replies: 89,
        views: 2845,
        lastActive: '1 hour ago'
      }
    ],
    design: [
      {
        id: 4,
        title: 'What design trends are you seeing in 2024?',
        author: 'Priya Patel',
        avatar: '🎨',
        replies: 72,
        views: 3210,
        lastActive: '45 minutes ago'
      },
      {
        id: 5,
        title: 'Portfolio feedback thread - Drop your links!',
        author: 'Alex Rivera',
        avatar: '🖼️',
        replies: 234,
        views: 8923,
        lastActive: '10 minutes ago'
      },
      {
        id: 6,
        title: 'Color psychology in brand design',
        author: 'Emma Wilson',
        avatar: '🌈',
        replies: 45,
        views: 1856,
        lastActive: '3 hours ago'
      }
    ],
    writing: [
      {
        id: 7,
        title: 'Writing prompts for content creators',
        author: 'Jordan Lee',
        avatar: '📚',
        replies: 98,
        views: 4123,
        lastActive: '2 hours ago'
      },
      {
        id: 8,
        title: 'How to write headlines that convert',
        author: 'Nicole Brown',
        avatar: '✨',
        replies: 156,
        views: 6234,
        lastActive: '30 minutes ago'
      }
    ],
    tech: [
      {
        id: 9,
        title: 'Best tools for developers in 2024',
        author: 'David Kim',
        avatar: '⚙️',
        replies: 201,
        views: 9876,
        lastActive: '5 minutes ago'
      },
      {
        id: 10,
        title: 'What programming language should I learn?',
        author: 'Lisa Zhang',
        avatar: '💻',
        replies: 145,
        views: 5432,
        lastActive: '1 hour ago'
      }
    ],
    tips: [
      {
        id: 11,
        title: 'Time management techniques that actually work',
        author: 'Tom Davis',
        avatar: '⏰',
        replies: 87,
        views: 3456,
        lastActive: '2 hours ago'
      },
      {
        id: 12,
        title: 'Growing your audience on MAPAO - Strategies that work',
        author: 'Sophie Martin',
        avatar: '📈',
        replies: 234,
        views: 10234,
        lastActive: '15 minutes ago'
      }
    ],
    feedback: [
      {
        id: 13,
        title: 'Feature requests for MAPAO platform',
        author: 'Admin Team',
        avatar: '🎯',
        replies: 342,
        views: 12456,
        lastActive: '1 hour ago',
        pinned: true
      },
      {
        id: 14,
        title: 'Bugs and issues - Report here',
        author: 'Support Team',
        avatar: '🐛',
        replies: 89,
        views: 4567,
        lastActive: '30 minutes ago',
        pinned: true
      }
    ]
  }

  const currentDiscussions = discussions[selectedCategory] || []

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-950 dark:to-slate-900 py-12 animate-fadeInUp">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">💬 Community Forums</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">Connect with creators and discuss inspiration, ideas, and growth strategies</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Categories */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-4 sticky top-20">
              <h3 className="font-bold text-slate-900 dark:text-white mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg font-medium transition ${
                      selectedCategory === cat.id
                        ? `${cat.color} text-white`
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              {user ? (
                <button className="w-full mt-6 bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 rounded-lg transition">
                  ➕ New Discussion
                </button>
              ) : (
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-6 text-center">
                  <Link to="/login" className="text-pink-500 hover:underline">Sign in</Link> to post
                </p>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="space-y-4">
              {currentDiscussions.map(discussion => (
                <div
                  key={discussion.id}
                  className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-5 hover:shadow-md transition cursor-pointer group animate-fadeInUp"
                >
                  <div className="flex gap-4">
                    <div className="text-3xl">{discussion.avatar}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            {discussion.pinned && (
                              <span className="text-xs bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 px-2 py-1 rounded">
                                📌 Pinned
                              </span>
                            )}
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-pink-500 transition truncate">
                              {discussion.title}
                            </h3>
                          </div>
                          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">by {discussion.author}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-6 mt-4 text-sm text-slate-600 dark:text-slate-400">
                        <span className="flex items-center gap-1">
                          💬 {discussion.replies} replies
                        </span>
                        <span className="flex items-center gap-1">
                          👁️ {discussion.views} views
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-500">
                          {discussion.lastActive}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {currentDiscussions.length === 0 && (
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-12 text-center">
                  <p className="text-slate-600 dark:text-slate-400">No discussions yet in this category</p>
                  {user && (
                    <button className="mt-4 bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 px-6 rounded-lg transition">
                      Start the conversation
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-900 dark:to-blue-950 rounded-xl p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-3">Join the Conversation</h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Share your ideas, ask questions, and grow together with thousands of creators on MAPAO
          </p>
          {!user && (
            <Link
              to="/register"
              className="inline-block bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition"
            >
              Get Started Today
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default ForumsPage
