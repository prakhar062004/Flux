import express from 'express'
import { getHealthStatus } from '../controllers/healthController.js'

const router = express.Router()

// Health check route
router.get('/', getHealthStatus)

export default router