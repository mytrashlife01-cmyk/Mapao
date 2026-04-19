import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import toast from 'react-hot-toast'
import AdminLayout from '../components/Layout/AdminLayout'

const PostsManagement = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [privacyFilter, setPrivacyFilter] = useState('all')
  const navigate = useNavigate()

  const fetchPosts = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/posts`)
      setPosts(response.data.posts || [])
    } catch (error) {
      console.error('Failed to load posts', error)
      toast.error('Failed to load posts')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchPosts() }, [])

  const handleDelete = async (postId) => {
    if (!window.confirm('Delete this post permanently?')) return
    try {
      await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/posts/${postId}`, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })
      toast.success('Post deleted')
      setPosts(posts.filter(p => p._id !== postId))
    } catch (error) {
      console.error('Failed to delete post', error)
      toast.error('Failed to delete post')
    }
  }

  const filteredPosts = posts
    .filter(post => privacyFilter === 'all' ? true : post.privacy === privacyFilter)
    .filter(post => post.title.toLowerCase().includes(search.toLowerCase()) || post.content.toLowerCase().includes(search.toLowerCase()))

  return (
    <AdminLayout>
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4 bg-white p-4 rounded-xl shadow-sm dark:bg-slate-800">
          <h2 className="text-xl font-semibold">Posts Management</h2>
          <button onClick={() => navigate('/create-post')} className="rounded-lg bg-indigo-600 px-4 py-2 text-white">Add New Post</button>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm dark:bg-slate-800">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search posts..." className="w-full md:w-1/3 border rounded-lg px-3 py-2" />
            <select value={privacyFilter} onChange={(e) => setPrivacyFilter(e.target.value)} className="border rounded-lg px-3 py-2">
              <option value="all">All visibility</option>
              <option value="public">Public</option>
              <option value="friends">Friends</option>
              <option value="private">Private</option>
            </select>
          </div>

          {loading ? <div>Loading...</div> : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700">
                    <th className="py-2">Title</th>
                    <th className="py-2">Author</th>
                    <th className="py-2">Date</th>
                    <th className="py-2">Likes</th>
                    <th className="py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPosts.map(post => (
                    <tr key={post._id} className="border-b border-slate-100 dark:border-slate-700">
                      <td className="py-2">{post.title}</td>
                      <td className="py-2">{post.author?.name || 'Unknown'}</td>
                      <td className="py-2">{new Date(post.createdAt).toLocaleDateString()}</td>
                      <td className="py-2">{post.likes?.length || 0}</td>
                      <td className="py-2 flex gap-2">
                        <Link to={`/edit-post/${post._id}`} className="text-blue-600">Edit</Link>
                        <button onClick={() => handleDelete(post._id)} className="text-red-600">Delete</button>
                      </td>
                    </tr>
                  ))}
                  {filteredPosts.length === 0 && <tr><td colSpan="5" className="py-4 text-center text-slate-500">No posts found</td></tr>}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}

export default PostsManagement
