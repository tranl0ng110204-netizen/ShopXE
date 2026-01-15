const express = require('express')
const router = express.Router()
const ProductController = require("../controllers/ProductController")
const authMiddelWare = require("../middleware/authMiddelWare")
const upload = require('../middleware/upload')
    


router.post('/create',upload.single('image'),ProductController.createProduct)

router.put("/update-product/:id",upload.array('images',10),authMiddelWare.authMiddelWare,ProductController.updateProduct)
router.get('/detail/:id',ProductController.getDetailProduct)
router.delete('/delete/:id',authMiddelWare.authMiddelWare,ProductController.deleteProduct)
router.delete('/delete-many',authMiddelWare.authMiddelWare,ProductController.deleteMany)
router.get('/getall',ProductController.getAllProduct)   
router.get('/get-product-type',ProductController.getProductType)

router.post('/test-cloudinary-multiple',upload.array('images',10),async (req, res) => 
    {
      console.log('FIles:',req.files)
      const imageUrls = req.files.map(file =>file.path)
      res.json({
        message: 'Upload Cloudinary thành công',
        image:imageUrls
      })
  }
)
module.exports = router

