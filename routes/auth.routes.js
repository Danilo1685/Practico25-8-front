const express = require('express')
const router = express.Router()
const { register,forgotPassword,resetPassword, login } = require('../controllers/auth.controller')

router.post('/register', register)
router.post('/login', login)
router.post('/forgotPassword', forgotPassword)
router.post('/resetPassword', resetPassword)

module.exports = router