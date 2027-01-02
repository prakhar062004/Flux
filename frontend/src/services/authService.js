
import api from './api'

// Get the currently authenticated user
export const getCurrentUser = async () => {
  const response = await api.get('/auth/me')
  return response.data
}

// Start Google OAuth login
export const loginWithGoogle = () => {
  window.location.href = 'http://localhost:5000/api/auth/google'
}

// Logout the current user
export const logoutUser = async () => {
  const response = await api.post('/auth/logout')
  return response.data
}
