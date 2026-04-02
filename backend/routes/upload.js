const express = require('express')
const multer = require('multer')
const cloudinary = require('../utils/cloudinary')
const { protect } = require('../middleware/auth')

const router = express.Router()
const upload = multer({ storage: multer.memoryStorage() })

const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'pixlblog', resource_type: 'image' },
      (error, result) => {
        if (error) return reject(error)
        resolve(result)
      }
    )
    stream.end(buffer)
  })
}

router.post('/', protect, upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'Image file required' })
    const result = await uploadToCloudinary(req.file.buffer)
    res.json({ url: result.secure_url })
  } catch (error) {
    next(error)
  }
})

module.exports = router
