import { useState, useEffect } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { CATEGORIES } from '../constants/categories'

const categoryDescriptions = {
  dashboard: 'Beautiful dashboard designs and UI interfaces',
  'landing page': 'Stunning landing pages that convert',
  'e-commerce': 'Modern e-commerce store designs',
  logo: 'Creative logo designs and branding',
  'mobile app': 'Innovative mobile application designs',
  portfolio: 'Professional portfolio showcases'
}



const ExplorePage = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const category = searchParams.get('category') || 'Popular'
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState('Popular')

  useEffect(() => {
    fetchCategoryPosts()
  }, [category])

  const fetchCategoryPosts = async () => {
    try {
      setLoading(true)
      const query = category && category !== 'Popular' ? `?category=${encodeURIComponent(category)}` : ''
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/posts${query}`)
      setPosts(response.data.posts || [])
    } catch (error) {
      console.error('Error fetching posts:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCategoryClick = (cat) => {
    navigate(`/explore?category=${encodeURIComponent(cat)}`)
  }

  return (
    <div className="w-full min-h-screen bg-white dark:bg-slate-950 animate-fadeInUp">
      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Left Sidebar */}
          <div className="hidden lg:block w-56 flex-shrink-0">
            <div className="sticky top-20">
              {/* Categories Header */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Popular</h3>
                  <button className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">
                    ▼
                  </button>
                </div>
                
                {/* Category List */}
                <div className="space-y-2 bg-slate-900/50 dark:bg-slate-900 rounded-2xl p-4">
                  <button
                    onClick={() => handleCategoryClick('Popular')}
                    className={`w-full text-left px-4 py-2.5 rounded-lg font-medium transition ${
                      category === 'Popular'
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    Popular
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => handleCategoryClick(cat)}
                      className={`w-full text-left px-4 py-2.5 rounded-lg font-medium transition ${
                        category.toLowerCase() === cat.toLowerCase()
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-300 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Filters Button */}
              <button className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-slate-700 bg-slate-900/50 dark:bg-slate-800 text-slate-200 font-semibold hover:bg-slate-800 dark:hover:bg-slate-700 transition">
                <span>⚙️</span>
                Filters
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Mobile Category Selector */}
            <div className="lg:hidden mb-6 bg-slate-100 dark:bg-slate-900 rounded-lg p-3">
              <select
                value={category}
                onChange={(e) => handleCategoryClick(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 font-medium"
              >
                <option value="Popular">Popular</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl lg:text-5xl font-black text-slate-900 dark:text-white mb-3">
                {category}
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                {categoryDescriptions[category.toLowerCase()] || 'Explore amazing work in this category'}
              </p>
            </div>

            {/* Filter Bar */}
            <div className="mb-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-wrap">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-medium bg-white dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                >
                  <option>Popular</option>
                  <option>Newest</option>
                  <option>Most Liked</option>
                  <option>Trending</option>
                </select>
                <button className="rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-medium bg-white dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition">
                  💰 Budget
                </button>
                <button className="rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2.5 text-sm font-medium bg-white dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition">
                  ⭐ Rating
                </button>
              </div>
            </div>

            {/* Posts Grid */}
            <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {loading ? (
                <div className="col-span-full text-center py-20">
                  <p className="text-2xl font-semibold text-slate-900 dark:text-white">Loading...</p>
                </div>
              ) : posts.length === 0 ? (
                <div className="col-span-full text-center py-20">
                  <p className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">No posts yet</p>
                  <p className="text-slate-600 dark:text-slate-400 mb-6">Be the first to share amazing {category} work!</p>
                  <Link to="/create-post" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-pink-500 hover:bg-pink-600 text-white font-semibold transition">
                    <span>📝</span>Create Post
                  </Link>
                </div>
              ) : (
                posts.map((post) => (
                  <Link key={post._id} to={`/post/${post._id}`} className="group animate-fadeInUp">
                    <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
                      <div className="relative overflow-hidden">
                        <img
                          src={post.featuredImage || 'https://via.placeholder.com/400x300'}
                          alt={post.title}
                          className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <span className="absolute left-3 top-3 rounded-full bg-pink-500 text-xs font-bold text-white px-3 py-1">New</span>
                      </div>
                      <div className="p-5 flex flex-col flex-1">
                        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 line-clamp-2 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition">{post.title}</h3>
                        <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 flex-1">{post.summary || post.content?.replace(/<[^>]*>/g, '').slice(0, 80) + '...'}</p>
                        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <img src={post.author?.avatar || 'https://via.placeholder.com/32'} alt="avatar" className="h-6 w-6 rounded-full border border-pink-300" />
                              <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">{post.author?.name || 'Creator'}</span>
                            </div>
                          </div>
                          <div className="mt-3 flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                            <span className="hover:text-pink-500 transition">❤️ {post.likes?.length || 0}</span>
                            <span className="hover:text-pink-500 transition">👁️ {post.viewCount || post.views?.length || 0}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ExplorePage
