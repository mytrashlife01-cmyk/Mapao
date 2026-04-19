import { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const FollowButton = ({ userId, isFollowing: initialFollowing = false, onFollowChange }) => {
  const { user } = useAuth()
  const [isFollowing, setIsFollowing] = useState(initialFollowing)
  const [isLoading, setIsLoading] = useState(false)

  const handleFollow = async (e) => {
    e.preventDefault()
    e.stopPropagation()

    if (!user) {
      toast.error('Please login to follow users')
      return
    }

    if (user._id === userId) {
      toast.error('You cannot follow yourself')
      return
    }

    setIsLoading(true)
    try {
      const endpoint = isFollowing ? 'unfollow' : 'follow'
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/users/${userId}/${endpoint}`,
        {},
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token') || sessionStorage.getItem('token')}` }
        }
      )

      setIsFollowing(response.data.following)
      
      if (onFollowChange) {
        onFollowChange(response.data.following)
      }

      toast.success(response.data.following ? '👤 Following!' : 'Unfollowed')
    } catch (error) {
      console.error('Follow error:', error)
      if (error.response?.status === 400) {
        toast.error(error.response.data.message)
      } else {
        toast.error('Failed to update follow status')
      }
    } finally {
      setIsLoading(false)
    }
  }

  if (user?._id === userId) {
    return null // Don't show follow button for own profile
  }

  return (
    <button
      onClick={handleFollow}
      disabled={isLoading}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition ${
        isFollowing
          ? 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-600'
          : 'bg-pink-500 text-white hover:bg-pink-600 dark:bg-pink-600 dark:hover:bg-pink-700'
      } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <span className="text-lg">{isFollowing ? '✓' : '+'}</span>
      <span>{isFollowing ? 'Following' : 'Follow'}</span>
    </button>
  )
}

export default FollowButton
