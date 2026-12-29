
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')

// Configuration
const config = require('./config/env')

// Routes
const welcomeRoutes = require('./routes/welcomeRoutes')
const healthRoutes = require('./routes/healthRoutes')

// Middleware
const notFoundMiddleware = require('./middleware/notFoundMiddleware')
const errorMiddleware = require('./middleware/errorMiddleware')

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

// Error handling
app.use(notFoundMiddleware)
app.use(errorMiddleware)

module.exports = app
