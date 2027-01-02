
import { createContext, useContext, useEffect, useState } from 'react'

import {
  getCurrentUser,
  logoutUser,
} from '../services/authService'

const AuthContext = createContext(null)

// Authentication provider
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Check existing login session when the app starts
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await getCurrentUser()

        if (response.success) {
          setUser(response.user)
        }
      } catch (error) {
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  // Logout user
  const logout = async () => {
    try {
      await logoutUser()
      setUser(null)
    } catch (error) {
      console.error('Logout failed:', error)
      throw error
    }
  }

  const value = {
    user,
    setUser,
    loading,
    isAuthenticated: Boolean(user),
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook to access authentication
export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}
