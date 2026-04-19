import { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

const NotificationsPage = () => {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const token = localStorage.getItem('token') || sessionStorage.getItem('token')

  useEffect(() => {
    fetchNotifications()
  }, [])

  const fetchNotifications = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/notifications`,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setNotifications(response.data.notifications || [])
    } catch (error) {
      console.error('Error fetching notifications:', error)
    } finally {
      setLoading(false)
    }
  }

  const markAsRead = async (notificationId) => {
    try {
      await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/notifications/${notificationId}/read`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      )
      // Update local state
      setNotifications(
        notifications.map(n =>
          n._id === notificationId ? { ...n, isRead: true } : n
        )
      )
    } catch (error) {
      console.error('Error marking notification as read:', error)
    }
  }

  const markAllAsRead = async () => {
    try {
      await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/notifications/mark-all-read`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setNotifications(notifications.map(n => ({ ...n, isRead: true })))
    } catch (error) {
      console.error('Error marking all as read:', error)
    }
  }

  const deleteNotification = async (notificationId) => {
    try {
      await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/notifications/${notificationId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setNotifications(notifications.filter(n => n._id !== notificationId))
    } catch (error) {
      console.error('Error deleting notification:', error)
    }
  }

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-slate-600 dark:text-slate-400">Please login to view notifications</p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-slate-600 dark:text-slate-400">Loading notifications...</p>
      </div>
    )
  }

  return (
    <>
      <style>{`
        .notifications-scroll::-webkit-scrollbar {
          width: 8px;
        }
        .notifications-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .notifications-scroll::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #ec4899, #f43f5e);
          border-radius: 10px;
          cursor: pointer;
        }
        .notifications-scroll::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #db2777, #e11d48);
          box-shadow: 0 0 10px rgba(236, 72, 153, 0.5);
        }
        .dark .notifications-scroll::-webkit-scrollbar-track {
          background: rgba(30, 41, 59, 0.5);
        }
      `}</style>
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">🔔 Notifications</h1>
          {notifications.some(n => !n.isRead) && (
            <button
              onClick={markAllAsRead}
              className="text-sm text-pink-600 dark:text-pink-400 hover:text-pink-700 dark:hover:text-pink-300 font-semibold"
            >
              Mark all read
            </button>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-600 dark:text-slate-400 text-lg">No notifications yet</p>
            <p className="text-slate-500 dark:text-slate-500 mt-2">When you get likes, comments, or follows, they'll show up here</p>
          </div>
        ) : (
          <div className="space-y-2 notifications-scroll max-h-[calc(100vh-200px)] overflow-y-auto">
          {notifications.map(notification => (
            <Link
              key={notification._id}
              to={notification.post ? `/post/${notification.post._id}` : '#'}
              className={`block p-4 rounded-lg border transition cursor-pointer hover:shadow-md ${
                notification.isRead
                  ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                  : 'bg-pink-50 dark:bg-slate-800/50 border-pink-200 dark:border-slate-700 hover:bg-pink-100 dark:hover:bg-slate-800'
              }`}
              onClick={() => !notification.isRead && markAsRead(notification._id)}
            >
              <div className="flex gap-4 items-start">
                {/* Avatar */}
                {notification.initiator?.avatar && (
                  <img
                    src={notification.initiator.avatar}
                    alt={notification.initiator.name}
                    className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                  />
                )}

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">
                          {notification.initiator?.name || 'User'}
                        </span>
                        <span className="text-2xl">
                          {notification.type === 'like' && '❤️'}
                          {notification.type === 'comment' && '💬'}
                          {notification.type === 'reply' && '↩️'}
                          {notification.type === 'follow' && '👥'}
                          {notification.type === 'mention' && '📢'}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                        {notification.message}
                      </p>
                      
                      {/* Post Indicator */}
                      {notification.post && (
                        <div className="mt-2 p-2 bg-slate-100 dark:bg-slate-700 rounded text-xs text-slate-700 dark:text-slate-300 line-clamp-2">
                          📄 Post: <span className="font-semibold">{notification.post.title}</span>
                        </div>
                      )}
                      
                      <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">
                        {new Date(notification.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 flex-shrink-0">
                      {!notification.isRead && (
                        <button
                          onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            markAsRead(notification._id)
                          }}
                          className="px-2 py-1 text-xs bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white rounded hover:bg-slate-300 dark:hover:bg-slate-600 transition"
                        >
                          ✓
                        </button>
                      )}
                      <button
                        onClick={(e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          deleteNotification(notification._id)
                        }}
                        className="px-2 py-1 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
      </div>
    </>
  )
}

export default NotificationsPage
