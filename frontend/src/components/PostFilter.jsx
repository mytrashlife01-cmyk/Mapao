import { useState } from 'react'

const PostFilter = ({ onFilterChange, categories = [] }) => {
  const [expanded, setExpanded] = useState(false)
  const [filters, setFilters] = useState({
    category: 'all',
    sortBy: 'newest',
    dateRange: 'all',
    searchQuery: ''
  })

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const clearFilters = () => {
    const resetFilters = {
      category: 'all',
      sortBy: 'newest',
      dateRange: 'all',
      searchQuery: ''
    }
    setFilters(resetFilters)
    onFilterChange(resetFilters)
  }

  const activeFiltersCount = Object.values(filters).filter(
    f => f !== 'all' && f !== 'newest' && f !== ''
  ).length

  return (
    <div className="mb-8 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between mb-4"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">🔍</span>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Filters</h3>
            {activeFiltersCount > 0 && (
              <p className="text-sm text-pink-600 dark:text-pink-400">
                {activeFiltersCount} filter{activeFiltersCount !== 1 ? 's' : ''} active
              </p>
            )}
          </div>
        </div>
        <span className={`text-2xl transition transform ${expanded ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </button>

      {/* Expanded Filters */}
      {expanded && (
        <div className="space-y-4 border-t border-slate-200 dark:border-slate-700 pt-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
              🔎 Search
            </label>
            <input
              type="text"
              placeholder="Search in titles, content..."
              value={filters.searchQuery}
              onChange={(e) => handleFilterChange('searchQuery', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-pink-500 outline-none"
            />
          </div>

          {/* Category Filter */}
          {categories.length > 0 && (
            <div>
              <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
                📂 Category
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                <button
                  onClick={() => handleFilterChange('category', 'all')}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition ${
                    filters.category === 'all'
                      ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200'
                  }`}
                >
                  All
                </button>
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => handleFilterChange('category', cat)}
                    className={`px-3 py-2 rounded-lg text-sm font-semibold transition whitespace-nowrap ${
                      filters.category === cat
                        ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Sort By */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
              📊 Sort By
            </label>
            <select
              value={filters.sortBy}
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-pink-500 outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="trending">Trending (Most Engaged)</option>
              <option value="mostLiked">Most Liked</option>
              <option value="mostCommented">Most Commented</option>
              <option value="mostViewed">Most Viewed</option>
            </select>
          </div>

          {/* Date Range */}
          <div>
            <label className="block text-sm font-semibold text-slate-900 dark:text-white mb-2">
              📅 Date Range
            </label>
            <select
              value={filters.dateRange}
              onChange={(e) => handleFilterChange('dateRange', e.target.value)}
              className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-pink-500 outline-none"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </select>
          </div>

          {/* Clear Filters */}
          {activeFiltersCount > 0 && (
            <button
              onClick={clearFilters}
              className="w-full px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition"
            >
              ✨ Clear All Filters
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default PostFilter
