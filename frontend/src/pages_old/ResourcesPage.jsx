import { useState } from 'react'
import { Link } from 'react-router-dom'

const ResourcesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [expandedId, setExpandedId] = useState(null)

  const categories = [
    { id: 'all', name: '📚 All Resources' },
    { id: 'guide', name: '📖 Guides' },
    { id: 'tool', name: '🛠️ Tools' },
    { id: 'template', name: '📋 Templates' },
    { id: 'tip', name: '💡 Tips & Tricks' }
  ]

  const resources = [
    {
      id: 1,
      type: 'guide',
      title: 'Complete Guide to Building Your Creator Brand',
      icon: '📖',
      description: 'Step-by-step guide to establishing a strong personal brand that attracts clients and collaborators',
      author: 'Sarah Chen',
      readTime: '15 min read',
      rating: 4.8,
      views: 12543,
      content: [
        'Define your unique value proposition',
        'Create a compelling brand story',
        'Design your visual identity',
        'Build your portfolio',
        'Market your personal brand'
      ]
    },
    {
      id: 2,
      type: 'tool',
      title: 'Content Calendar Template (Google Sheets)',
      icon: '📅',
      description: 'Free, customizable content calendar for planning your posts across MAPAO and social media',
      author: 'Marcus Johnson',
      downloads: 3456,
      rating: 4.9,
      tags: ['Free', 'Google Sheets', 'Customizable'],
      content: 'Use this template to plan: Post type, Content topic, Publish date, Call-to-action, Metrics to track'
    },
    {
      id: 3,
      type: 'tip',
      title: '10 Tips for Engaging Your Audience',
      icon: '💡',
      description: 'Quick tips to increase engagement and build a loyal community around your content',
      author: 'Emma Wilson',
      readTime: '5 min read',
      rating: 4.7,
      views: 8923,
      tips: [
        'Ask questions to encourage comments',
        'Respond to every comment',
        'Use consistent posting schedule',
        'Create shareable content',
        'Engage with other creators\' work',
        'Use storytelling techniques',
        'Add CTAs to your posts',
        'Go live occasionally',
        'Run contests and challenges',
        'Share behind-the-scenes content'
      ]
    },
    {
      id: 4,
      type: 'guide',
      title: 'Pricing Your Services as a Creator',
      icon: '💰',
      description: 'Learn how to calculate your rates, package services, and communicate pricing to clients',
      author: 'Priya Patel',
      readTime: '12 min read',
      rating: 4.6,
      views: 9234,
      content: [
        'Calculate your hourly rate',
        'Factor in experience and expertise',
        'Research market rates',
        'Create service packages',
        'Communicate value, not price',
        'Negotiate professionally'
      ]
    },
    {
      id: 5,
      type: 'template',
      title: 'Project Proposal Template',
      icon: '📝',
      description: 'Professional template for submitting project proposals on MAPAO',
      author: 'David Kim',
      downloads: 5678,
      rating: 4.9,
      tags: ['Free', 'Word/Google Docs', 'Editable'],
      content: 'Sections included: Introduction, About You/Company, Proposed Solution, Timeline, Pricing, Contact'
    },
    {
      id: 6,
      type: 'guide',
      title: 'Social Media Strategy for Creators',
      icon: 'Strateg',
      description: 'Comprehensive guide to building a social media presence that drives traffic to your work',
      author: 'Lisa Zhang',
      readTime: '20 min read',
      rating: 4.8,
      views: 11234,
      content: [
        'Choose the right platforms',
        'Create platform-specific content',
        'Build consistency across channels',
        'Use hashtags effectively',
        'Collaborate with other creators',
        'Analyze your performance',
        'Adapt and improve'
      ]
    },
    {
      id: 7,
      type: 'tool',
      title: 'Portfolio Website Checklist',
      icon: '✅',
      description: 'Ensure your portfolio website has all the elements needed to impress clients',
      author: 'Alex Rivera',
      downloads: 2341,
      rating: 4.7,
      tags: ['Free', 'Checklist', 'PDF Download'],
      content: 'Check: Professional photo, Clear about/bio, Portfolio showcase, Testimonials, Contact form, Social links'
    },
    {
      id: 8,
      type: 'tip',
      title: 'Time Management for Freelancers',
      icon: '⏰',
      description: 'Proven strategies to manage multiple projects and maintain work-life balance',
      author: 'Sophie Martin',
      readTime: '8 min read',
      rating: 4.6,
      views: 6543,
      tips: [
        'Set clear working hours',
        'Use time-blocking',
        'Break projects into milestones',
        'Use productivity tools',
        'Take regular breaks',
        'Delegate when possible',
        'Set boundaries with clients',
        'Review and adjust processes'
      ]
    }
  ]

  const filtered = selectedCategory === 'all' ? resources : resources.filter(r => r.type === selectedCategory)

  const getTypeColor = (type) => {
    switch (type) {
      case 'guide':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
      case 'tool':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
      case 'template':
        return 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400'
      case 'tip':
        return 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
      default:
        return 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
    }
  }

  const getTypeText = (type) => {
    switch (type) {
      case 'guide':
        return '📖 Guide'
      case 'tool':
        return '🛠️ Tool'
      case 'template':
        return '📋 Template'
      case 'tip':
        return '💡 Tips'
      default:
        return type
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50 dark:from-slate-950 dark:to-slate-900 py-12 animate-fadeInUp">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">📚 Resources & Learning</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Learn tips, tools, best practices, and strategies to grow your creative career
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 text-center">
            <div className="text-3xl mb-2">📚</div>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">156+</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Resources Available</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 text-center">
            <div className="text-3xl mb-2">👨‍🏫</div>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">89</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Expert Contributors</p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 text-center">
            <div className="text-3xl mb-2">⭐</div>
            <p className="text-3xl font-bold text-slate-900 dark:text-white">4.8</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Average Rating</p>
          </div>
        </div>

        {/* Filter */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full font-medium transition ${
                selectedCategory === cat.id
                  ? 'bg-green-500 text-white shadow-lg'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-green-500'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Resources Grid */}
        <div className="space-y-4 mb-12">
          {filtered.map(resource => (
            <div
              key={resource.id}
              className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg hover:border-green-300 dark:hover:border-green-500 transition animate-fadeInUp"
            >
              <div
                className="p-6 cursor-pointer"
                onClick={() => setExpandedId(expandedId === resource.id ? null : resource.id)}
              >
                <div className="flex gap-4">
                  <div className="text-4xl flex-shrink-0">{resource.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-2">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getTypeColor(resource.type)}`}>
                        {getTypeText(resource.type)}
                      </span>
                      <span className="text-sm text-slate-600 dark:text-slate-400">
                        by {resource.author}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-green-500 transition">
                      {resource.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-3">{resource.description}</p>

                    <div className="flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-400">
                      {resource.readTime && (
                        <span>⏱️ {resource.readTime}</span>
                      )}
                      {resource.downloads && (
                        <span>⬇️ {resource.downloads.toLocaleString()} downloads</span>
                      )}
                      {resource.views && (
                        <span>👁️ {resource.views.toLocaleString()} views</span>
                      )}
                      <span>⭐ {resource.rating} rating</span>
                    </div>

                    {resource.tags && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {resource.tags.map((tag, idx) => (
                          <span key={idx} className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-1 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex-shrink-0 text-2xl text-slate-400">
                    {expandedId === resource.id ? '▲' : '▼'}
                  </div>
                </div>
              </div>

              {/* Expanded Content */}
              {expandedId === resource.id && (
                <div className="border-t border-slate-200 dark:border-slate-700 px-6 py-4 bg-slate-50 dark:bg-slate-900/50">
                  {resource.content && (
                    <div className="mb-4">
                      <h4 className="font-bold text-slate-900 dark:text-white mb-3">What you'll learn:</h4>
                      <ul className="space-y-2">
                        {resource.content.map((item, idx) => (
                          <li key={idx} className="flex gap-2 text-slate-700 dark:text-slate-300">
                            <span>✓</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {resource.tips && (
                    <div className="mb-4">
                      <h4 className="font-bold text-slate-900 dark:text-white mb-3">Quick Tips:</h4>
                      <ul className="grid grid-cols-2 gap-2">
                        {resource.tips.map((tip, idx) => (
                          <li key={idx} className="flex gap-2 text-slate-700 dark:text-slate-300">
                            <span>✓</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex gap-2 flex-wrap">
                    <button className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2 rounded-lg transition">
                      {resource.type === 'tool' || resource.type === 'template' ? '⬇️ Download' : '👁️ View Full Resource'}
                    </button>
                    <button className="bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-600 font-medium px-4 py-2 rounded-lg transition">
                      💾 Save
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contribute Section */}
        <div className="bg-gradient-to-r from-green-600 to-teal-600 dark:from-green-900 dark:to-teal-900 rounded-xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Share Your Knowledge</h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Have valuable tips, tools, or templates? Contribute to our resource library and help other creators succeed
          </p>
          <button className="bg-white text-green-600 font-bold px-8 py-3 rounded-lg hover:bg-slate-100 transition">
            Submit a Resource
          </button>
        </div>

        {/* Additional Learning Paths */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">🎓 Learning Paths</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">🚀 Get Started as a Creator</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">Perfect for beginners</p>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 mb-4">
                <li>✓ Setting up your profile</li>
                <li>✓ Creating your first post</li>
                <li>✓ Building your audience</li>
              </ul>
              <button className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-lg transition">
                Start Learning
              </button>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">💼 Grow Your Business</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">For business owners</p>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 mb-4">
                <li>✓ Pricing strategies</li>
                <li>✓ Finding clients</li>
                <li>✓ Managing projects</li>
              </ul>
              <button className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-lg transition">
                Start Learning
              </button>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">🌟 Master Your Craft</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">For advanced creators</p>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 mb-4">
                <li>✓ Advanced techniques</li>
                <li>✓ Personal branding</li>
                <li>✓ Monetization tips</li>
              </ul>
              <button className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-lg transition">
                Start Learning
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResourcesPage
