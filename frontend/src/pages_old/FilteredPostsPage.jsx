import { useState, useEffect } from 'react'
import axios from 'axios'
import PostCard from '../components/PostCard'
import PostFilter from '../components/PostFilter'
import { applyFilters } from '../utils/filterUtils'

const FilteredPostsPage = () => {
  const [allPosts, setAllPosts] = useState([])
  const [filteredPosts, setFilteredPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    category: 'all',
    sortBy: 'newest',
    dateRange: 'all',
    searchQuery: ''
  })
  const token = localStorage.getItem('token') || sessionStorage.getItem('token')

  const categories = ['Tech Writing', 'Design Stories', 'Animation', 'Branding', 'Case Studies', 'Tutorials', 'Industry News', 'Inspiration']

  useEffect(() => {
    fetchAllPosts()
  }, [])

  useEffect(() => {
    applyPostFilters()
  }, [filters, allPosts])

  const fetchAllPosts = async () => {
    try {
      setLoading(true)
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/posts`,
        token ? { headers: { Authorization: `Bearer ${token}` } } : {}
      )
      setAllPosts(response.data.posts || [])
    } catch (error) {
      console.error('Error fetching posts:', error)
      setAllPosts([])
    } finally {
      setLoading(false)
    }
  }

  const applyPostFilters = () => {
    const filtered = applyFilters(allPosts, filters)
    setFilteredPosts(filtered)
  }

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-pink-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
            🔎 Discover Posts
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Search and filter through {allPosts.length} amazing posts
          </p>
        </div>

        {/* Filter Component */}
        <PostFilter onFilterChange={handleFilterChange} categories={categories} />

        {/* Loading State */}
        {loading ? (
          <div className="flex flex-col justify-center items-center py-32">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-pink-200 dark:border-pink-900 border-t-pink-500"></div>
            <p className="mt-4 text-slate-600 dark:text-slate-400">Loading posts...</p>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="flex flex-col justify-center items-center py-32 px-4">
            <div className="text-8xl mb-4">🌟</div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">No posts found</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 text-center max-w-md">
              Try adjusting your filters or search query to find posts you're looking for.
            </p>
          </div>
        ) : (
          <>
            {/* Results Info */}
            <div className="mb-6 flex items-center gap-2">
              <div className="h-1 w-8 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full"></div>
              <p className="text-slate-600 dark:text-slate-400 font-semibold">
                Showing {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''}
              </p>
            </div>

            {/* Posts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map(post => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default FilteredPostsPage
