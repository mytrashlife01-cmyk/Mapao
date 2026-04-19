import { useState } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const SaveButton = ({ postId, initialSaved = false, onSaveChange }) => {
  const { user } = useAuth()
  const [isSaved, setIsSaved] = useState(initialSaved)
  const [isLoading, setIsLoading] = useState(false)

  const handleSave = async (e) => {
    e.preventDefault()
    e.stopPropagation()

    if (!user) {
      toast.error('Please login to save posts')
      return
    }

    setIsLoading(true)
    try {
      const endpoint = isSaved ? 'delete' : 'post'
      const method = endpoint === 'delete' ? axios.delete : axios.post

      const response = await method(
        `${process.env.NEXT_PUBLIC_API_URL}/bookmarks/${postId}`,
        {},
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token') || sessionStorage.getItem('token')}` }
        }
      )

      setIsSaved(!isSaved)
      
      if (onSaveChange) {
        onSaveChange(!isSaved)
      }

      toast.success(response.data.saved ? '🔖 Saved!' : 'Removed from saves')
    } catch (error) {
      console.error('Save error:', error)
      toast.error('Failed to save post')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <button
      onClick={handleSave}
      disabled={isLoading}
      className={`flex items-center gap-1 px-3 py-2 rounded-lg font-semibold transition ${
        isSaved
          ? 'text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
          : 'text-slate-600 dark:text-slate-400 hover:text-yellow-500 hover:bg-yellow-50 dark:hover:bg-yellow-900/20'
      } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <span className="text-lg">{isSaved ? '🔖' : '📌'}</span>
    </button>
  )
}

export default SaveButton
