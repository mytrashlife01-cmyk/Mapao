import { useState, useEffect } from 'react'
import axios from 'axios'
import FollowersList from './FollowersList'

const CreatorStats = ({ userId }) => {
  const [stats, setStats] = useState({
    posts: 0,
    followers: 0,
    following: 0
  })
  const [loading, setLoading] = useState(true)
  const [showFollowersModal, setShowFollowersModal] = useState(false)
  const [modalType, setModalType] = useState('followers')

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch user data to get followers/following
        const userResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/users/${userId}`
        )
        
        // Fetch user posts count
        const postsResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/posts?author=${userId}`
        )

        setStats({
          posts: Array.isArray(postsResponse.data) ? postsResponse.data.length : 0,
          followers: userResponse.data.followers?.length || 0,
          following: userResponse.data.following?.length || 0
        })
      } catch (error) {
        console.error('Error fetching stats:', error)
      } finally {
        setLoading(false)
      }
    }

    if (userId) {
      fetchStats()
    }
  }, [userId])

  const openModal = (type) => {
    setModalType(type)
    setShowFollowersModal(true)
  }

  if (loading) {
    return <div className="text-slate-500">Loading...</div>
  }

  return (
    <>
      <div className="flex gap-6 py-4 justify-center">
        <div className="text-center">
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {stats.posts}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400">Posts</div>
        </div>
        <button
          onClick={() => openModal('followers')}
          className="text-center hover:opacity-75 transition"
        >
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {stats.followers}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400 hover:text-pink-500">Followers</div>
        </button>
        <button
          onClick={() => openModal('following')}
          className="text-center hover:opacity-75 transition"
        >
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {stats.following}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400 hover:text-pink-500">Following</div>
        </button>
      </div>

      <FollowersList 
        userId={userId} 
        type={modalType}
        isOpen={showFollowersModal}
        onClose={() => setShowFollowersModal(false)}
      />
    </>
  )
}

export default CreatorStats
