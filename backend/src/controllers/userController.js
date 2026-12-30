
import prisma from '../config/database.js'

// Create a new user
export const createUser = async (req, res) => {
  try {
    const { name, email } = req.body

    // Validate required fields
    if (!email || typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({
        success: false,
        message: 'A valid email is required.',
      })
    }

    if (name !== undefined && typeof name !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Name must be a string.',
      })
    }

    // Save user in PostgreSQL
    const user = await prisma.user.create({
      data: {
        name: name?.trim() || null,
        email: email.trim().toLowerCase(),
      },
    })

    return res.status(201).json({
      success: true,
      message: 'User created successfully!',
      data: user,
    })
  } catch (error) {
    // Handle duplicate email
    if (error.code === 'P2002') {
      return res.status(409).json({
        success: false,
        message: 'A user with this email already exists.',
      })
    }

    console.error('Create user error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to create user.',
    })
  }
}

// Get all users
export const getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    })

    return res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    })
  } catch (error) {
    console.error('Get users error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve users.',
    })
  }
}
