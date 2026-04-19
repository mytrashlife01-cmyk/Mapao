import { useState, useEffect } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const PostDraftsPage = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [drafts, setDrafts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchDrafts()
    }
  }, [user])

  const fetchDrafts = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/posts/drafts/all`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token') || sessionStorage.getItem('token')}` }
        }
      )
      setDrafts(response.data.drafts || [])
    } catch (error) {
      console.error('Error fetching drafts:', error)
      toast.error('Failed to load drafts')
    } finally {
      setLoading(false)
    }
  }

  const handlePublish = async (draftId) => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/posts/${draftId}/publish`,
        {},
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token') || sessionStorage.getItem('token')}` }
        }
      )
      toast.success('Post published!')
      setDrafts(drafts.filter(d => d._id !== draftId))
    } catch (error) {
      console.error('Error publishing draft:', error)
      toast.error('Failed to publish post')
    }
  }

  const handleDelete = async (draftId) => {
    if (!window.confirm('Delete this draft?')) return

    try {
      await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/posts/${draftId}`,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem('token') || sessionStorage.getItem('token')}` }
        }
      )
      toast.success('Draft deleted')
      setDrafts(drafts.filter(d => d._id !== draftId))
    } catch (error) {
      console.error('Error deleting draft:', error)
      toast.error('Failed to delete draft')
    }
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <p className="text-xl text-slate-600">Please <Link to="/login" className="text-pink-600 font-bold">login</Link> to view drafts</p>
      </div>
    )
  }

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white">📝 Drafts</h1>
        <Link
          to="/create-post"
          className="px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 font-semibold transition"
        >
          + New Post
        </Link>
      </div>

      {drafts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-2xl text-slate-600 dark:text-slate-400 mb-4">No drafts yet</p>
          <p className="text-slate-500 dark:text-slate-400 mb-6">Start writing a new post</p>
          <Link
            to="/create-post"
            className="inline-block px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 font-semibold"
          >
            Create Post
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {drafts.map(draft => (
            <div
              key={draft._id}
              className="border border-slate-200 dark:border-slate-800 rounded-lg p-4 bg-white dark:bg-slate-900 hover:shadow-md transition"
            >
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {draft.title || 'Untitled Draft'}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 line-clamp-2 mb-3">
                    {draft.content?.replace(/<[^>]*>/g, '') || 'No content yet'}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-500">
                    Last updated {new Date(draft.updatedAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/edit-post/${draft._id}`)}
                    className="px-4 py-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/50 font-medium transition text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handlePublish(draft._id)}
                    className="px-4 py-2 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/50 font-medium transition text-sm"
                  >
                    Publish
                  </button>
                  <button
                    onClick={() => handleDelete(draft._id)}
                    className="px-4 py-2 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 font-medium transition text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default PostDraftsPage
