import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import FollowButton from '../components/FollowButton'
import VideoShowcase from '../components/Dashboard/VideoShowcase'
import { CATEGORIES } from '../constants/categories'

const popularTags = ['dashboard', 'landing page', 'e-commerce', 'logo', 'mobile app', 'portfolio']

const HomePage = () => {
  const navigate = useNavigate()
  const [posts, setPosts] = useState([])
  const [creators, setCreators] = useState([])
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState('Popular')
  const [activeTab, setActiveTab] = useState('posts')
  const [searchQuery, setSearchQuery] = useState('')
  
  // Combine Popular with CATEGORIES for the filter dropdown
  const categories = ['Popular', ...CATEGORIES]

  useEffect(() => {
    fetchContent()
  }, [activeCategory, activeTab])

  const fetchContent = async () => {
    try {
      setLoading(true)
      setSearchQuery('')
      if (activeTab === 'posts') {
        const query = activeCategory && activeCategory !== 'Popular' ? `?category=${encodeURIComponent(activeCategory)}` : ''
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/posts${query}`)
        setPosts(response.data.posts || [])
      } else if (activeTab === 'creators') {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/users?limit=20`)
        setCreators(response.data.users || [])
      } else if (activeTab === 'services') {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/posts?services=true&limit=20`)
        setServices(response.data.posts || [])
      }
    } catch (error) {
      console.error('Error fetching content:', error)
    } finally {
      setLoading(false)
    }
  }

  // Search/Filter Logic
  const getFilteredResults = () => {
    const query = searchQuery.toLowerCase()
    
    if (activeTab === 'posts') {
      return posts.filter(post =>
        post.title.toLowerCase().includes(query) ||
        (post.summary && post.summary.toLowerCase().includes(query)) ||
        (post.content && post.content.toLowerCase().includes(query))
      )
    } else if (activeTab === 'creators') {
      return creators.filter(creator =>
        creator.name.toLowerCase().includes(query) ||
        (creator.bio && creator.bio.toLowerCase().includes(query))
      )
    } else if (activeTab === 'services') {
      return services.filter(service =>
        service.title.toLowerCase().includes(query) ||
        (service.summary && service.summary.toLowerCase().includes(query)) ||
        (service.content && service.content.toLowerCase().includes(query))
      )
    }
    return []
  }

  const filteredResults = getFilteredResults()

  const handleCategoryChange = (category) => {
    setActiveCategory(category)
    navigate(`/explore?category=${encodeURIComponent(category)}`)
  }

  const handleFiltersClick = () => {
    navigate('/explore/filters')
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <div className="animate-pulse text-5xl mb-4">🎨</div>
          <p className="text-slate-600 dark:text-slate-300 text-lg">Loading amazing content...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12 animate-fadeInUp">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h1 className="text-5xl lg:text-7xl font-black bg-gradient-to-r from-purple-600 via-red-600 to-purple-600 bg-clip-text text-transparent leading-tight mb-6">
              Discover Top Creators
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 leading-relaxed font-medium">
              Explore amazing work from talented creators and connect with the best in the industry. Share your stories, grow your audience.
            </p>

            {/* Tab Buttons */}
            <div className="flex gap-3 mb-8 flex-wrap">
              <button onClick={() => setActiveTab('posts')} className={`flex items-center gap-2 px-4 py-3 rounded-xl font-bold transition ${activeTab === 'posts' ? 'bg-gradient-to-r from-purple-600 to-red-600 text-white shadow-lg' : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white hover:shadow-md border border-slate-200 dark:border-slate-700'}`}>
                <span>🎨</span>Posts
              </button>
              <button onClick={() => setActiveTab('creators')} className={`flex items-center gap-2 px-4 py-3 rounded-xl font-bold transition ${activeTab === 'creators' ? 'bg-gradient-to-r from-purple-600 to-red-600 text-white shadow-lg' : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white hover:shadow-md border border-slate-200 dark:border-slate-700'}`}>
                <span>👥</span>Creators
              </button>
              <button onClick={() => setActiveTab('services')} className={`flex items-center gap-2 px-4 py-3 rounded-xl font-bold transition ${activeTab === 'services' ? 'bg-gradient-to-r from-purple-600 to-red-600 text-white shadow-lg' : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white hover:shadow-md border border-slate-200 dark:border-slate-700'}`}>
                <span>🎯</span>Services
              </button>
            </div>

            {/* Search Bar */}
            <div className="relative mb-8">
              <input
                type="text"
                placeholder="Search posts, creators, and more..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 rounded-xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition text-lg"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-16 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition text-xl"
                >
                  ✕
                </button>
              )}
              <button className="absolute right-2 top-1/2 -translate-y-1/2 btn-primary px-4 py-3 font-bold">
                🔍
              </button>
            </div>

            {/* Popular Tags */}
            <div>
              <p className="text-sm font-bold text-slate-600 dark:text-slate-300 mb-3">🏆 Popular:</p>
              <div className="flex flex-wrap gap-2">
                {popularTags.map((tag) => (
                  <button key={tag} onClick={() => handleCategoryChange(tag)} className="px-4 py-2 rounded-full badge badge-accent hover:shadow-md transition cursor-pointer text-sm font-semibold">
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Hero Video Showcase */}
          <div className="hidden lg:flex justify-center animate-fadeInUp">
            <VideoShowcase 
              videoUrl="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Welcome to MAPAO"
            />
          </div>
        </div>

        {/* CTA Section */}
        <div className="card animate-fadeInUp bg-gradient-to-r from-purple-50 to-red-50 dark:from-purple-900/20 dark:to-red-900/20 border border-purple-100 dark:border-purple-800 hover:shadow-xl transition">
          <div className="flex items-center justify-between gap-6 flex-wrap">
            <div>
              <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-2">✨ Ready to share your work?</h3>
              <p className="text-slate-600 dark:text-slate-300 text-lg">Post your best work and connect with amazing people and collaborators.</p>
            </div>
            <Link to="/create-post" className="btn-brand text-lg font-bold whitespace-nowrap shadow-lg">
              📝 Create Post
            </Link>
          </div>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div className="sticky top-16 z-40 bg-white/95 dark:bg-slate-900/95 border-b border-slate-200 dark:border-slate-800 backdrop-blur-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 py-4 flex-wrap">
            <select onChange={(e) => handleCategoryChange(e.target.value || 'Popular')} value={activeCategory} className="px-4 py-2 rounded-lg border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-sm cursor-pointer hover:border-purple-400 dark:hover:border-purple-500 transition">
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <button onClick={handleFiltersClick} className="flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-700 transition cursor-pointer">
              ⚙️ Filters
            </button>
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="container mx-auto px-4 py-16">
        {activeTab === 'posts' && (
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 animate-fadeInUp">
            {filteredResults.length === 0 ? (
              <div className="col-span-full text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  {posts.length === 0 ? 'No posts found' : `No results for "${searchQuery}"`}
                </p>
                <p className="text-slate-600 dark:text-slate-400 text-lg">
                  {posts.length === 0
                    ? 'Try adjusting your filters or explore other categories'
                    : 'Try different search keywords'}
                </p>
              </div>
            ) : (
              filteredResults.map((post) => (
                <Link key={post._id} to={`/post/${post._id}`} className="group">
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
        )}

        {activeTab === 'creators' && (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {filteredResults.length === 0 ? (
              <div className="col-span-full text-center py-20">
                <p className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">
                  {creators.length === 0 ? 'No creators found' : `No creators match "${searchQuery}"`}
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  {creators.length === 0
                    ? 'Start following talented creators to see their work'
                    : 'Try searching for different creators by name or skills'}
                </p>
              </div>
            ) : (
              filteredResults.map((creator) => (
                <div key={creator._id} className="group">
                  <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-2xl transition-all duration-300 p-6 flex flex-col items-center text-center h-full">
                    <Link to={`/profile/${creator._id}`} className="flex-1">
                      <img
                        src={creator.avatar || 'https://via.placeholder.com/100'}
                        alt={creator.name}
                        className="h-20 w-20 rounded-full border-4 border-pink-500 mb-4 object-cover group-hover:scale-110 transition-transform mx-auto"
                      />
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition line-clamp-1">{creator.name || 'Creator'}</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">{creator.bio || 'Amazing creator'}</p>
                      <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mb-4 justify-center">
                        <span>👥 {creator.followers?.length || 0}</span>
                        <span>📝 {creator.postsCount || 0}</span>
                      </div>
                    </Link>
                    <FollowButton userId={creator._id} />
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'services' && (
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredResults.length === 0 ? (
              <div className="col-span-full text-center py-20">
                <p className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">
                  {services.length === 0 ? 'No services available' : `No services match "${searchQuery}"`}
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  {services.length === 0
                    ? 'Check back soon for amazing services from top creators'
                    : 'Try searching with different keywords'}
                </p>
              </div>
            ) : (
              filteredResults.map((service) => (
                <Link key={service._id} to={`/post/${service._id}`} className="group">
                  <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
                    <div className="relative overflow-hidden">
                      <img
                        src={service.featuredImage || 'https://via.placeholder.com/400x300'}
                        alt={service.title}
                        className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-blue-500 text-xs font-bold text-white px-3 py-1">Service</span>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 line-clamp-2 group-hover:text-pink-600 dark:group-hover:text-pink-400 transition">{service.title}</h3>
                      <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 flex-1">{service.summary || service.content?.replace(/<[^>]*>/g, '').slice(0, 80) + '...'}</p>
                      <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <img src={service.author?.avatar || 'https://via.placeholder.com/32'} alt="avatar" className="h-6 w-6 rounded-full border border-pink-300" />
                            <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">{service.author?.name || 'Creator'}</span>
                          </div>
                        </div>
                        <div className="mt-3 flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                          <span className="hover:text-pink-500 transition">💰 {service.price || 'Contact'}</span>
                          <span className="hover:text-pink-500 transition">⭐ {service.rating || '5.0'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default HomePage