
const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const helmet = require('helmet')
const morgan = require('morgan')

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
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Flux API!',
    version: '1.0.0',
  })
})

// Health check API
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Flux backend is running successfully!',
    timestamp: new Date().toISOString(),
  })
})

// Start server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Flux backend running on port ${PORT}`)
})
