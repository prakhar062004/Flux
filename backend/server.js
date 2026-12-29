
const app = require('./src/app')
const config = require('./src/config/env')

// Start the server
app.listen(config.port, () => {
  console.log(`Flux backend running on port ${config.port}`)
  console.log(`Environment: ${config.nodeEnv}`)
})
