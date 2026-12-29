
const getWelcomeMessage = (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Flux API!',
    version: '1.0.0',
  })
}

module.exports = {
  getWelcomeMessage,
}
