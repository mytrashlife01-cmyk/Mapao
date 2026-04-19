import { useState, useEffect, useCallback } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import { CATEGORIES } from '../constants/categories'

const EditPost = () => {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [featuredImage, setFeaturedImage] = useState('')
  const [images, setImages] = useState([])
  const [tags, setTags] = useState('')
  const [category, setCategory] = useState('Tech Writing')
  const [privacy, setPrivacy] = useState('public')
  const [uploading, setUploading] = useState(false)
  const [loading, setLoading] = useState(false)
  const { token } = useAuth()
  const { id } = useParams()
  const navigate = useNavigate()

  const fetchPost = useCallback(async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/posts/${id}`)
      setTitle(response.data.title)
      setContent(response.data.content)
      setFeaturedImage(response.data.featuredImage)
      setImages(response.data.images || [])
      setTags((response.data.tags || []).join(', '))
      setCategory(response.data.category || 'Tech Writing')
      setPrivacy(response.data.privacy || 'public')
    } catch (error) {
      console.error('Failed to fetch post', error)
      toast.error('Failed to fetch post')
      navigate('/admin')
    }
  }, [id, navigate])

  useEffect(() => {
    fetchPost()
  }, [fetchPost])

  const handleUpload = async (file) => {
    if (!file) return
    setUploading(true)
    const formData = new FormData()
    formData.append('image', file)

    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`
        }
      })
      return response.data.url
    } catch (error) {
      console.error('Image upload failed', error)
      toast.error('Image upload failed')
      return ''
    } finally {
      setUploading(false)
    }
  }

  const handleAddImage = async (file, redirectUrl) => {
    const imageUrl = await handleUpload(file)
    if (!imageUrl) return
    setImages(prev => [...prev, { url: imageUrl, redirectUrl }])
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/posts/${id}`, {
        title,
        content,
        featuredImage,
        images,
        tags: tags.split(',').map(tag => tag.trim()).filter(Boolean),
        category,
        privacy
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      toast.success('Post updated successfully!')
      navigate('/admin')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update post')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Edit Post</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-700 mb-2">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>
        <div>
          <label className="block text-gray-700 mb-2">Featured Image URL (or upload local image)</label>
          <input
            type="url"
            value={featuredImage}
            onChange={(e) => setFeaturedImage(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            required
          />
          <label className="block mt-4 text-gray-700 mb-2">Upload Featured Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={async (e) => {
              const file = e.target.files[0]
              if (!file) return
              setUploading(true)
              const imageUrl = await handleUpload(file)
              setUploading(false)
              if (imageUrl) {
                setFeaturedImage(imageUrl)
                toast.success('Featured image uploaded successfully')
              }
            }}
            className="w-full"
          />
          {uploading && <p className="text-sm text-gray-500 mt-2">Uploading image...</p>}
          {featuredImage && (
            <div className="mt-2">
              <img src={featuredImage} alt="Preview" className="h-32 rounded-lg" />
            </div>
          )}
        </div>

        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold mb-2">Post images (click redirect URLs)</h3>
          <label className="block text-gray-700 mb-2">Upload Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={async (e) => {
              const file = e.target.files[0]
              if (!file) return
              const redirectUrl = window.prompt('Optional click redirect URL for this image') || ''
              await handleAddImage(file, redirectUrl)
            }}
            className="w-full"
          />
          {uploading && <p className="text-sm text-gray-500 mt-2">Uploading image...</p>}

          {images.length > 0 && (
            <div className="mt-4 space-y-2">
              {images.map((img, index) => (
                <div key={index} className="flex items-center gap-2 p-2 border rounded-lg">
                  <img src={img.url} alt={`Additional ${index + 1}`} className="h-16 w-16 object-cover rounded" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-700">{img.redirectUrl || 'No redirect URL set'}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setImages(images.filter((_, i) => i !== index))}
                    className="text-red-600 hover:underline"
                  >Remove</button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-3">📂 Post Category</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`p-3 rounded-lg text-sm font-semibold transition ${
                  category === cat
                    ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <p className="text-sm text-gray-600 mb-4">Selected: <span className="font-semibold text-pink-600">{category}</span></p>
        </div>

        <div>
          <label className="block text-gray-700 mb-2">Tags (comma-separated, optional)</label>
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="travel, food, personal"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-gray-700 mb-2">Privacy</label>
          <select
            value={privacy}
            onChange={(e) => setPrivacy(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
          >
            <option value="public">Public</option>
            <option value="friends">Friends</option>
            <option value="private">Private</option>
          </select>
        </div>
        <div>
          <label className="block text-gray-700 mb-2">Content</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={12}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? 'Updating...' : 'Update Post'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/admin')}
            className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default EditPost
