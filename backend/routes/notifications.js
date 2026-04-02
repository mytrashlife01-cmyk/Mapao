const express = require('express')
const Notification = require('../models/Notification')
const User = require('../models/User')
const { protect } = require('../middleware/auth')

const router = express.Router()

// DEBUG: Get all notifications in database (for testing)
router.get('/debug/all', async (req, res, next) => {
  try {
    const allNotifications = await Notification.find()
      .populate('recipient', 'name email')
      .populate('initiator', 'name email')
      .populate('post', 'title content')
      .sort({ createdAt: -1 })
    
    console.log('📊 All notifications in DB:', allNotifications.length)
    res.json({ 
      total: allNotifications.length,
      notifications: allNotifications 
    })
  } catch (error) {
    next(error)
  }
})

// Get all notifications for user with filtering
router.get('/', protect, async (req, res, next) => {
  try {
    const { type, isRead, limit = 50 } = req.query
    
    let query = { recipient: req.user._id }
    if (type) query.type = type
    if (isRead !== undefined) query.isRead = isRead === 'true'

    const notifications = await Notification.find(query)
      .populate('initiator', 'name avatar username')
      .populate('post', 'title content')
      .populate('comment', 'content')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))

    const unreadCount = await Notification.countDocuments({
      recipient: req.user._id,
      isRead: false
    })

    console.log(`📬 User ${req.user._id} has ${notifications.length} notifications`)
    res.json({ notifications, unreadCount })
  } catch (error) {
    next(error)
  }
})

// Get grouped notifications (to prevent spam of similar notifications)
router.get('/grouped/feed', protect, async (req, res, next) => {
  try {
    const notifications = await Notification.find({ recipient: req.user._id })
      .populate('initiator', 'name avatar username')
      .populate('post', 'title')
      .sort({ createdAt: -1 })

    // Group similar notifications (e.g., multiple likes on same post)
    const grouped = {}
    const groupedNotifications = []

    for (const notif of notifications) {
      const key = `${notif.type}-${notif.post || notif.comment}`
      
      if (!grouped[key]) {
        grouped[key] = []
      }
      grouped[key].push(notif)
    }

    // Create grouped display
    for (const [key, notifs] of Object.entries(grouped)) {
      if (notifs.length > 1) {
        const firstNotif = notifs[0]
        const otherCount = notifs.length - 1
        groupedNotifications.push({
          _id: firstNotif._id,
          type: firstNotif.type,
          message: `${firstNotif.initiator.name} and ${otherCount} others ${firstNotif.message}`,
          initiators: notifs.map(n => ({ name: n.initiator.name, avatar: n.initiator.avatar })),
          post: firstNotif.post,
          isRead: firstNotif.isRead,
          createdAt: firstNotif.createdAt
        })
      } else {
        groupedNotifications.push(notifs[0].toObject())
      }
    }

    const unreadCount = await Notification.countDocuments({
      recipient: req.user._id,
      isRead: false
    })

    res.json({ notifications: groupedNotifications, unreadCount })
  } catch (error) {
    next(error)
  }
})

// Get unread notifications count
router.get('/unread/count', protect, async (req, res, next) => {
  try {
    const unreadCount = await Notification.countDocuments({
      recipient: req.user._id,
      isRead: false
    })
    res.json({ unreadCount })
  } catch (error) {
    next(error)
  }
})

// Mark notification as read
router.put('/:id/read', protect, async (req, res, next) => {
  try {
    const notification = await Notification.findById(req.params.id)
    if (!notification) return res.status(404).json({ message: 'Notification not found' })
    if (notification.recipient.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    notification.isRead = true
    await notification.save()
    res.json({ message: 'Notification marked as read', notification })
  } catch (error) {
    next(error)
  }
})

// Mark all notifications as read
router.put('/read/all', protect, async (req, res, next) => {
  try {
    await Notification.updateMany(
      { recipient: req.user._id, isRead: false },
      { isRead: true }
    )
    res.json({ message: 'All notifications marked as read' })
  } catch (error) {
    next(error)
  }
})

// Delete notification
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const notification = await Notification.findById(req.params.id)
    if (!notification) return res.status(404).json({ message: 'Notification not found' })
    if (notification.recipient.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    await Notification.findByIdAndDelete(req.params.id)
    res.json({ message: 'Notification deleted' })
  } catch (error) {
    next(error)
  }
})

// Clear all notifications
router.delete('/', protect, async (req, res, next) => {
  try {
    await Notification.deleteMany({ recipient: req.user._id })
    res.json({ message: 'All notifications cleared' })
  } catch (error) {
    next(error)
  }
})

// Get user's notification preferences
router.get('/preferences/get', protect, async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('notificationPreferences')
    res.json({ preferences: user.notificationPreferences })
  } catch (error) {
    next(error)
  }
})

// Update notification preferences
router.put('/preferences/update', protect, async (req, res, next) => {
  try {
    const { preferences } = req.body
    
    if (!preferences || typeof preferences !== 'object') {
      return res.status(400).json({ message: 'Invalid preferences format' })
    }

    const user = await User.findById(req.user._id)
    user.notificationPreferences = {
      ...user.notificationPreferences,
      ...preferences
    }
    await user.save()

    res.json({ message: 'Preferences updated', preferences: user.notificationPreferences })
  } catch (error) {
    next(error)
  }
})

// Reset notification preferences to defaults
router.post('/preferences/reset', protect, async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id)
    user.notificationPreferences = {
      likes: true,
      comments: true,
      replies: true,
      follows: true,
      mentions: true,
      milestones: true,
      emailNotifications: false,
      pushNotifications: false
    }
    await user.save()

    res.json({ message: 'Preferences reset to defaults', preferences: user.notificationPreferences })
  } catch (error) {
    next(error)
  }
})

module.exports = router
