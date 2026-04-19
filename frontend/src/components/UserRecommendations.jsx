import { useState, useEffect } from 'react'
import axios from 'axios'
import FollowButton from './FollowButton'

const UserRecommendations = ({ limit = 5 }) => {
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRecommendations()
  }, [limit])

  const fetchRecommendations = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/posts/recommendations/users?limit=${limit}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token') || sessionStorage.getItem('token')}`
          }
        }
      )
      setRecommendations(response.data.recommendations || [])
    } catch (error) {
      console.error('Error fetching recommendations:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="p-4 text-slate-500">Loading...</div>
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">👥 Who to Follow</h3>

      {recommendations.length === 0 ? (
        <p className="text-slate-500 dark:text-slate-400 text-sm">No recommendations available</p>
      ) : (
        <div className="space-y-3">
          {recommendations.map(user => (
            <div
              key={user._id}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <div className="flex-1">
                <p className="font-semibold text-slate-900 dark:text-white">
                  {user.name}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  👥 {user.followers?.length || 0} followers
                </p>
                {user.bio && (
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                    {user.bio}
                  </p>
                )}
              </div>
              <div className="ml-2">
                <FollowButton userId={user._id} />
              </div>
            </div>
          ))}
        </div>
      )}

      <button className="w-full mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-center text-pink-600 dark:text-pink-400 hover:underline font-semibold text-sm">
        See more ↗
      </button>
    </div>
  )
}

export default UserRecommendations
