import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const TrendingHashtags = ({ limit = 10 }) => {
  const [trending, setTrending] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTrending()
  }, [limit])

  const fetchTrending = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/hashtags/trending?limit=${limit}`
      )
      setTrending(response.data.trending || [])
    } catch (error) {
      console.error('Error fetching trending hashtags:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="p-4 text-slate-500 dark:text-slate-400">Loading...</div>
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">🔥 Trending</h3>
      
      {trending.length === 0 ? (
        <p className="text-slate-500 dark:text-slate-400 text-sm">No trending hashtags yet</p>
      ) : (
        <div className="space-y-2">
          {trending.map(({ tag, count }) => (
            <Link
              key={tag}
              to={`/hashtag/${tag}`}
              className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <span className="text-pink-600 dark:text-pink-400 font-semibold">#{tag}</span>
              <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-1 rounded">
                {count}
              </span>
            </Link>
          ))}
        </div>
      )}

      <Link
        to="/trending"
        className="block mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 text-center text-pink-600 dark:text-pink-400 hover:underline font-semibold text-sm"
      >
        See all trending ↗
      </Link>
    </div>
  )
}

export default TrendingHashtags
