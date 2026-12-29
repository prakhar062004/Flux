
const express = require('express')
const router = express.Router()

const { getWelcomeMessage } = require('../controllers/welcomeController')

router.get('/', getWelcomeMessage)

module.exports = router
