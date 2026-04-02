const express = require('express')
const User = require('../models/User')
const Post = require('../models/Post')
const Notification = require('../models/Notification')
const { protect, adminOnly } = require('../middleware/auth')

const router = express.Router()

// Get all users (public) - for creator browsing
router.get('/', async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 50
    const skip = parseInt(req.query.skip) || 0
    
    const users = await User.find()
      .select('-password')
      .limit(limit)
      .skip(skip)
      .sort({ followers: -1, createdAt: -1 })
    
    const total = await User.countDocuments()
    
    res.json({
      users,
      total,
      limit,
      skip
    })
  } catch (error) {
    next(error)
  }
})

router.get('/list', protect, adminOnly, async (req, res, next) => {
  try {
    const users = await User.find().select('-password')
    res.json(users)
  } catch (error) {
    next(error)
  }
})

router.get('/:id', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password')
    if (!user) return res.status(404).json({ message: 'User not found' })
    res.json(user)
  } catch (error) {
    next(error)
  }
})

router.get('/:id/posts', async (req, res, next) => {
  try {
    const posts = await Post.find({ author: req.params.id }).populate('author', '-password').sort({ createdAt: -1 })
    res.json(posts)
  } catch (error) {
    next(error)
  }
})

router.get('/list', protect, adminOnly, async (req, res, next) => {
  try {
    const users = await User.find().select('-password')
    res.json(users)
  } catch (error) {
    next(error)
  }
})

router.put('/:id', protect, async (req, res, next) => {
  try {
    if (req.user._id.toString() !== req.params.id) {
      return res.status(403).json({ message: 'You can only update your own profile' })
    }

    const user = await User.findById(req.params.id)
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    const { name, avatar, bio } = req.body
    user.name = name || user.name
    user.avatar = avatar || user.avatar
    user.bio = bio || user.bio
    await user.save()

    res.json(user)
  } catch (error) {
    next(error)
  }
})

router.delete('/:id', protect, adminOnly, async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    await user.remove()
    res.json({ message: 'User deleted' })
  } catch (error) {
    next(error)
  }
})

// Follow user
router.post('/:id/follow', protect, async (req, res, next) => {
  try {
    const userToFollow = await User.findById(req.params.id)
    if (!userToFollow) return res.status(404).json({ message: 'User not found' })
    
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: 'You cannot follow yourself' })
    }

    const currentUser = await User.findById(req.user._id)
    
    // Check if already following
    if (currentUser.following.includes(req.params.id)) {
      return res.status(400).json({ message: 'Already following this user' })
    }

    // Add to following list
    currentUser.following.push(req.params.id)
    await currentUser.save()

    // Add to followers list
    userToFollow.followers.push(req.user._id)
    await userToFollow.save()

    // Create follow notification
    if (userToFollow.notificationPreferences?.follows) {
      await Notification.create({
        recipient: userToFollow._id,
        initiator: req.user._id,
        type: 'follow',
        message: `started following you`
      })
      console.log('✅ Follow notification created')
    }

    res.json({ message: 'User followed successfully', following: true })
  } catch (error) {
    console.error('Error following user:', error.message)
    next(error)
  }
})

// Unfollow user
router.post('/:id/unfollow', protect, async (req, res, next) => {
  try {
    const userToUnfollow = await User.findById(req.params.id)
    if (!userToUnfollow) return res.status(404).json({ message: 'User not found' })

    const currentUser = await User.findById(req.user._id)

    // Check if following
    if (!currentUser.following.includes(req.params.id)) {
      return res.status(400).json({ message: 'Not following this user' })
    }

    // Remove from following list
    currentUser.following = currentUser.following.filter(id => id.toString() !== req.params.id)
    await currentUser.save()

    // Remove from followers list
    userToUnfollow.followers = userToUnfollow.followers.filter(id => id.toString() !== req.user._id.toString())
    await userToUnfollow.save()

    // Delete follow notification
    await Notification.deleteMany({
      recipient: userToUnfollow._id,
      initiator: req.user._id,
      type: 'follow'
    })

    res.json({ message: 'User unfollowed successfully', following: false })
  } catch (error) {
    console.error('Error unfollowing user:', error.message)
    next(error)
  }
})

// Get user's followers
router.get('/:id/followers', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).populate('followers', 'name username avatar')
    if (!user) return res.status(404).json({ message: 'User not found' })
    res.json({ followers: user.followers, count: user.followers.length })
  } catch (error) {
    next(error)
  }
})

// Get user's following
router.get('/:id/following', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).populate('following', 'name username avatar')
    if (!user) return res.status(404).json({ message: 'User not found' })
    res.json({ following: user.following, count: user.following.length })
  } catch (error) {
    next(error)
  }
})

module.exports = router
