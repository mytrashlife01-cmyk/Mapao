import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import PostCard from '../components/PostCard'
import { CATEGORIES, getCategoryEmoji, getCategoryGradient } from '../constants/categories'

const ExploreByTopicPage = () => {
  const { topic } = useParams()
  const navigate = useNavigate()
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const token = localStorage.getItem('token') || sessionStorage.getItem('token')

  useEffect(() => {
    fetchPostsByTopic()
  }, [topic])

  const fetchPostsByTopic = async () => {
    try {
      setLoading(true)
      // Fetch all posts and filter STRICTLY by category
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/posts`,
        token ? { headers: { Authorization: `Bearer ${token}` } } : {}
      )
      
      console.log('📊 All posts:', response.data.posts?.length)
      console.log('🔍 Filtering for topic:', topic)
      
      const filtered = (response.data.posts || []).filter(post => {
        const matches = post.category === topic && !post.isDraft
        console.log(`Post: "${post.title}" | Category: "${post.category}" | Match: ${matches}`)
        return matches
      })
      
      console.log('✅ Filtered posts:', filtered.length)
      setPosts(filtered)
    } catch (error) {
      console.error('Error fetching posts by topic:', error)
      setPosts([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-pink-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900 animate-fadeInUp">
      {/* Header Section */}
      <div className={`bg-gradient-to-r ${getCategoryGradient(topic)} backdrop-blur-sm border-b border-pink-200/50 dark:border-pink-900/30 sticky top-0 z-40`}>
        <div className="container mx-auto px-4 py-12">
          <button 
            onClick={() => navigate('/explore')}
            className="inline-flex items-center gap-2 text-pink-600 dark:text-pink-400 hover:text-pink-700 dark:hover:text-pink-300 mb-6 transition"
          >
            ← Back to Explore
          </button>
          <div className="flex items-center gap-4">
            <div className="text-6xl">{getCategoryEmoji(topic)}</div>
            <div>
              <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-2">
                {topic}
              </h1>
              <p className="text-slate-600 dark:text-slate-300 text-lg">
                Explore amazing {topic.toLowerCase()} from our community
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-12">
        {loading ? (
          <div className="flex flex-col justify-center items-center py-32">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-pink-200 dark:border-pink-900 border-t-pink-500"></div>
            <p className="mt-4 text-slate-600 dark:text-slate-400">Discovering amazing {topic.toLowerCase()}...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="flex flex-col justify-center items-center py-32 px-4">
            <div className="text-8xl mb-4">🌟</div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">No posts yet</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-6 text-center max-w-md">
              Be the first to create amazing {topic.toLowerCase()} content!
            </p>
            <button 
              onClick={() => navigate('/create-post')}
              className="px-8 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full font-semibold hover:shadow-lg transition transform hover:scale-105"
            >
              ✍️ Create a Post
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center gap-2">
              <div className="h-1 w-8 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full"></div>
              <p className="text-slate-600 dark:text-slate-400 font-semibold">
                {posts.length} Post{posts.length !== 1 ? 's' : ''}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map(post => (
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

export default ExploreByTopicPage
