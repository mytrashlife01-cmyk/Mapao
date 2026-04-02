import { useState, useEffect } from 'react'
import axios from 'axios'
import { FileText, MessageCircle, Users, Heart } from 'lucide-react'
import AdminLayout from '../components/Layout/AdminLayout'
import StatsWidget from '../components/Dashboard/StatsWidget'
import VideoShowcase from '../components/Dashboard/VideoShowcase'
import QuickLinks from '../components/Dashboard/QuickLinks'
import DomainPromo from '../components/Dashboard/DomainPromo'
import SettingsWidget from '../components/Dashboard/SettingsWidget'
import { useAuth } from '../context/AuthContext'

const Dashboard = () => {
  const [postsCount, setPostsCount] = useState(0)
  const [commentsCount, setCommentsCount] = useState(0)
  const [usersCount, setUsersCount] = useState(0)
  const [likesCount, setLikesCount] = useState(0)
  const [recentPosts, setRecentPosts] = useState([])
  const [recentComments, setRecentComments] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()
  const [showOnboarding, setShowOnboarding] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem('dashboardOnboardingSeen')) {
      setShowOnboarding(true)
    }
  }, [])

  const closeOnboarding = () => {
    localStorage.setItem('dashboardOnboardingSeen', 'true')
    setShowOnboarding(false)
  }

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem('token') || sessionStorage.getItem('token')
        
        // Get user's posts
        const postsResponse = await axios.get(`${import.meta.env.VITE_API_URL}/posts/user/${user._id}`)
        const posts = postsResponse.data || []
        
        // Get comments on user's posts
        let allComments = []
        for (const post of posts) {
          try {
            const commentRes = await axios.get(`${import.meta.env.VITE_API_URL}/comments/${post._id}`)
            allComments = [...allComments, ...commentRes.data]
          } catch (err) {
            console.log(`No comments for post ${post._id}`)
          }
        }

        setPostsCount(posts.length)
        setLikesCount(posts.reduce((sum, post) => sum + (post.likes?.length || 0), 0))
        setRecentPosts(posts.slice(0, 5))
        setCommentsCount(allComments.length)
        setRecentComments(allComments.slice(0, 5))

        const usersResponse = await axios.get(`${import.meta.env.VITE_API_URL}/users/list`)
        setUsersCount(usersResponse.data.length)
      } catch (error) {
        console.error('Dashboard loading error', error)
      } finally {
        setLoading(false)
      }
    }

    if (user?._id) {
      fetchDashboard()
    }
  }, [user])

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="card animate-fadeInUp bg-gradient-to-br from-purple-50 to-red-50 dark:from-purple-900/20 dark:to-red-900/20 border border-purple-100 dark:border-purple-800">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-black bg-gradient-to-r from-purple-600 to-red-600 bg-clip-text text-transparent">
                Welcome back, {user?.name || 'Admin'}
              </h1>
              <p className="text-slate-600 dark:text-slate-300 mt-2 text-base">Your WordPress-style admin panel is live. Keep creating amazing content! 🚀</p>
            </div>
            <div className="text-5xl">📊</div>
          </div>
        </div>

        {/* Stats Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatsWidget
            title="Total Posts"
            value={postsCount}
            icon={FileText}
            color="blue"
            loading={loading}
          />
          <StatsWidget
            title="Total Comments"
            value={commentsCount}
            icon={MessageCircle}
            color="green"
            loading={loading}
          />
          <StatsWidget
            title="Total Users"
            value={usersCount}
            icon={Users}
            color="purple"
            loading={loading}
          />
          <StatsWidget
            title="Total Likes"
            value={likesCount}
            icon={Heart}
            color="red"
            loading={loading}
          />
        </div>

        {/* Video Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <VideoShowcase 
              videoUrl="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Welcome to Your Creative Platform"
            />
          </div>
          <div className="animate-fadeInUp card bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-100 dark:border-blue-800 p-6">
            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-4">📚 Quick Tips</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2">
                <span className="text-xl">✍️</span>
                <span className="text-slate-700 dark:text-slate-300">Write engaging posts with rich media</span>
              </li>
              <li className="flex gap-2">
                <span className="text-xl">💬</span>
                <span className="text-slate-700 dark:text-slate-300">Reply to comments and build community</span>
              </li>
              <li className="flex gap-2">
                <span className="text-xl">📊</span>
                <span className="text-slate-700 dark:text-slate-300">Track analytics and growth metrics</span>
              </li>
              <li className="flex gap-2">
                <span className="text-xl">🎯</span>
                <span className="text-slate-700 dark:text-slate-300">Collaborate with other creators</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card animate-fadeInUp">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">📝 Recent Posts</h2>
              <span className="badge badge-primary">{recentPosts.length}</span>
            </div>
            {loading ? (
              <div className="space-y-3">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : recentPosts.length > 0 ? (
              <div className="space-y-2">
                {recentPosts.map((post) => (
                  <div key={post._id} className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-800 hover:shadow-md transition-all duration-300 border border-slate-200 dark:border-slate-600">
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900 dark:text-white line-clamp-1">{post.title}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        📅 {new Date(post.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-sm font-bold text-red-600 dark:text-red-400">
                        {post.likes?.length || 0} ❤️
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-500 dark:text-slate-400 text-center py-8">No posts yet. Start creating! 🚀</p>
            )}
          </div>

          <div className="card animate-fadeInUp">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">💬 Recent Comments</h2>
              <span className="badge badge-accent">{recentComments.length}</span>
            </div>
            {loading ? (
              <div className="space-y-3">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : recentComments.length > 0 ? (
              <div className="space-y-2">
                {recentComments.map((comment) => (
                  <div key={comment._id} className="flex items-start gap-3 p-4 rounded-xl bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-800 hover:shadow-md transition-all duration-300 border border-slate-200 dark:border-slate-600">
                    <span className="text-xl mt-1">👤</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-900 dark:text-white line-clamp-2">{comment.content}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                        📅 {new Date(comment.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-500 dark:text-slate-400 text-center py-8">No comments yet. Stay engaged! 💬</p>
            )}
          </div>
        </div>

        {/* Quick Links & Domain Promo */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 animate-fadeInUp">
            <QuickLinks />
          </div>
          <div className="animate-fadeInUp">
            <DomainPromo />
          </div>
        </div>

        {/* Settings Widget */}
        <div className="animate-fadeInUp">
          <SettingsWidget />
        </div>
      </div>
    </AdminLayout>
  )
}

export default Dashboard