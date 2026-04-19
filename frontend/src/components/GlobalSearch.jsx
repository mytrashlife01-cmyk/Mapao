import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const GlobalSearch = () => {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState({ posts: [], users: [], hashtags: [] })
  const [showResults, setShowResults] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (query.trim().length === 0) {
      setShowResults(false)
      setResults({ posts: [], users: [], hashtags: [] })
      return
    }

    const searchTimeout = setTimeout(() => {
      performSearch()
    }, 500)

    return () => clearTimeout(searchTimeout)
  }, [query])

  const performSearch = async () => {
    if (query.trim().length === 0) return

    setLoading(true)
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/search?query=${encodeURIComponent(query)}&type=all`
      )
      setResults(response.data)
      setShowResults(true)
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleResultClick = () => {
    setQuery('')
    setShowResults(false)
  }

  return (
    <div className="relative w-full max-w-md">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => query && setShowResults(true)}
        placeholder="Search posts, creators, #hashtags..."
        className="w-full px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
      />

      {showResults && (query.trim().length > 0) && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 rounded-lg shadow-2xl border border-slate-200 dark:border-slate-800 z-50 max-h-96 overflow-y-auto">
          {loading ? (
            <div className="p-4 text-center text-slate-500">Searching...</div>
          ) : (
            <>
              {/* Posts */}
              {results.posts.length > 0 && (
                <div className="border-b border-slate-200 dark:border-slate-800">
                  <h4 className="px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800">
                    Posts ({results.posts.length})
                  </h4>
                  {results.posts.slice(0, 3).map(post => (
                    <Link
                      key={post._id}
                      to={`/post/${post._id}`}
                      onClick={handleResultClick}
                      className="px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-800 border-b border-slate-200 dark:border-slate-800 last:border-b-0"
                    >
                      <p className="font-semibold text-slate-900 dark:text-white line-clamp-1">
                        {post.title}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        by {post.author?.name}
                      </p>
                    </Link>
                  ))}
                </div>
              )}

              {/* Users */}
              {results.users.length > 0 && (
                <div className="border-b border-slate-200 dark:border-slate-800">
                  <h4 className="px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800">
                    Creators ({results.users.length})
                  </h4>
                  {results.users.slice(0, 3).map(user => (
                    <Link
                      key={user._id}
                      to={`/profile/${user._id}`}
                      onClick={handleResultClick}
                      className="px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-800 border-b border-slate-200 dark:border-slate-800 last:border-b-0 flex items-center gap-3"
                    >
                      <img
                        src={user.avatar || 'https://via.placeholder.com/40'}
                        alt={user.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white">
                          {user.name}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          👥 {user.followers?.length || 0} followers
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {/* Hashtags */}
              {results.hashtags.length > 0 && (
                <div className="border-b border-slate-200 dark:border-slate-800">
                  <h4 className="px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800">
                    Hashtags
                  </h4>
                  <div className="px-4 py-3 flex flex-wrap gap-2">
                    {results.hashtags.slice(0, 5).map(tag => (
                      <Link
                        key={tag}
                        to={`/hashtag/${tag}`}
                        onClick={handleResultClick}
                        className="px-3 py-1 rounded-full bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 text-sm hover:bg-pink-200 dark:hover:bg-pink-900/50 transition"
                      >
                        #{tag}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.posts.length === 0 && results.users.length === 0 && results.hashtags.length === 0 && (
                <div className="p-4 text-center text-slate-500">No results found</div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default GlobalSearch
