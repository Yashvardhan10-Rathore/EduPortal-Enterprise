import User from '../models/User.js'
import jwt from 'jsonwebtoken'

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  })
}

// Register User
export const register = async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      email,
      dob,
      gender,
      address,
      school_name,
      graduation_year,
      gpa,
      field_of_study,
      achievements,
      username,
      password,
      newsletter
    } = req.body

    console.log('Registration request received:', { email, username })

    // Validate required fields
    if (
      !first_name ||
      !last_name ||
      !email ||
      !dob ||
      !gender ||
      !address ||
      !school_name ||
      !graduation_year ||
      !gpa ||
      !field_of_study ||
      !username ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address'
      })
    }

    // Validate password length
    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 8 characters'
      })
    }

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email: email.toLowerCase() }, { username }]
    })

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: existingUser.email === email.toLowerCase() ? 'Email already registered' : 'Username already taken'
      })
    }

    // Create user
    const user = await User.create({
      first_name: first_name.trim(),
      last_name: last_name.trim(),
      email: email.toLowerCase(),
      dob: new Date(dob),
      gender,
      address: address.trim(),
      school_name: school_name.trim(),
      graduation_year: parseInt(graduation_year),
      gpa: parseFloat(gpa),
      field_of_study,
      achievements: achievements ? achievements.trim() : '',
      username: username.trim(),
      password,
      newsletter: newsletter || false
    })

    console.log('User created successfully:', user._id)

    // Generate token
    const token = generateToken(user._id)

    // Return response
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        username: user.username
      }
    })
  } catch (error) {
    console.error('Registration error:', error.message)
    res.status(500).json({
      success: false,
      message: error.message || 'Error during registration'
    })
  }
}

// Login User
export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    console.log('Login request received:', { email })

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      })
    }

    // Find user and include password field
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password')

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      })
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Your account has been deactivated'
      })
    }

    // Check password
    const isPasswordMatch = await user.matchPassword(password)

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      })
    }

    console.log('User logged in successfully:', user._id)

    // Generate token
    const token = generateToken(user._id)

    // Return response
    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        username: user.username
      }
    })
  } catch (error) {
    console.error('Login error:', error.message)
    res.status(500).json({
      success: false,
      message: 'Error during login'
    })
  }
}

// Get Current User
export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        username: user.username,
        gender: user.gender,
        dob: user.dob,
        address: user.address,
        school_name: user.school_name,
        graduation_year: user.graduation_year,
        gpa: user.gpa,
        field_of_study: user.field_of_study,
        createdAt: user.createdAt
      }
    })
  } catch (error) {
    console.error('Get user error:', error)
    res.status(500).json({
      success: false,
      message: 'Error fetching user data'
    })
  }
}

// Logout (frontend handles this by removing token)
export const logout = async (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Logged out successfully'
  })
}
