import { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const LikeButton = ({ postId, initialLikes = 0, initialLiked = false, onLikeChange }) => {
  const { user } = useAuth()
  const [isLiked, setIsLiked] = useState(initialLiked)
  const [likeCount, setLikeCount] = useState(initialLikes)
  const [isLoading, setIsLoading] = useState(false)

  const handleLike = async (e) => {
    e.preventDefault()
    e.stopPropagation()

    if (!user) {
      toast.error('Please login to like posts')
      return
    }

    setIsLoading(true)
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/posts/${postId}/like`,
        {},
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token') || sessionStorage.getItem('token')}` }
        }
      )

      setIsLiked(response.data.liked)
      setLikeCount(response.data.likes)
      
      if (onLikeChange) {
        onLikeChange(response.data.likes)
      }

      toast.success(response.data.liked ? '❤️ Liked!' : 'Unliked')
    } catch (error) {
      console.error('Like error:', error)
      toast.error('Failed to like post')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <button
      onClick={handleLike}
      disabled={isLoading}
      className={`flex items-center gap-1 px-3 py-2 rounded-lg font-semibold transition ${
        isLiked
          ? 'text-pink-500 bg-pink-50 dark:bg-pink-900/20'
          : 'text-slate-600 dark:text-slate-400 hover:text-pink-500 hover:bg-pink-50 dark:hover:bg-pink-900/20'
      } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <span className="text-lg">{isLiked ? '❤️' : '🤍'}</span>
      <span>{likeCount}</span>
    </button>
  )
}

export default LikeButton
