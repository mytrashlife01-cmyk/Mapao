import { useState, useEffect, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import FollowButton from '../components/FollowButton'
import CreatorStats from '../components/CreatorStats'

const ProfilePage = () => {
  const [user, setUser] = useState(null)
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({ name: '', avatar: '', bio: '' })
  const [isFollowing, setIsFollowing] = useState(false)
  const { id } = useParams()
  const { user: authUser } = useAuth()

  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light')

  const applyTheme = (next) => {
    setTheme(next)
    if (next === 'dark') {
      document.documentElement.classList.remove('theme-brand')
      document.documentElement.classList.add('dark')
    } else if (next === 'brand') {
      document.documentElement.classList.remove('dark')
      document.documentElement.classList.add('theme-brand')
    } else {
      document.documentElement.classList.remove('dark', 'theme-brand')
    }
    localStorage.setItem('theme', next)
  }

  const fetchUser = useCallback(async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/users/${id}`)
      setUser(response.data)
      setEditData({
        name: response.data.name || '',
        avatar: response.data.avatar || '',
        bio: response.data.bio || ''
      })
      // Check if current user is following this user
      if (authUser && authUser._id !== id) {
        setIsFollowing(response.data.followers?.includes(authUser._id) || false)
      }
    } catch (error) {
      console.error('Error fetching user:', error)
    }
  }, [id, authUser])

  const fetchUserPosts = useCallback(async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/users/${id}/posts`)
      setPosts(response.data)
    } catch (error) {
      console.error('Error fetching posts:', error)
    } finally {
      setLoading(false)
    }
  }, [id])

  const handleSave = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.put(`${import.meta.env.VITE_API_URL}/users/${id}`, editData, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setUser(response.data)
      setIsEditing(false)
      toast.success('Profile updated successfully')
    } catch (error) {
      console.error('Profile update error', error.response?.data || error.message)
      toast.error('Failed to update profile')
    }
  }

  useEffect(() => {
    fetchUser()
    fetchUserPosts()
  }, [fetchUser, fetchUserPosts])

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>
  }

  if (!user) {
    return <div className="text-center py-12">User not found</div>
  }

  const isCurrentUser = authUser?._id === user._id

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="glass-card rounded-xl shadow-lg p-8 mb-8 text-center">
        <img src={user.avatar} alt={user.name} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" />
        {!isEditing ? (
          <>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">{user.name}</h1>
            <p className="text-gray-600 dark:text-gray-400">{user.email}</p>
            {user.bio && <p className="text-gray-700 dark:text-gray-300 mt-4">{user.bio}</p>}
            
            {/* Creator Stats */}
            <CreatorStats userId={id} />
            
            <div className="flex gap-4 justify-center mt-6">
              {isCurrentUser ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 font-semibold transition"
                >
                  ✎ Edit Profile
                </button>
              ) : (
                <FollowButton 
                  userId={id} 
                  isFollowing={isFollowing}
                  onFollowChange={setIsFollowing}
                />
              )}
            </div>
            {isCurrentUser && (
              <div className="mt-4 text-left">
                <label className="block text-sm font-semibold mb-2">Theme</label>
                <select
                  value={theme}
                  onChange={(e) => applyTheme(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="brand">Brand</option>
                </select>
              </div>
            )}
          </>
        ) : (
          <div className="space-y-4">
            <input
              type="text"
              value={editData.name}
              onChange={(e) => setEditData({ ...editData, name: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
              placeholder="Name"
            />
            <input
              type="text"
              value={editData.avatar}
              onChange={(e) => setEditData({ ...editData, avatar: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
              placeholder="Avatar URL"
            />
            <textarea
              value={editData.bio}
              onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
              rows="3"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
              placeholder="Bio"
            />
            <div className="flex gap-2 justify-center">
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      <h2 className="text-2xl font-bold text-gray-800 mb-6">Posts by {user.name}</h2>
      
      {posts.length === 0 ? (
        <p className="text-gray-500 text-center">No posts yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <Link to={`/post/${post._id}`} key={post._id} className="group">
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <img src={post.featuredImage} alt={post.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 mb-2">{post.title}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProfilePage