import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const SavedPostsPage = () => {
  const { user } = useAuth()
  const [bookmarks, setBookmarks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchBookmarks()
    }
  }, [user])

  const fetchBookmarks = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/bookmarks`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token') || sessionStorage.getItem('token')}` }
        }
      )
      setBookmarks(response.data.bookmarks || [])
    } catch (error) {
      console.error('Error fetching bookmarks:', error)
      toast.error('Failed to load saved posts')
    } finally {
      setLoading(false)
    }
  }

  const handleRemoveBookmark = async (bookmarkId, postId) => {
    try {
      await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/bookmarks/${postId}`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token') || sessionStorage.getItem('token')}` }
        }
      )
      setBookmarks(bookmarks.filter(b => b._id !== bookmarkId))
      toast.success('Removed from saves')
    } catch (error) {
      console.error('Error removing bookmark:', error)
      toast.error('Failed to remove bookmark')
    }
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <p className="text-xl text-slate-600">Please <Link to="/login" className="text-pink-600 font-bold">login</Link> to view saved posts</p>
      </div>
    )
  }

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-8">🔖 Saved Posts</h1>

      {bookmarks.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-2xl text-slate-600 dark:text-slate-400 mb-4">No saved posts yet</p>
          <p className="text-slate-500 dark:text-slate-400">Save posts to read them later</p>
          <Link
            to="/"
            className="inline-block mt-6 px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 font-semibold"
          >
            Explore Posts
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {bookmarks.map(bookmark => (
            <div key={bookmark._id} className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-lg transition overflow-hidden">
              {bookmark.post?.featuredImage && (
                <img
                  src={bookmark.post.featuredImage}
                  alt={bookmark.post.title}
                  className="w-full h-48 object-cover group-hover:brightness-75 transition"
                />
              )}
              
              <div className="p-4">
                <Link to={`/post/${bookmark.post._id}`} className="group">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-pink-600 line-clamp-2">
                    {bookmark.post?.title}
                  </h3>
                </Link>

                {bookmark.post?.author && (
                  <Link
                    to={`/profile/${bookmark.post.author._id}`}
                    className="flex items-center gap-2 mb-3"
                  >
                    <img
                      src={bookmark.post.author.avatar}
                      alt={bookmark.post.author.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      {bookmark.post.author.name}
                    </span>
                  </Link>
                )}

                <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-3">
                  {bookmark.post?.content?.replace(/<[^>]*>/g, '') || 'No description'}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 dark:text-slate-500">
                    Saved {new Date(bookmark.createdAt).toLocaleDateString()}
                  </span>
                  <button
                    onClick={() => handleRemoveBookmark(bookmark._id, bookmark.post._id)}
                    className="px-3 py-1 rounded bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 text-sm font-medium transition"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default SavedPostsPage
