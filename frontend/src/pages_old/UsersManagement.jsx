import { useEffect, useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import AdminLayout from '../components/Layout/AdminLayout'

const UsersManagement = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  const loadUsers = async () => {
    try {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users/list`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      setUsers(res.data || [])
    } catch (error) {
      console.error('Failed to load users', error)
      toast.error(error.response?.data?.message || 'Failed to load users')
    } finally {
      setLoading(false)
    }
  }

  const deleteUser = async (id) => {
    try {
      await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/users/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      setUsers(users.filter(u => u._id !== id))
      toast.success('User removed')
    } catch (error) {
      console.error('Could not remove user', error)
      toast.error('Could not remove user')
    }
  }

  useEffect(() => { loadUsers() }, [])

  return (
    <AdminLayout>
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Users Management</h2>
        {loading ? <p>Loading users...</p> : (
          <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-slate-800">
            {users.length === 0 && <p>No users found.</p>}
            <ul className="space-y-2">
              {users.map((user) => (
                <li key={user._id} className="flex items-center justify-between border-b border-slate-200 py-2 last:border-none dark:border-slate-700">
                  <div>
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-sm text-slate-500">{user.email}</p>
                  </div>
                  <button onClick={() => deleteUser(user._id)} className="rounded bg-red-500 px-2 py-1 text-white">Delete</button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}

export default UsersManagement
