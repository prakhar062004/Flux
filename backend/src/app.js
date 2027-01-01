import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import sessionMiddleware from './config/session.js'
import authRoutes from './routes/authRoutes.js'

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

app.use(sessionMiddleware)



// Application routes
app.use('/', welcomeRoutes)
app.use('/api/health', healthRoutes)
app.use('/api/users', userRoutes)
app.use('/api/auth', authRoutes)
// Error handling
app.use(notFoundMiddleware)
app.use(errorMiddleware)

export default app