import { useEffect, useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import AdminLayout from '../components/Layout/AdminLayout'
import { useAuth } from '../context/AuthContext'

const CommentsManagement = () => {
  const { token } = useAuth()
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState('')

  const loadComments = async () => {
    try {
      const posts = (await axios.get(`${import.meta.env.VITE_API_URL}/posts`)).data.posts || []
      const allComments = []
      for (const post of posts) {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/comments/${post._id}`)
        const postComments = (res.data || []).map(c => ({ ...c, postTitle: post.title }))
        allComments.push(...postComments)
      }
      setComments(allComments)
    } catch (error) {
      console.error('Failed to load comments', error)
      toast.error('Failed to load comments')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadComments() }, [])

  const deleteComment = async (id) => {
    try {
      if (!window.confirm('Delete this comment? This action cannot be undone.')) return
      setDeletingId(id)
      await axios.delete(`${import.meta.env.VITE_API_URL}/comments/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setComments((prev) => prev.filter((comment) => comment._id !== id))
      toast.success('Comment deleted')
    } catch (error) {
      console.error('Delete comment failed', error)
      toast.error('Delete failed')
    } finally {
      setDeletingId('')
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Comments Management</h2>
        {loading ? (
          <p className="text-gray-500">Loading comments...</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {comments.length === 0 ? (
              <div className="rounded-xl bg-white p-6 shadow-md">No comments found.</div>
            ) : comments.map((comment) => (
              <article
                key={comment._id}
                className="rounded-xl bg-white p-5 shadow-sm border border-gray-100"
              >
                <div className="flex justify-between items-center gap-2 mb-3">
                  <div>
                    <p className="font-semibold text-slate-800">{comment.authorName || 'Guest'}</p>
                    <p className="text-xs text-gray-500">{comment.postTitle}</p>
                  </div>
                  <p className="text-xs text-gray-400">{new Date(comment.createdAt).toLocaleString()}</p>
                </div>
                <p className="text-gray-700 mb-4">{comment.content}</p>
                <button
                  onClick={() => deleteComment(comment._id)}
                  disabled={deletingId === comment._id}
                  className="rounded-lg bg-red-500 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-600 disabled:opacity-50"
                >
                  {deletingId === comment._id ? 'Deleting...' : 'Delete'}
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  )
}

export default CommentsManagement
