
import express from 'express'

import {
  googleLogin,
  googleCallback,
  getCurrentUser,
} from '../controllers/authController.js'

const router = express.Router()

// Start Google OAuth login
router.get('/google', googleLogin)

// Handle Google's callback
router.get('/google/callback', googleCallback)

// Get currently authenticated user
router.get('/me', getCurrentUser)

export default router
