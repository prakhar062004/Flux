
import googleOAuthClient from '../config/googleOAuth.js'
import prisma from '../config/database.js'

// Step 1: Redirect the user to Google
export const googleLogin = (req, res) => {
  const authUrl = googleOAuthClient.generateAuthUrl({
    access_type: 'online',
    scope: ['openid', 'email', 'profile'],
    prompt: 'select_account',
  })

  res.redirect(authUrl)
}

// Step 2: Handle Google's callback
export const googleCallback = async (req, res, next) => {
  try {
    const { code } = req.query

    if (!code) {
      return res.status(400).json({
        success: false,
        message: 'Google authorization code is missing.',
      })
    }

    // Exchange authorization code for tokens
    const { tokens } = await googleOAuthClient.getToken(code)

    // Verify Google's ID token
    const ticket = await googleOAuthClient.verifyIdToken({
      idToken: tokens.id_token,
      audience: process.env.GOOGLE_CLIENT_ID,
    })

    const payload = ticket.getPayload()

    if (!payload?.email || !payload?.sub || payload.email_verified !== true) {
      return res.status(401).json({
        success: false,
        message: 'Unable to verify Google account.',
      })
    }

    const email = payload.email.toLowerCase()

    // Find existing user by Google ID or email
    let user = await prisma.user.findFirst({
      where: {
        OR: [
          { googleId: payload.sub },
          { email },
        ],
      },
    })

    if (user) {
      // Prevent linking a different Google account
      if (user.googleId && user.googleId !== payload.sub) {
        return res.status(409).json({
          success: false,
          message: 'This email is already linked to another Google account.',
        })
      }

      // Update existing user details
      user = await prisma.user.update({
        where: { id: user.id },
        data: {
          googleId: payload.sub,
          name: payload.name || user.name,
          imageUrl: payload.picture || user.imageUrl,
          emailVerified: true,
        },
      })
    } else {
      // Create a new user
      user = await prisma.user.create({
        data: {
          name: payload.name || null,
          email,
          googleId: payload.sub,
          imageUrl: payload.picture || null,
          emailVerified: true,
        },
      })
    }

    // Regenerate session to prevent session fixation
    req.session.regenerate((error) => {
      if (error) {
        return next(error)
      }

      // Store authenticated user's ID
      req.session.userId = user.id

      // Save session before redirecting
      req.session.save((saveError) => {
        if (saveError) {
          return next(saveError)
        }

        res.redirect(`${process.env.FRONTEND_URL}/`)
      })
    })
  } catch (error) {
    console.error('Google OAuth Error:', error.message)
    next(error)
  }
}

// Step 3: Get the currently authenticated user
export const getCurrentUser = async (req, res, next) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated.',
      })
    }

    const user = await prisma.user.findUnique({
      where: {
        id: req.session.userId,
      },
      select: {
        id: true,
        name: true,
        email: true,
        imageUrl: true,
        emailVerified: true,
        createdAt: true,
      },
    })

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found.',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Authenticated user retrieved successfully.',
      user,
    })
  } catch (error) {
    next(error)
  }
}

// Step 4: Logout the currently authenticated user
export const logout = (req, res, next) => {
  req.session.destroy((error) => {
    if (error) {
      return next(error)
    }

    // Clear the session cookie from the browser
    res.clearCookie('flux.sid', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
    })

    return res.status(200).json({
      success: true,
      message: 'Logged out successfully.',
    })
  })
}
