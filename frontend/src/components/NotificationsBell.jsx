import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'

const NotificationsBell = () => {
  const { user, token } = useAuth()
  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [showDropdown, setShowDropdown] = useState(false)
  const [loading, setLoading] = useState(false)

  const fetchNotifications = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/notifications`,
        {
          headers: { Authorization: `Bearer ${token || localStorage.getItem('token') || sessionStorage.getItem('token')}` }
        }
      )

      const fetchedNotifications = response.data.notifications || []
      setNotifications(fetchedNotifications)
      const unreadFromList = fetchedNotifications.filter((notif) => !notif.isRead).length
      setUnreadCount(unreadFromList)
    } catch (error) {
      console.error('Error fetching notifications:', error)
    }
  }

  useEffect(() => {
    if (user && token) {
      fetchNotifications()
      const interval = setInterval(fetchNotifications, 10000) // Poll every 10 seconds
      return () => clearInterval(interval)
    }
  }, [user, token])

  const markAsRead = async (notificationId) => {
    try {
      await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/notifications/${notificationId}/read`,
        {},
        {
          headers: { Authorization: `Bearer ${token || localStorage.getItem('token') || sessionStorage.getItem('token')}` }
        }
      )

      setNotifications((prevNotifications) =>
        prevNotifications.map((n) =>
          n._id === notificationId ? { ...n, isRead: true } : n
        )
      )
      setUnreadCount((prevCount) => Math.max(0, prevCount - 1))
    } catch (error) {
      console.error('Error marking notification as read:', error)
    }
  }

  const markAllAsRead = async () => {
    try {
      await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/notifications/read/all`,
        {},
        {
          headers: { Authorization: `Bearer ${token || localStorage.getItem('token') || sessionStorage.getItem('token')}` }
        }
      )

      await fetchNotifications()
    } catch (error) {
      console.error('Error marking all as read:', error)
    }
  }

  if (!user) return null

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'like':
        return '❤️'
      case 'comment':
        return '💬'
      case 'reply':
        return '↩️'
      case 'follow':
        return '👤'
      case 'mention':
        return '@'
      default:
        return '🔔'
    }
  }

  return (
    <div className="relative">
      <style>{`
        .notif-dropdown-scroll::-webkit-scrollbar {
          width: 6px;
        }
        .notif-dropdown-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .notif-dropdown-scroll::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #ec4899, #f43f5e);
          border-radius: 8px;
          cursor: pointer;
        }
        .notif-dropdown-scroll::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #db2777, #e11d48);
          box-shadow: 0 0 8px rgba(236, 72, 153, 0.6);
        }
      `}</style>
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="relative p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition"
        title="Notifications"
      >
        <span className="text-2xl">🔔</span>
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 h-5 w-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {showDropdown && (
        <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl z-50">
          {/* Header */}
          <div className="border-b border-slate-200 dark:border-slate-700 p-4 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-lg">Notifications</h3>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-xs text-pink-500 hover:text-pink-600 font-semibold"
              >
                Mark all read
              </button>
            )}
          </div>

          {/* Notifications List */}
          <div className="max-h-96 overflow-y-auto notif-dropdown-scroll">
            {notifications.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-slate-500 dark:text-slate-400">No notifications yet</p>
              </div>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif._id}
                  onClick={() => markAsRead(notif._id)}
                  className={`p-4 border-b border-slate-100 dark:border-slate-800 cursor-pointer transition ${
                    notif.isRead
                      ? 'bg-white dark:bg-slate-900'
                      : 'bg-blue-50 dark:bg-blue-950/30 hover:bg-blue-100 dark:hover:bg-blue-950/50'
                  }`}
                >
                  <div className="flex gap-3">
                    <img
                      src={notif.initiator?.avatar || 'https://via.placeholder.com/40'}
                      alt={notif.initiator?.name}
                      className="h-10 w-10 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">
                            {getNotificationIcon(notif.type)} {notif.initiator?.name}
                          </p>
                          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                            {notif.message}
                          </p>
                        </div>
                        {!notif.isRead && (
                          <div className="h-2.5 w-2.5 bg-pink-500 rounded-full flex-shrink-0 mt-1" />
                        )}
                      </div>
                      <span className="text-xs text-slate-500 dark:text-slate-400 mt-1 block">
                        {new Date(notif.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="border-t border-slate-200 dark:border-slate-700 p-3 text-center">
              <Link
                to="/notifications"
                onClick={() => setShowDropdown(false)}
                className="text-sm text-pink-500 hover:text-pink-600 font-semibold inline-block"
              >
                View all notifications
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Close dropdown on outside click */}
      {showDropdown && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowDropdown(false)}
        />
      )}
    </div>
  )
}

export default NotificationsBell
