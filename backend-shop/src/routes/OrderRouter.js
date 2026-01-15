const express = require('express')
const router = express.Router()
const OrderController = require('../controllers/OrderController')
const authMiddleWare = require('../middleware/authMiddelWare')


router.post('/create', authMiddleWare.auth_User_MiddleWare, OrderController.CreateOrder)
router.get('/get-order-detail/:id',authMiddleWare.auth_User_MiddleWare,OrderController.GetOrderDetail)
router.delete('/delete-order/:id', authMiddleWare.auth_User_MiddleWare,OrderController.DeleteOrder)
router.get('/get-all-order',OrderController.GetAllOrder)


module.exports = router