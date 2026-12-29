
const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const helmet = require('helmet')
const morgan = require('morgan')
const welcomeRoutes = require('./src/routes/welcomeRoutes')
const healthRoutes = require('./src/routes/healthRoutes')
const notFoundMiddleware = require('./src/middleware/notFoundMiddleware')
const errorMiddleware = require('./src/middleware/errorMiddleware')
const config = require('./src/config/env')

// Load environment variables
dotenv.config()

// Initialize Express application
const app = express()

// Middleware configuration
app.use(helmet())

app.use(cors({
origin: config.frontendUrl,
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
const PORT = config.port


app.listen(PORT, () => {
  console.log(`Flux backend running on port ${PORT}`)
  console.log(`Environment: ${config.nodeEnv}`)
})