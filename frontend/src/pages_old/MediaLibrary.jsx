import { useState, useEffect } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import AdminLayout from '../components/Layout/AdminLayout'

const MediaLibrary = () => {
  const [images, setImages] = useState([])
  const [uploading, setUploading] = useState(false)

  const loadMedia = async () => {
    try {
      const posts = (await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/posts`)).data.posts || []
      const all = posts.flatMap(p => (p.images || []).map(i => ({ ...i, postTitle: p.title })))
      setImages(all)
    } catch (error) {
      console.error('Failed to load media', error)
      toast.error('Failed to load media')
    }
  }

  useEffect(() => { loadMedia() }, [])

  const handleUpload = async (event) => {
    const file = event.target.files[0]
    if (!file) return

    setUploading(true)
    const fd = new FormData()
    fd.append('image', file)

    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/upload`, fd, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}`, 'Content-Type': 'multipart/form-data' }
      })
      setImages([...(images || []), { url: response.data.url, redirectUrl: '' }])
      toast.success('Media uploaded')
    } catch (error) {
      console.error('Upload failed', error)
      toast.error('Upload failed')
    } finally {
      setUploading(false)
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-4">
        <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm dark:bg-slate-800">
          <h2 className="text-xl font-semibold">Media Library</h2>
          <label className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700">
            {uploading ? 'Uploading...' : 'Upload Image'}
            <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
          </label>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img, index) => (
            <div key={index} className="rounded-xl bg-white p-3 shadow-sm dark:bg-slate-800">
              <img src={img.url} alt={`media-${index}`} className="h-32 w-full object-cover rounded-md" />
              <p className="mt-2 truncate text-sm text-slate-600 dark:text-slate-300">{img.url}</p>
              <p className="text-xs text-slate-500">{img.postTitle || 'No post'}</p>
              <button className="mt-2 text-blue-600" onClick={() => navigator.clipboard.writeText(img.url)}>Copy URL</button>
            </div>
          ))}
          {images.length === 0 && <p className="text-slate-500">No media yet.</p>}
        </div>
      </div>
    </AdminLayout>
  )
}

export default MediaLibrary
