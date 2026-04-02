const express = require('express')
const router = express.Router()
const Message = require('../models/Message')
const Conversation = require('../models/Conversation')
const { protect } = require('../middleware/auth')

// Get all conversations for user
router.get('/conversations', protect, async (req, res, next) => {
  try {
    const conversations = await Conversation.find({
      participants: req.user._id
    })
      .populate('participants', 'name avatar')
      .populate('lastMessage')
      .sort({ lastMessageAt: -1 })
    res.json({ conversations })
  } catch (error) {
    next(error)
  }
})

// Get messages in conversation
router.get('/conversation/:conversationId', protect, async (req, res, next) => {
  try {
    const messages = await Message.find({
      conversation: req.params.conversationId
    })
      .populate('sender', 'name avatar')
      .sort({ createdAt: 1 })

    // Mark as read
    await Message.updateMany(
      { conversation: req.params.conversationId, receiver: req.user._id, isRead: false },
      { isRead: true }
    )

    res.json({ messages })
  } catch (error) {
    next(error)
  }
})

// Send message
router.post('/send/:receiverId', protect, async (req, res, next) => {
  try {
    const { content } = req.body
    if (!content || content.trim().length === 0) {
      return res.status(400).json({ message: 'Message cannot be empty' })
    }

    // Get or create conversation
    let conversation = await Conversation.findOne({
      participants: { $all: [req.user._id, req.params.receiverId] }
    })

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [req.user._id, req.params.receiverId]
      })
    }

    // Create message
    const message = await Message.create({
      conversation: conversation._id,
      sender: req.user._id,
      receiver: req.params.receiverId,
      content
    })

    // Update conversation
    conversation.lastMessage = message._id
    conversation.lastMessageAt = Date.now()
    await conversation.save()

    await message.populate('sender', 'name avatar')
    res.status(201).json({ message })
  } catch (error) {
    next(error)
  }
})

// Get or create conversation with user
router.post('/conversation/:userId', protect, async (req, res, next) => {
  try {
    let conversation = await Conversation.findOne({
      participants: { $all: [req.user._id, req.params.userId] }
    })
      .populate('participants', 'name avatar')
      .populate('lastMessage')

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [req.user._id, req.params.userId]
      })
      await conversation.populate('participants', 'name avatar')
    }

    res.json({ conversation })
  } catch (error) {
    next(error)
  }
})

module.exports = router
