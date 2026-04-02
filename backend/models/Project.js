const mongoose = require('mongoose')

const projectSchema = new mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  category: { type: String, default: 'General' },
  budget: { type: String, enum: ['flexible', 'under_500', '500_1000', '1000_5000', 'above_5000'], default: 'flexible' },
  skills: [{ type: String }],
  status: { type: String, enum: ['open', 'in_progress', 'completed', 'closed'], default: 'open' },
  deadline: { type: Date },
  proposals: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Proposal' }],
  selectedProposal: { type: mongoose.Schema.Types.ObjectId, ref: 'Proposal' },
  attachments: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('Project', projectSchema)
