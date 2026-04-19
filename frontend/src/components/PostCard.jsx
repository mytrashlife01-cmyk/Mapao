import { Link } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const PostCard = ({ post }) => {
  const { user } = useAuth()
  const [liked, setLiked] = useState(post.likes?.includes(user?._id))
  const [likes, setLikes] = useState(post.likes?.length || 0)
  const [saved, setSaved] = useState(post.savedBy?.includes(user?._id))
  const token = localStorage.getItem('token') || sessionStorage.getItem('token')

  const handleLike = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!user || !token) {
      toast.error('Please login to like posts')
      return
    }

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/posts/${post._id}/like`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setLiked(response.data.liked)
      setLikes(response.data.likes)
      toast.success(response.data.liked ? '❤️ Liked!' : 'Unliked')
    } catch (error) {
      console.error('Error liking post:', error.response?.data || error.message)
      toast.error(error.response?.data?.message || 'Failed to like post')
    }
  }

  const handleSave = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!user || !token) {
      toast.error('Please login to save posts')
      return
    }

    try {
      if (saved) {
        await axios.delete(
          `${process.env.NEXT_PUBLIC_API_URL}/bookmarks/${post._id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        )
        setSaved(false)
        toast.success('Removed from saves')
      } else {
        await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/bookmarks/${post._id}`,
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        )
        setSaved(true)
        toast.success('Saved!')
      }
    } catch (error) {
      console.error('Error saving post:', error.response?.data || error.message)
      toast.error(error.response?.data?.message || 'Failed to save post')
    }
  }

  const imageSrc = post.featuredImage || post.image || 'https://via.placeholder.com/800x450?text=No+Image'

  return (
    <Link to={`/post/${post._id}`} className="block">
      <div className="card animate-fadeInUp hover:shadow-xl group h-full flex flex-col">
        {/* Image Section */}
        {imageSrc && (
          <div className="relative overflow-hidden bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 aspect-video rounded-12px mb-4">
            <img 
              src={imageSrc} 
              alt={post.title} 
              className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
            />
            {post.isDraft && (
              <div className="absolute top-3 right-3 badge badge-secondary">
                📝 Draft
              </div>
            )}
            {post.category && (
              <div className="absolute top-3 left-3 badge badge-primary">
                📂 {post.category}
              </div>
            )}
          </div>
        )}

        {/* Content Section */}
        <div className="flex flex-col flex-1">
          {/* Author */}
          <div className="flex items-center gap-3 mb-4">
            <img
              src={post.author?.avatar || 'https://via.placeholder.com/40'}
              alt={post.author?.name}
              className="w-10 h-10 rounded-full object-cover border-2 border-slate-200 dark:border-slate-700"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                {post.author?.name}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </p>
            </div>
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition">
            {post.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-4 flex-1 leading-relaxed">
            {post.content || post.description}
          </p>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex gap-2 mb-4 flex-wrap">
              {post.tags.slice(0, 2).map(tag => (
                <span key={tag} className="text-xs font-medium badge badge-primary">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Stats Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700 mt-auto">
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg font-semibold transition ${
                liked
                  ? 'text-red-500 bg-red-50 dark:bg-red-900/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20'
              }`}
            >
              <span className="text-lg">{liked ? '❤️' : '🤍'}</span>
              <span className="text-sm">{likes}</span>
            </button>
            
            <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-1">
                <span>💬</span>
                <span>{post.comments?.length || 0}</span>
              </div>
              <div className="flex items-center gap-1">
                <span>👁️</span>
                <span>{post.viewCount || post.views?.length || 0}</span>
              </div>
            </div>
            
            <button
              onClick={handleSave}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${
                saved
                  ? 'text-amber-500 bg-amber-50 dark:bg-amber-900/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-900/20'
              }`}
            >
              <span className="text-lg">{saved ? '🔖' : '📌'}</span>
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default PostCard
