// Single source of truth for all post categories
export const CATEGORIES = [
  'Tech Writing',
  'Design Stories',
  'Animation',
  'Branding',
  'Case Studies',
  'Tutorials',
  'Industry News',
  'Inspiration'
]

export const getCategoryEmoji = (category) => {
  const emojiMap = {
    'Tech Writing': '💻',
    'Design Stories': '🎨',
    'Animation': '🎬',
    'Branding': '🏷️',
    'Case Studies': '📊',
    'Tutorials': '📚',
    'Industry News': '📰',
    'Inspiration': '✨'
  }
  return emojiMap[category] || '📂'
}

export const getCategoryGradient = (category) => {
  const gradientMap = {
    'Tech Writing': 'from-blue-500/20 to-purple-500/20',
    'Design Stories': 'from-pink-500/20 to-purple-500/20',
    'Animation': 'from-orange-500/20 to-red-500/20',
    'Branding': 'from-indigo-500/20 to-blue-500/20',
    'Case Studies': 'from-green-500/20 to-emerald-500/20',
    'Tutorials': 'from-yellow-500/20 to-orange-500/20',
    'Industry News': 'from-slate-500/20 to-gray-500/20',
    'Inspiration': 'from-pink-500/20 to-rose-500/20'
  }
  return gradientMap[category] || 'from-slate-500/20 to-gray-500/20'
}
