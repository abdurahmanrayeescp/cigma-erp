import express from 'express'
import multer from 'multer'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import { v2 as cloudinary } from 'cloudinary'
import { protect } from '../middleware/auth.js'
import { adminOnly } from '../middleware/authorize.js'

const router = express.Router()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const UPLOADS_DIR = path.join(__dirname, '..', '..', 'uploads')

if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true })
}

const isCloudinaryConfigured = () => {
  const name = process.env.CLOUDINARY_CLOUD_NAME || ''
  const key = process.env.CLOUDINARY_API_KEY || ''
  const secret = process.env.CLOUDINARY_API_SECRET || ''
  return Boolean(
    name && key && secret &&
    !name.startsWith('your_') &&
    !key.startsWith('your_') &&
    !secret.startsWith('your_')
  )
}

if (isCloudinaryConfigured()) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  })
}

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'text/plain',
])

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase().replace(/[^a-z0-9.]/g, '')
    const base = path.basename(file.originalname, ext).toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)
    cb(null, `${Date.now()}-${base || 'file'}${ext}`)
  },
})

const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 }, // 15 MB
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_MIME_TYPES.has(file.mimetype)) cb(null, true)
    else cb(new Error(`Unsupported file type: ${file.mimetype}`))
  },
})

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

// POST /api/upload — admin upload image or document
router.post('/', protect, adminOnly, (req, res) => {
  upload.single('file')(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ success: false, message: err.message || 'Upload failed' })
    }
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file provided' })
    }

    const folder = String(req.body?.folder || 'general').replace(/[^a-z0-9_-]/gi, '') || 'general'
    const fileSize = formatFileSize(req.file.size)

    try {
      if (isCloudinaryConfigured()) {
        const result = await cloudinary.uploader.upload(req.file.path, {
          folder: `cigma/${folder}`,
          resource_type: 'auto',
        })
        fs.unlink(req.file.path, () => {})
        return res.status(201).json({
          success: true,
          data: {
            url: result.secure_url,
            publicId: result.public_id,
            originalName: req.file.originalname,
            mimeType: req.file.mimetype,
            fileSize,
            storage: 'cloudinary',
          },
        })
      }

      // Local disk fallback
      const url = `/uploads/${req.file.filename}`
      return res.status(201).json({
        success: true,
        data: {
          url,
          publicId: req.file.filename,
          originalName: req.file.originalname,
          mimeType: req.file.mimetype,
          fileSize,
          storage: 'local',
        },
      })
    } catch (uploadError) {
      return res.status(500).json({ success: false, message: uploadError.message || 'Failed to save uploaded file' })
    }
  })
})

// GET /api/upload/list — admin: list locally uploaded files
router.get('/list', protect, adminOnly, (_req, res) => {
  try {
    const files = fs.readdirSync(UPLOADS_DIR)
      .filter((name) => !name.startsWith('.'))
      .map((name) => {
        const stat = fs.statSync(path.join(UPLOADS_DIR, name))
        return {
          name,
          url: `/uploads/${name}`,
          fileSize: formatFileSize(stat.size),
          createdAt: stat.birthtime,
        }
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    res.json({ success: true, data: files })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
})

export default router
