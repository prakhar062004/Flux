
import app from './src/app.js'
import config from './src/config/env.js'

// Start the server
app.listen(config.port, () => {
  console.log(`Flux backend running on port ${config.port}`)
  console.log(`Environment: ${config.nodeEnv}`)
})
