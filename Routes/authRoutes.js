const express = require('express')
const {registeringUser, loginUser} = require('../Contollers/authController')
const { } = require('../middleware/authMiddleware')
const authMiddleware = require('../middleware/authMiddleware')


const router = express.Router()

router.post("/register", registeringUser);

router.post("/login", loginUser);

router.get('/pro', authMiddleware, )


module.exports = router