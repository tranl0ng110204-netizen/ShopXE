const express = require('express')
const router = express.Router()
const UsersController = require('../controllers/UsersController')
const authMiddelWare = require('../middleware/authMiddelWare')


router.post('/sign-up',UsersController.createUser)
router.post('/log-in',UsersController.loginUser)
router.post('/log-out',UsersController.logoutUser)
router.put('/update-user/:id',UsersController.updateUser)
router.delete('/delete-user/:id',authMiddelWare.authMiddelWare,UsersController.deleteUser)
router.delete('/delete-many-user',authMiddelWare.authMiddelWare,UsersController.deleteManyUser)
router.get('/get-all-users',authMiddelWare.authMiddelWare,UsersController.getUsers)
router.get('/get-user-detail/:id',authMiddelWare.auth_User_MiddleWare,UsersController.getUser_Detail)
router.post('/refresh-token',UsersController.refreshToken)

module.exports = router 



