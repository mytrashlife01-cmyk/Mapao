import { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import LikeButton from './LikeButton'

const CommentsSection = ({ postId }) => {
  const { user } = useAuth()
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [replyingTo, setReplyingTo] = useState(null)
  const [replyText, setReplyText] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const getToken = () => localStorage.getItem('token') || sessionStorage.getItem('token')

  useEffect(() => {
    fetchComments()
  }, [postId])

  const fetchComments = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/comments/${postId}`
      )
      setComments(response.data)
    } catch (error) {
      console.error('Error fetching comments:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddComment = async (e) => {
    e.preventDefault()
    if (!newComment.trim()) return

    if (!user) {
      toast.error('Please login to comment')
      return
    }

    const token = getToken()
    if (!token) {
      toast.error('Authentication error. Please login again.')
      return
    }

    setSubmitting(true)
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/comments`,
        { postId, content: newComment },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      )

      setComments([response.data, ...comments])
      setNewComment('')
      toast.success('Comment posted!')
    } catch (error) {
      console.error('Error posting comment:', error.response?.data || error.message)
      toast.error(error.response?.data?.message || 'Failed to post comment')
    } finally {
      setSubmitting(false)
    }
  }

  const handleAddReply = async (e, parentCommentId) => {
    e.preventDefault()
    if (!replyText.trim()) return

    if (!user) {
      toast.error('Please login to reply')
      return
    }

    const token = getToken()
    if (!token) {
      toast.error('Authentication error. Please login again.')
      return
    }

    setSubmitting(true)
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/comments`,
        { postId, content: replyText, parentCommentId },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      )

      // Add reply to parent comment
      setComments(
        comments.map(comment =>
          comment._id === parentCommentId
            ? {
                ...comment,
                replies: [...(comment.replies || []), response.data]
              }
            : comment
        )
      )

      setReplyingTo(null)
      setReplyText('')
      toast.success('Reply posted!')
    } catch (error) {
      console.error('Error posting reply:', error.response?.data || error.message)
      toast.error(error.response?.data?.message || 'Failed to post reply')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <div className="text-center py-8 text-slate-500">Loading comments...</div>
  }

  return (
    <div className="space-y-6">
      {/* Add Comment Form */}
      {user ? (
        <form onSubmit={handleAddComment} className="space-y-3">
          <div className="flex gap-3">
            <img
              src={user.avatar || 'https://via.placeholder.com/40'}
              alt={user.name}
              className="h-10 w-10 rounded-full object-cover"
            />
            <div className="flex-1">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write a comment..."
                className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none"
                rows="2"
              />
              <div className="mt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={!newComment.trim() || submitting}
                  className="px-4 py-2 rounded-lg bg-pink-500 hover:bg-pink-600 text-white font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Posting...' : 'Post'}
                </button>
              </div>
            </div>
          </div>
        </form>
      ) : (
        <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-lg text-center">
          <p className="text-slate-600 dark:text-slate-300">
            <a href="/login" className="text-pink-500 font-semibold hover:underline">
              Login
            </a>
            {' '}to post a comment
          </p>
        </div>
      )}

      {/* Comments List */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-center py-8 text-slate-500">No comments yet. Be the first!</p>
        ) : (
          comments.map((comment) => (
            <div key={comment._id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 bg-slate-50 dark:bg-slate-800">
              {/* Comment */}
              <div className="flex gap-3">
                <img
                  src={comment.author?.avatar || 'https://via.placeholder.com/40'}
                  alt={comment.author?.name}
                  className="h-10 w-10 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-slate-900 dark:text-white">
                      {comment.author?.name}
                    </h4>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {new Date(comment.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 mt-1">{comment.content}</p>
                  
                  <div className="flex items-center gap-3 mt-3">
                    <LikeButton
                      postId={comment._id}
                      initialLikes={comment.likes?.length || 0}
                      initialLiked={user && comment.likes?.includes(user._id)}
                    />
                    <button
                      onClick={() => setReplyingTo(replyingTo === comment._id ? null : comment._id)}
                      className="text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-medium"
                    >
                      💬 Reply
                    </button>
                  </div>

                  {/* Reply Form */}
                  {replyingTo === comment._id && user && (
                    <form
                      onSubmit={(e) => handleAddReply(e, comment._id)}
                      className="mt-3 space-y-2 pl-3 border-l-2 border-pink-300"
                    >
                      <textarea
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Write a reply..."
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none text-sm"
                        rows="2"
                      />
                      <div className="flex gap-2 justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            setReplyingTo(null)
                            setReplyText('')
                          }}
                          className="px-3 py-1 text-sm rounded-lg border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={!replyText.trim() || submitting}
                          className="px-3 py-1 text-sm rounded-lg bg-pink-500 hover:bg-pink-600 text-white font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {submitting ? 'Posting...' : 'Reply'}
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Replies */}
                  {comment.replies && comment.replies.length > 0 && (
                    <div className="mt-4 space-y-3 pl-3 border-l-2 border-slate-300 dark:border-slate-600">
                      {comment.replies.map((reply) => (
                        <div key={reply._id} className="flex gap-2">
                          <img
                            src={reply.author?.avatar || 'https://via.placeholder.com/32'}
                            alt={reply.author?.name}
                            className="h-8 w-8 rounded-full object-cover flex-shrink-0"
                          />
                          <div className="flex-1">
                            <h5 className="font-semibold text-sm text-slate-900 dark:text-white">
                              {reply.author?.name}
                            </h5>
                            <p className="text-sm text-slate-700 dark:text-slate-300">{reply.content}</p>
                            <span className="text-xs text-slate-500 dark:text-slate-400">
                              {new Date(reply.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default CommentsSection
