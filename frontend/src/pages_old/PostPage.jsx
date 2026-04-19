import { useState, useEffect, useCallback } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import LikeButton from '../components/LikeButton'
import CommentsSection from '../components/CommentsSection'

const PostPage = () => {
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, token } = useAuth()

  const fetchPost = useCallback(async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/posts/${id}`)
      setPost(response.data)
      
      // Track view (works for public posts even without authentication)
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/posts/${id}/view`, {}, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      }).catch(err => console.log('View tracking failed:', err))
    } catch (error) {
      console.error('Error fetching post:', error)
    } finally {
      setLoading(false)
    }
  }, [id, token])

  useEffect(() => {
    fetchPost()
  }, [fetchPost])

  const handleDeletePost = async () => {
    if (!user) {
      toast.error('Login required')
      return
    }
    if (window.confirm('Delete this post?')) {
      try {
        await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/posts/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        toast.success('Post deleted')
        navigate('/')
      } catch (error) {
        console.error('Failed to delete post', error)
        toast.error('Failed to delete post')
      }
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <div className="animate-pulse text-4xl mb-4">📖</div>
          <p className="text-slate-600 dark:text-slate-300">Loading post...</p>
        </div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center card p-8">
          <div className="text-5xl mb-4">😞</div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Post Not Found</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-4">The post you're looking for doesn't exist.</p>
          <Link to="/" className="btn-brand">← Back Home</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <article className="animate-fadeInUp">
        {/* Featured Image */}
        <div className="relative mb-8 rounded-2xl overflow-hidden shadow-2xl group h-96">
          <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
          {/* Category Badge */}
          {post.category && (
            <div className="absolute top-6 left-6 badge badge-primary text-base">
              <span className="mr-2">📂</span>
              {post.category}
            </div>
          )}
        </div>

        {/* Title */}
        <h1 className="text-5xl font-black bg-gradient-to-r from-purple-600 to-red-600 bg-clip-text text-transparent mb-4 leading-tight">
          {post.title}
        </h1>

        {/* Metadata */}
        <div className="flex items-center justify-between mb-8 pb-8 border-b border-slate-200 dark:border-slate-700 flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <img src={post.author?.avatar} alt={post.author?.name} className="w-14 h-14 rounded-full border-2 border-purple-200 dark:border-purple-800 object-cover" />
            <div>
              <Link to={`/profile/${post.author?._id}`} className="font-bold text-slate-900 dark:text-white hover:text-purple-600 dark:hover:text-purple-400 text-lg">
                {post.author?.name}
              </Link>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                📅 {new Date(post.createdAt).toLocaleDateString()} at {new Date(post.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>

          {user && user._id === post.author?._id && (
            <div className="flex gap-2">
              <button onClick={() => navigate(`/edit-post/${id}`)} className="btn-secondary text-sm">✏️ Edit</button>
              <button onClick={handleDeletePost} className="px-4 py-2 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 transition font-semibold text-sm">🗑️ Delete</button>
            </div>
          )}
        </div>

        {/* Tags & Category */}
        <div className="flex gap-2 items-center mb-8 flex-wrap">
          {post.category && (
            <span className="badge badge-primary">{post.category}</span>
          )}
          <span className="badge badge-secondary">{post.privacy}</span>
          {post.tags?.map((tag) => (
            <span key={tag} className="badge badge-accent">#{tag}</span>
          ))}
        </div>

        {/* Content */}
        <div className="prose prose-lg dark:prose-invert max-w-none mb-8 text-slate-700 dark:text-slate-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: post.content }} />

        {/* Additional Images */}
        {post.images?.length > 0 && (
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">📸 Gallery</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {post.images.map((img, index) => (
                <a
                  key={index}
                  href={img.redirectUrl || '#'}
                  target={img.redirectUrl ? '_blank' : '_self'}
                  rel="noreferrer"
                  className="card group overflow-hidden hover:shadow-xl transition-all"
                >
                  <img src={img.url} alt={`post-image-${index}`} className="h-48 w-full object-cover group-hover:scale-110 transition duration-300" />
                  {img.redirectUrl && (
                    <p className="text-sm p-3 text-purple-600 dark:text-purple-400 font-semibold group-hover:text-purple-700">
                      🔗 {img.redirectUrl.substring(0, 40)}...
                    </p>
                  )}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="card bg-gradient-to-r from-purple-50 to-red-50 dark:from-purple-900/20 dark:to-red-900/20 border border-purple-100 dark:border-purple-800 mb-8">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-3xl font-black text-slate-900 dark:text-white">{post.viewCount || post.views?.length || 0}</div>
              <div className="text-sm text-slate-600 dark:text-slate-400 mt-2">👁️ Views</div>
            </div>
            <div className="text-center border-l border-r border-slate-200 dark:border-slate-700">
              <div className="text-3xl font-black text-red-600 dark:text-red-400">{post.likes?.length || 0}</div>
              <div className="text-sm text-slate-600 dark:text-slate-400 mt-2">❤️ Likes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-purple-600 dark:text-purple-400">{post.comments?.length || 0}</div>
              <div className="text-sm text-slate-600 dark:text-slate-400 mt-2">💬 Comments</div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4 mb-12">
          <LikeButton 
            postId={id} 
            initialLikes={post.likes?.length || 0} 
            initialLiked={post.likes?.includes(user?._id) || false}
          />
        </div>
      </article>

      {/* Comments Section */}
      <section className="mt-12 animate-fadeInUp">
        <CommentsSection postId={id} />
      </section>
    </div>
  )
}

export default PostPage
