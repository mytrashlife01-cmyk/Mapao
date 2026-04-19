import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import PostCard from '../components/PostCard'
import { CATEGORIES } from '../constants/categories'

const ExploreTrendingPage = () => {
  const navigate = useNavigate()
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const token = localStorage.getItem('token') || sessionStorage.getItem('token')

  useEffect(() => {
    fetchTrendingPosts()
  }, [])

  const fetchTrendingPosts = async () => {
    try {
      setLoading(true)
      // Fetch all posts from all categories and sort by engagement
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/posts`,
        token ? { headers: { Authorization: `Bearer ${token}` } } : {}
      )
      
      // Sort by engagement (likes + comments) and views
      const sorted = (response.data.posts || [])
        .filter(post => !post.isDraft)
        .sort((a, b) => {
          const engagementA = (a.likes?.length || 0) + (a.comments?.length || 0) + (a.viewCount || 0)
          const engagementB = (b.likes?.length || 0) + (b.comments?.length || 0) + (b.viewCount || 0)
          return engagementB - engagementA
        })
      
      setPosts(sorted)
    } catch (error) {
      console.error('Error fetching trending posts:', error)
      setPosts([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-orange-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900 animate-fadeInUp">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-orange-500/20 via-pink-500/20 to-red-500/20 backdrop-blur-sm border-b border-orange-200/50 dark:border-orange-900/30 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-12">
          <button 
            onClick={() => navigate('/explore')}
            className="inline-flex items-center gap-2 text-pink-600 dark:text-pink-400 hover:text-pink-700 dark:hover:text-pink-300 mb-6 transition"
          >
            ← Back to Explore
          </button>
          <div className="flex items-center gap-4">
            <div className="text-6xl animate-bounce" style={{ animationDelay: '0s' }}>📈</div>
            <div>
              <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-2">
                Popular on MAPAO
              </h1>
              <p className="text-slate-600 dark:text-slate-300 text-lg">
                Trending posts and top creators gaining momentum
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-12">
        {loading ? (
          <div className="flex flex-col justify-center items-center py-32">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-orange-200 dark:border-orange-900 border-t-orange-500"></div>
            <p className="mt-4 text-slate-600 dark:text-slate-400">Finding trending posts...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="flex flex-col justify-center items-center py-32 px-4">
            <div className="text-8xl mb-4">🔥</div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Nothing trending yet</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 text-center max-w-md">
              Start by creating amazing content to get the conversation going!
            </p>
            <button 
              onClick={() => navigate('/create-post')}
              className="px-8 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full font-semibold hover:shadow-lg transition transform hover:scale-105"
            >
              ✍️ Create a Post
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-1 w-8 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full"></div>
                <p className="text-slate-600 dark:text-slate-400 font-semibold">
                  {selectedCategory === 'all' 
                    ? `${posts.length} Trending Post${posts.length !== 1 ? 's' : ''}` 
                    : `${posts.filter(p => p.category === selectedCategory).length} Trending ${selectedCategory} Post${posts.filter(p => p.category === selectedCategory).length !== 1 ? 's' : ''}`}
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
                      ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200'
                  }`}
                >
                  All Posts
                </button>
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full font-semibold transition whitespace-nowrap ${
                      selectedCategory === cat
                        ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg'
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
                .map((post, index) => (
                <div key={post._id} className="relative animate-fadeInUp">
                  <div className="absolute -top-3 left-0 w-8 h-8 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full flex items-center justify-center text-sm font-bold z-10">
                    #{index + 1}
                  </div>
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

export default ExploreTrendingPage
