const mongoose = require('mongoose')

const conversationSchema = new mongoose.Schema({
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }],
  lastMessage: { type: mongoose.Schema.Types.ObjectId, ref: 'Message' },
  lastMessageAt: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now }
})

// Ensure unique conversation per pair of users
conversationSchema.index({ participants: 1 }, { unique: true })

module.exports = mongoose.model('Conversation', conversationSchema)
