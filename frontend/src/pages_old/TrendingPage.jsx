import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const TrendingPage = () => {
  const [hashtags, setHashtags] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedTag, setSelectedTag] = useState(null)
  const [tagPosts, setTagPosts] = useState([])

  useEffect(() => {
    fetchTrending()
  }, [])

  useEffect(() => {
    if (selectedTag) {
      fetchTagPosts(selectedTag)
    }
  }, [selectedTag])

  const fetchTrending = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/hashtags/trending?limit=50`
      )
      setHashtags(response.data.trending || [])
    } catch (error) {
      console.error('Error fetching trending hashtags:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchTagPosts = async (tag) => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/hashtags/${tag}`
      )
      setTagPosts(response.data.posts || [])
    } catch (error) {
      console.error('Error fetching posts for tag:', error)
    }
  }

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-8">🔥 Trending</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Trending Sidebar */}
        <div className="lg:col-span-1">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sticky top-20">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Top Hashtags</h3>
            <div className="space-y-2">
              {hashtags.slice(0, 20).map((item, idx) => (
                <button
                  key={item.tag}
                  onClick={() => setSelectedTag(item.tag)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition ${
                    selectedTag === item.tag
                      ? 'bg-pink-100 dark:bg-pink-900/30 border-l-4 border-l-pink-500'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-pink-600 dark:text-pink-400">
                      #{item.tag}
                    </span>
                    <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-1 rounded">
                      {item.count}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {selectedTag ? (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  #{selectedTag}
                </h2>
                <p className="text-slate-600 dark:text-slate-400">
                  {tagPosts.length} posts
                </p>
              </div>

              {tagPosts.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-slate-600 dark:text-slate-400">No posts found for this hashtag</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {tagPosts.map(post => (
                    <Link key={post._id} to={`/post/${post._id}`} className="group">
                      <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:shadow-md transition">
                        <div className="flex gap-4">
                          {post.featuredImage && (
                            <img
                              src={post.featuredImage}
                              alt={post.title}
                              className="w-20 h-20 rounded object-cover"
                            />
                          )}
                          <div className="flex-1">
                            <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-pink-600 mb-1">
                              {post.title}
                            </h3>
                            <Link
                              to={`/profile/${post.author._id}`}
                              className="text-sm text-slate-600 dark:text-slate-400 hover:text-pink-600"
                            >
                              by {post.author.name}
                            </Link>
                            <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mt-2">
                              {post.content.replace(/<[^>]*>/g, '')}
                            </p>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12 text-slate-600 dark:text-slate-400">
              Select a hashtag to view posts
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default TrendingPage
