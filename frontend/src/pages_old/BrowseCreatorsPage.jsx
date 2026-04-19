import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'

const BrowseCreatorsPage = () => {
  const [creators, setCreators] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSkill, setSelectedSkill] = useState('')
  const { user } = useAuth()

  const skills = ['Design', 'Development', 'Writing', 'Animation', 'Branding', 'Photography']

  useEffect(() => {
    fetchCreators()
  }, [])

  const fetchCreators = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users?limit=50`)
      setCreators(response.data.users || [])
    } catch (error) {
      console.error('Error fetching creators:', error)
    } finally {
      setLoading(false)
    }
  }

  const [selectedCreatorId, setSelectedCreatorId] = useState('')

  const filteredCreators = creators.filter(creator => {
    const nameMatch = creator.name?.toLowerCase().includes(searchTerm.toLowerCase())
    const bioMatch = creator.bio?.toLowerCase().includes(searchTerm.toLowerCase())
    return nameMatch || bioMatch
  })

  const handleSelectCreator = (creatorId) => {
    setSelectedCreatorId(creatorId)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 dark:from-slate-950 dark:to-purple-900 py-12 animate-fadeInUp">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">👥 Browse Creative Talent</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">Find and connect directly with talented creators across design, development, writing, and more</p>
          {selectedCreatorId && (
            <div className="mt-4 rounded-2xl border border-purple-300 dark:border-purple-600 bg-purple-50 dark:bg-purple-950/50 p-4 text-sm text-purple-900 dark:text-purple-100">
              Selected profile: <span className="font-semibold">{creators.find((creator) => creator._id === selectedCreatorId)?.name || 'Creator'}</span>
            </div>
          )}
        </div>

        {/* Search & Filter */}
        <div className="mb-8 space-y-4">
          <input
            type="text"
            placeholder="Search creators by name or skills..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          />

          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedSkill('')}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                selectedSkill === ''
                  ? 'bg-purple-500 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200'
              }`}
            >
              All Skills
            </button>
            {skills.map(skill => (
              <button
                key={skill}
                onClick={() => setSelectedSkill(skill)}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  selectedSkill === skill
                    ? 'bg-purple-500 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200'
                }`}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>

        {/* Creators Grid */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-200 dark:border-purple-900 border-t-purple-500"></div>
          </div>
        ) : filteredCreators.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-600 dark:text-slate-400 text-lg">No creators found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCreators.map(creator => {
              const isSelected = selectedCreatorId === creator._id
              return (
                <div
                  key={creator._id}
                  className={`bg-white dark:bg-slate-900 rounded-xl border p-6 transition h-full flex flex-col animate-fadeInUp ${isSelected ? 'border-purple-500 shadow-lg' : 'border-slate-200 dark:border-slate-800 hover:shadow-lg'}`}
                >
                  {/* Avatar */}
                  <div className="mb-4 flex justify-center">
                    <img
                      src={creator.avatar || 'https://via.placeholder.com/80'}
                      alt={creator.name}
                      className="w-16 h-16 rounded-full object-cover border-4 border-purple-200 dark:border-purple-900"
                    />
                  </div>

                  {/* Info */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white text-center mb-1">{creator.name}</h3>
                  <p className="text-sm text-purple-600 dark:text-purple-400 text-center font-semibold mb-3">@{creator.username}</p>

                  {/* Bio */}
                  <p className="text-sm text-slate-600 dark:text-slate-400 text-center mb-4 flex-1">
                    {creator.bio || 'Creative professional'}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-2 mb-4 text-center text-xs">
                    <div className="bg-purple-50 dark:bg-purple-900/30 rounded-lg p-2">
                      <div className="font-bold text-purple-600 dark:text-purple-400">{creator.followers?.length || 0}</div>
                      <div className="text-slate-600 dark:text-slate-400">Followers</div>
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-900/30 rounded-lg p-2">
                      <div className="font-bold text-blue-600 dark:text-blue-400">4.8</div>
                      <div className="text-slate-600 dark:text-slate-400">Rating</div>
                    </div>
                  </div>

                  <div className="grid gap-3">
                    <button
                      type="button"
                      onClick={() => handleSelectCreator(creator._id)}
                      className={`w-full px-4 py-2 rounded-lg font-semibold transition ${isSelected ? 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white border border-purple-500' : 'bg-purple-500 text-white hover:bg-purple-600'}`}
                    >
                      {isSelected ? 'Selected profile' : 'Select profile'}
                    </button>
                    <Link
                      to={`/profile/${creator._id}`}
                      className="w-full inline-flex items-center justify-center px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                    >
                      💬 View Profile
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default BrowseCreatorsPage
