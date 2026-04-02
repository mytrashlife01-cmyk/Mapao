const express = require('express')
const Project = require('../models/Project')
const { protect } = require('../middleware/auth')

const router = express.Router()

// Create project
router.post('/', protect, async (req, res, next) => {
  try {
    const { title, description, category, budget, skills, deadline } = req.body
    
    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' })
    }

    const project = await Project.create({
      author: req.user._id,
      title,
      description,
      category: category || 'General',
      budget: budget || 'flexible',
      skills: Array.isArray(skills) ? skills : [],
      deadline,
      status: 'open'
    })

    res.status(201).json(project)
  } catch (error) {
    next(error)
  }
})

// Get all projects
router.get('/', async (req, res, next) => {
  try {
    const projects = await Project.find({ status: 'open' })
      .populate('author', '-password')
      .sort({ createdAt: -1 })
    res.json({ projects })
  } catch (error) {
    next(error)
  }
})

// Get single project
router.get('/:id', async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('author', '-password')
      .populate('proposals')
    if (!project) return res.status(404).json({ message: 'Project not found' })
    res.json(project)
  } catch (error) {
    next(error)
  }
})

// Get user's projects
router.get('/user/:userId', async (req, res, next) => {
  try {
    const projects = await Project.find({ author: req.params.userId })
      .populate('author', '-password')
      .sort({ createdAt: -1 })
    res.json({ projects })
  } catch (error) {
    next(error)
  }
})

// Update project
router.put('/:id', protect, async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)
    if (!project) return res.status(404).json({ message: 'Project not found' })
    if (project.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    const { title, description, category, budget, skills, status, deadline } = req.body
    
    if (title) project.title = title
    if (description) project.description = description
    if (category) project.category = category
    if (budget) project.budget = budget
    if (Array.isArray(skills)) project.skills = skills
    if (status) project.status = status
    if (deadline) project.deadline = deadline
    project.updatedAt = Date.now()

    await project.save()
    res.json(project)
  } catch (error) {
    next(error)
  }
})

// Delete project
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)
    if (!project) return res.status(404).json({ message: 'Project not found' })
    if (project.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    await project.deleteOne()
    res.json({ message: 'Project deleted' })
  } catch (error) {
    next(error)
  }
})

module.exports = router
