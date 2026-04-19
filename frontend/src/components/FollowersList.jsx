import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import FollowButton from './FollowButton'

const FollowersList = ({ userId, type = 'followers', isOpen, onClose }) => {
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isOpen && userId) {
      fetchList()
    }
  }, [isOpen, userId, type])

  const fetchList = async () => {
    setLoading(true)
    try {
      const endpoint = type === 'followers' ? 'followers' : 'following'
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/users/${userId}/${endpoint}`
      )
      setList(response.data[endpoint] || [])
    } catch (error) {
      console.error('Error fetching list:', error)
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl max-w-md w-full max-h-96 overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 p-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {type === 'followers' ? 'Followers' : 'Following'}
          </h2>
          <button
            onClick={onClose}
            className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-2xl"
          >
            ✕
          </button>
        </div>

        {loading ? (
          <div className="p-6 text-center text-slate-500">Loading...</div>
        ) : list.length === 0 ? (
          <div className="p-6 text-center text-slate-500">
            No {type} yet
          </div>
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-slate-700">
            {list.map(user => (
              <div key={user._id} className="p-4 flex items-center gap-3">
                <Link to={`/profile/${user._id}`} className="flex-shrink-0">
                  <img
                    src={user.avatar || 'https://via.placeholder.com/40'}
                    alt={user.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                </Link>
                <div className="flex-1">
                  <Link
                    to={`/profile/${user._id}`}
                    className="font-semibold text-slate-900 dark:text-white hover:text-pink-500"
                  >
                    {user.name}
                  </Link>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    @{user.username || user.email.split('@')[0]}
                  </p>
                </div>
                <FollowButton userId={user._id} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default FollowersList
