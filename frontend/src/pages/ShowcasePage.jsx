import { useState } from 'react'
import { Link } from 'react-router-dom'

const ShowcasePage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [hoveredId, setHoveredId] = useState(null)

  const categories = [
    { id: 'all', name: '🎨 All Work' },
    { id: 'design', name: '✨ Design' },
    { id: 'writing', name: '📝 Writing' },
    { id: 'animation', name: '🎬 Animation' },
    { id: 'photography', name: '📸 Photography' },
    { id: 'branding', name: '🏷️ Branding' }
  ]

  const showcases = [
    {
      id: 1,
      title: 'Minimalist Brand Identity System',
      creator: 'Priya Patel',
      category: 'design',
      image: '🎨',
      views: 2345,
      likes: 567,
      saves: 234,
      featured: true,
      description: 'Complete brand identity design including logo, color palette, and typography guidelines'
    },
    {
      id: 2,
      title: 'The Art of Storytelling: A Writer\'s Guide',
      creator: 'Jordan Lee',
      category: 'writing',
      image: '📚',
      views: 3456,
      likes: 789,
      saves: 456,
      featured: true,
      description: 'In-depth article on narrative techniques and story structure for modern writers'
    },
    {
      id: 3,
      title: 'Motion Graphics - Product Explainer',
      creator: 'Alex Rivera',
      category: 'animation',
      image: '🎬',
      views: 1876,
      likes: 345,
      saves: 123,
      description: '60-second 3D product animation with smooth transitions and visual effects'
    },
    {
      id: 4,
      title: 'Urban Landscape Photography Series',
      creator: 'Emma Wilson',
      category: 'photography',
      image: '🏙️',
      views: 4231,
      likes: 892,
      saves: 567,
      description: 'Collection of architectural and street photography from major cities'
    },
    {
      id: 5,
      title: 'Tech Startup Branding Package',
      creator: 'Marcus Johnson',
      category: 'branding',
      image: '🚀',
      views: 2123,
      likes: 456,
      saves: 234,
      description: 'Complete visual identity for a AI startup including brand guide and assets'
    },
    {
      id: 6,
      title: 'Content Strategy Framework',
      creator: 'Sophie Martin',
      category: 'writing',
      image: '📊',
      views: 1654,
      likes: 312,
      saves: 145,
      description: 'Strategic approach to planning and executing social media content'
    },
    {
      id: 7,
      title: 'Typography Exploration: Sans Serifs',
      creator: 'David Kim',
      category: 'design',
      image: '✍️',
      views: 987,
      likes: 234,
      saves: 89,
      description: 'Deep dive into typeface selection and pairing for web and print'
    },
    {
      id: 8,
      title: 'Animated Data Visualization',
      creator: 'Lisa Zhang',
      category: 'animation',
      image: '📈',
      views: 2341,
      likes: 567,
      saves: 289,
      description: 'Interactive charts and graphs with smooth animations for presentations'
    }
  ]

  const filtered =
    selectedCategory === 'all'
      ? showcases
      : showcases.filter(item => item.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 dark:from-slate-950 dark:to-slate-900 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">🎨 Community Showcase</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Discover amazing creative work from talented creators across MAPAO
          </p>
        </div>

        {/* Featured Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">⭐ Featured This Week</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {showcases
              .filter(item => item.featured)
              .map(item => (
                <div
                  key={item.id}
                  className="group relative bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
                >
                  <div className="aspect-video bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center relative overflow-hidden">
                    <div className="text-6xl group-hover:scale-110 transition-transform">{item.image}</div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all" />
                  </div>
                  <div className="p-6">
                    <span className="inline-block bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                      ✨ Featured
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-pink-500 transition">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-3">{item.description}</p>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">by {item.creator}</p>
                    <div className="flex gap-4 mt-4 text-xs text-slate-500 dark:text-slate-400">
                      <span>👁️ {item.views}</span>
                      <span>❤️ {item.likes}</span>
                      <span>💾 {item.saves}</span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Categories Filter */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full font-medium transition ${
                selectedCategory === cat.id
                  ? 'bg-pink-500 text-white shadow-lg'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-pink-500 dark:hover:border-pink-500'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {filtered.map(item => (
            <div
              key={item.id}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer"
            >
              <div className="aspect-square bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center relative overflow-hidden">
                <div className={`text-5xl transition-transform ${hoveredId === item.id ? 'scale-110' : ''}`}>
                  {item.image}
                </div>
                {hoveredId === item.id && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <button className="bg-white text-slate-900 font-semibold px-6 py-2 rounded-lg hover:bg-slate-100 transition">
                      View Work
                    </button>
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-slate-900 dark:text-white text-sm line-clamp-2 group-hover:text-pink-500 transition">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">by {item.creator}</p>
                <div className="flex gap-3 mt-3 text-xs text-slate-600 dark:text-slate-400">
                  <span>👁️ {item.views}</span>
                  <span>❤️ {item.likes}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-900 dark:to-pink-900 rounded-xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Showcase Your Work?</h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Share your projects and get discovered by thousands of creators and clients on MAPAO
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/create-post"
              className="bg-white text-purple-600 font-bold px-8 py-3 rounded-lg hover:bg-slate-100 transition"
            >
              Share Your Work
            </Link>
            <button className="border-2 border-white text-white font-bold px-8 py-3 rounded-lg hover:bg-white/10 transition">
              Learn How to Showcase
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShowcasePage
