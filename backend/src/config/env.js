
const dotenv = require('dotenv')

// Load environment variables
dotenv.config()

// Centralized application configuration
const config = {
  port: process.env.PORT || 5000,

  frontendUrl:
    process.env.FRONTEND_URL || 'http://localhost:5174',

  nodeEnv: process.env.NODE_ENV || 'development',
}

module.exports = config
