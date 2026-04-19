import { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const AnalyticsPage = () => {
  const { user } = useAuth()
  const [posts, setPosts] = useState([])
  const [analytics, setAnalytics] = useState({
    totalPosts: 0,
    totalViews: 0,
    totalLikes: 0,
    totalComments: 0,
    avgViewsPerPost: 0,
    topPost: null
  })
  const [viewTrend, setViewTrend] = useState([])
  const [engagementData, setEngagementData] = useState([])
  const [loading, setLoading] = useState(true)

  const token = localStorage.getItem('token') || sessionStorage.getItem('token')

  useEffect(() => {
    if (user) {
      fetchAnalytics()
    }
  }, [user])

  const fetchAnalytics = async () => {
    try {
      // Get user's posts from the /posts/user/:id endpoint
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/posts/user/${user._id}`)
      
      const userPosts = response.data || []
      setPosts(userPosts)

      // Fetch comments for each post
      let allComments = []
      for (const post of userPosts) {
        try {
          const commentRes = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/comments/${post._id}`)
          allComments = [...allComments, ...commentRes.data]
        } catch (err) {
          console.log(`No comments for post ${post._id}`)
        }
      }

      // Calculate analytics
      const totalPosts = userPosts.length
      const totalViews = userPosts.reduce((sum, post) => sum + (post.viewCount || post.views?.length || 0), 0)
      const totalLikes = userPosts.reduce((sum, post) => sum + (post.likes?.length || 0), 0)
      const totalComments = allComments.length
      const avgViewsPerPost = totalPosts > 0 ? Math.round(totalViews / totalPosts) : 0

      const topPost = userPosts.length > 0 ? userPosts.reduce((max, post) => 
        (post.viewCount || post.views?.length || 0) > (max.viewCount || max.views?.length || 0) ? post : max
      ) : null

      setAnalytics({
        totalPosts,
        totalViews,
        totalLikes,
        totalComments,
        avgViewsPerPost,
        topPost
      })

      // Create view trend data
      const trend = userPosts.map((post) => ({
        name: new Date(post.createdAt).toLocaleDateString(),
        views: post.viewCount || post.views?.length || 0,
        likes: post.likes?.length || 0
      }))
      setViewTrend(trend)

      // Create engagement data
      const engagement = userPosts.map(post => ({
        name: post.title.substring(0, 20) + '...',
        views: post.viewCount || post.views?.length || 0,
        likes: post.likes?.length || 0,
        comments: allComments.filter(c => c.post?.toString() === post._id?.toString()).length
      }))
      setEngagementData(engagement)

    } catch (error) {
      console.error('Error fetching analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return <div className="flex justify-center items-center h-screen">Please login</div>
  }

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading analytics...</div>
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">📊 Post Analytics</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
          <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold">Total Posts</p>
          <p className="text-3xl font-bold text-slate-900 dark:text-white mt-2">{analytics.totalPosts}</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
          <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold">Total Views</p>
          <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-2">{analytics.totalViews.toLocaleString()}</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
          <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold">Total Likes</p>
          <p className="text-3xl font-bold text-pink-600 dark:text-pink-400 mt-2">{analytics.totalLikes}</p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
          <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold">Total Comments</p>
          <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">{analytics.totalComments}</p>
        </div>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
          <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold">Avg Views Per Post</p>
          <p className="text-3xl font-bold text-slate-900 dark:text-white mt-2">{analytics.avgViewsPerPost}</p>
        </div>

        {analytics.topPost && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
            <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold">Top Performing Post</p>
            <p className="font-semibold text-slate-900 dark:text-white mt-2 line-clamp-1">
              {analytics.topPost.title}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              👁️ {analytics.topPost.viewCount || 0} views
            </p>
          </div>
        )}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* View Trend Chart */}
        {viewTrend.length > 0 && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">📈 View Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={viewTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="views" stroke="#2563eb" strokeWidth={2} />
                <Line type="monotone" dataKey="likes" stroke="#ec4899" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Engagement Chart */}
        {engagementData.length > 0 && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">💬 Engagement by Post</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={engagementData.slice(0, 5)}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="views" fill="#2563eb" />
                <Bar dataKey="likes" fill="#ec4899" />
                <Bar dataKey="comments" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Recent Posts Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">📝 Recent Posts Performance</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-900 dark:text-white">Title</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-900 dark:text-white">Views</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-900 dark:text-white">Likes</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-900 dark:text-white">Comments</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-900 dark:text-white">Date</th>
              </tr>
            </thead>
            <tbody>
              {posts.slice(0, 10).map(post => (
                <tr key={post._id} className="border-b border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800">
                  <td className="px-6 py-3 text-sm text-slate-900 dark:text-white line-clamp-1">{post.title}</td>
                  <td className="px-6 py-3 text-sm text-slate-600 dark:text-slate-400">👁️ {post.viewCount || 0}</td>
                  <td className="px-6 py-3 text-sm text-slate-600 dark:text-slate-400">❤️ {post.likes?.length || 0}</td>
                  <td className="px-6 py-3 text-sm text-slate-600 dark:text-slate-400">💬 {post.comments?.length || 0}</td>
                  <td className="px-6 py-3 text-sm text-slate-600 dark:text-slate-400">
                    {new Date(post.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AnalyticsPage
