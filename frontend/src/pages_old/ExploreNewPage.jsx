import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import PostCard from '../components/PostCard'
import { CATEGORIES } from '../constants/categories'

const ExploreNewPage = () => {
  const navigate = useNavigate()
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const token = localStorage.getItem('token') || sessionStorage.getItem('token')

  useEffect(() => {
    fetchNewestPosts()
  }, [])

  const fetchNewestPosts = async () => {
    try {
      setLoading(true)
      // Fetch all posts and sort by newest first
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/posts`,
        token ? { headers: { Authorization: `Bearer ${token}` } } : {}
      )
      
      // Sort by creation date (newest first)
      const sorted = (response.data.posts || []).sort((a, b) => {
        return new Date(b.createdAt) - new Date(a.createdAt)
      })
      
      // Get only posts from the last 7 days
      const now = new Date()
      const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
      const recentPosts = sorted.filter(post => new Date(post.createdAt) > oneWeekAgo)
      
      setPosts(recentPosts)
    } catch (error) {
      console.error('Error fetching newest posts:', error)
      setPosts([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900 animate-fadeInUp">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-500/20 via-cyan-500/20 to-teal-500/20 backdrop-blur-sm border-b border-blue-200/50 dark:border-blue-900/30 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-12">
          <button 
            onClick={() => navigate('/explore')}
            className="inline-flex items-center gap-2 text-pink-600 dark:text-pink-400 hover:text-pink-700 dark:hover:text-pink-300 mb-6 transition"
          >
            ← Back to Explore
          </button>
          <div className="flex items-center gap-4">
            <div className="text-6xl animate-pulse">⭐</div>
            <div>
              <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-2">
                New and Noteworthy
              </h1>
              <p className="text-slate-600 dark:text-slate-300 text-lg">
                Latest posts and fresh perspectives from our community
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-12">
        {loading ? (
          <div className="flex flex-col justify-center items-center py-32">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 dark:border-blue-900 border-t-blue-500"></div>
            <p className="mt-4 text-slate-600 dark:text-slate-400">Discovering fresh content...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="flex flex-col justify-center items-center py-32 px-4">
            <div className="text-8xl mb-4">🌱</div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">No recent posts yet</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 text-center max-w-md">
              Be among the first to share your latest creations!
            </p>
            <button 
              onClick={() => navigate('/create-post')}
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full font-semibold hover:shadow-lg transition transform hover:scale-105"
            >
              ✍️ Create a Post
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-1 w-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"></div>
                <p className="text-slate-600 dark:text-slate-400 font-semibold">
                  {selectedCategory === 'all'
                    ? `${posts.length} New Post${posts.length !== 1 ? 's' : ''}`
                    : `${posts.filter(p => p.category === selectedCategory).length} New ${selectedCategory} Post${posts.filter(p => p.category === selectedCategory).length !== 1 ? 's' : ''}`}
                </p>
              </div>
            </div>

            {/* Category Filter */}
            <div className="mb-8 overflow-x-auto pb-2">
              <div className="flex gap-2 min-w-max">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-4 py-2 rounded-full font-semibold transition whitespace-nowrap ${
                    selectedCategory === 'all'
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200'
                  }`}
                >
                  All Categories
                </button>
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full font-semibold transition whitespace-nowrap ${
                      selectedCategory === cat
                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts
                .filter(post => {
                  if (selectedCategory === 'all') return true
                  // STRICT filtering - only show posts from selected category
                  const matches = post.category === selectedCategory
                  if (!matches) console.log(`Filtered out: "${post.title}" (category: "${post.category}" vs selected: "${selectedCategory}")`)
                  return matches
                })
                .map(post => (
                  <div key={post._id} className="animate-fadeInUp">
                    <PostCard post={post} />
                  </div>
                ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default ExploreNewPage
