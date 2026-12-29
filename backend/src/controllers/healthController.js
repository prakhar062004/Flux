
const getHealthStatus = (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Flux backend is running successfully!',
    timestamp: new Date().toISOString(),
  })
}

module.exports = {
  getHealthStatus,
}
