const { CloudinaryStorage } = require('multer-storage-cloudinary')
const cloudinary = require('../cloudinary')
const multer = require('multer')



  const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'uploads',
    format: 'webp',
    public_id:() =>Date.now(),
    transformation: [{ width: 800, height: 800, crop: 'limit', quality: 'auto' }]
  },
})
  const upload = multer(
    {
      storage,
      limits: { fileSize: 2 * 1024 * 1024 }, // 2MB
      fileFilter: (req, file, cb) => {
      if (!file.mimetype.startsWith('image/')) {
        cb(new Error('File không phải ảnh'), false)
      }
      cb(null, true)
    }
  })
 
/**
 * const upload = multer({
  storage: multer.diskStorage({
    destination: 'uploads/',
    filename: (req, file, cb) => {
      cb(null, Date.now() + '-' + file.originalname)
    }
  })
})
 * 
 */



module.exports = upload