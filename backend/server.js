
const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const helmet = require('helmet')
const morgan = require('morgan')
const welcomeRoutes = require('./src/routes/welcomeRoutes')
const healthRoutes = require('./src/routes/healthRoutes')
const notFoundMiddleware = require('./src/middleware/notFoundMiddleware')
const errorMiddleware = require('./src/middleware/errorMiddleware')

// Load environment variables
dotenv.config()

// Initialize Express application
const app = express()

// Middleware configuration
app.use(helmet())

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5174',
  credentials: true,
}))

app.use(express.json())
app.use(morgan('dev'))

// Welcome API
app.use('/', welcomeRoutes)

// Health check API
app.use('/api/health', healthRoutes)



// Handle undefined routes (404)
app.use(notFoundMiddleware)

// Centralized error handler
app.use(errorMiddleware)



// Start server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Flux backend running on port ${PORT}`)
})
