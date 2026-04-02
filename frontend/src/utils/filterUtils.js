// Utility function to apply filters to posts
export const applyFilters = (posts, filters) => {
  let filtered = [...posts]

  // 1. Search filter
  if (filters.searchQuery && filters.searchQuery.trim()) {
    const query = filters.searchQuery.toLowerCase()
    filtered = filtered.filter(post =>
      post.title?.toLowerCase().includes(query) ||
      post.content?.toLowerCase().includes(query) ||
      post.tags?.some(tag => tag.toLowerCase().includes(query)) ||
      post.author?.name?.toLowerCase().includes(query)
    )
  }

  // 2. Category filter
  if (filters.category && filters.category !== 'all') {
    filtered = filtered.filter(post => post.category === filters.category)
  }

  // 3. Date range filter
  if (filters.dateRange && filters.dateRange !== 'all') {
    const now = new Date()
    
    filtered = filtered.filter(post => {
      const postDate = new Date(post.createdAt)
      
      switch (filters.dateRange) {
        case 'today':
          return postDate.toDateString() === now.toDateString()
        case 'week':
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
          return postDate >= weekAgo
        case 'month':
          const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
          return postDate >= monthAgo
        case 'year':
          const yearAgo = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000)
          return postDate >= yearAgo
        default:
          return true
      }
    })
  }

  // 4. Sort filter
  if (filters.sortBy) {
    switch (filters.sortBy) {
      case 'newest':
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        break
      case 'oldest':
        filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
        break
      case 'trending':
        filtered.sort((a, b) => {
          const engagementA = (a.likes?.length || 0) + (a.comments?.length || 0) + (a.viewCount || 0)
          const engagementB = (b.likes?.length || 0) + (b.comments?.length || 0) + (b.viewCount || 0)
          return engagementB - engagementA
        })
        break
      case 'mostLiked':
        filtered.sort((a, b) => (b.likes?.length || 0) - (a.likes?.length || 0))
        break
      case 'mostCommented':
        filtered.sort((a, b) => (b.comments?.length || 0) - (a.comments?.length || 0))
        break
      case 'mostViewed':
        filtered.sort((a, b) => (b.viewCount || 0) - (a.viewCount || 0))
        break
      default:
        break
    }
  }

  // Exclude drafts
  filtered = filtered.filter(post => !post.isDraft)

  return filtered
}
