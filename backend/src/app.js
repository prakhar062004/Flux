import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'

// Configuration
import config from './config/env.js'

import prisma from './config/database.js'

// Routes
import welcomeRoutes from './routes/welcomeRoutes.js'
import healthRoutes from './routes/healthRoutes.js'
import userRoutes from './routes/userRoutes.js'

// Middleware
import notFoundMiddleware from './middleware/notFoundMiddleware.js'
import errorMiddleware from './middleware/errorMiddleware.js'

// Initialize Express
const app = express()

// Security and application middleware
app.use(helmet())

app.use(cors({
  origin: config.frontendUrl,
  credentials: true,
}))

app.use(express.json())
app.use(morgan('dev'))

// Application routes
app.use('/', welcomeRoutes)
app.use('/api/health', healthRoutes)
app.use('/api/users', userRoutes)
// Error handling
app.use(notFoundMiddleware)
app.use(errorMiddleware)

export default app