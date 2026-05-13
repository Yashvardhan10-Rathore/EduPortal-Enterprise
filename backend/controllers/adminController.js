import User from '../models/User.js'
import jwt from 'jsonwebtoken'

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  })
}

// Admin Login
export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      })
    }

    // Check admin credentials
    if (email !== 'admin@aspire.com' || password !== 'Admin@123') {
      return res.status(401).json({
        success: false,
        message: 'Invalid admin credentials'
      })
    }

    // Generate token for admin
    const token = jwt.sign(
      { email, role: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    )

    res.status(200).json({
      success: true,
      message: 'Admin login successful',
      token,
      admin: {
        email: 'admin@aspire.com',
        role: 'admin'
      }
    })
  } catch (error) {
    console.error('Admin login error:', error)
    res.status(500).json({
      success: false,
      message: 'Error during admin login'
    })
  }
}

// Get Dashboard Stats
export const getDashboardStats = async (req, res) => {
  try {
    const totalStudents = await User.countDocuments()
    const activeStudents = await User.countDocuments({ isActive: true })
    const recentEnrollments = await User.countDocuments({
      createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
    })

    res.status(200).json({
      success: true,
      stats: {
        totalStudents,
        activeStudents,
        recentEnrollments,
        activeCourses: 486, // Mock data
        totalCourses: 1200 // Mock data
      }
    })
  } catch (error) {
    console.error('Dashboard stats error:', error)
    res.status(500).json({
      success: false,
      message: 'Error fetching dashboard stats'
    })
  }
}

// Get All Students (with pagination and filtering)
export const getAllStudents = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', status = 'all' } = req.query
    const skip = (page - 1) * limit

    let query = {}

    // Search filter
    if (search) {
      query.$or = [
        { first_name: { $regex: search, $options: 'i' } },
        { last_name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { username: { $regex: search, $options: 'i' } }
      ]
    }

    // Status filter
    if (status !== 'all') {
      if (status === 'active') {
        query.isActive = true
      } else if (status === 'inactive') {
        query.isActive = false
      }
    }

    const total = await User.countDocuments(query)
    const students = await User.find(query)
      .select('-password')
      .limit(limit)
      .skip(skip)
      .sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      data: students,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Get students error:', error)
    res.status(500).json({
      success: false,
      message: 'Error fetching students'
    })
  }
}

// Get Single Student
export const getStudent = async (req, res) => {
  try {
    const { id } = req.params

    const student = await User.findById(id).select('-password')

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      })
    }

    res.status(200).json({
      success: true,
      data: student
    })
  } catch (error) {
    console.error('Get student error:', error)
    res.status(500).json({
      success: false,
      message: 'Error fetching student'
    })
  }
}

// Update Student
export const updateStudent = async (req, res) => {
  try {
    const { id } = req.params
    const updates = req.body

    // Don't allow password updates through this endpoint
    delete updates.password

    const student = await User.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true
    }).select('-password')

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      data: student
    })
  } catch (error) {
    console.error('Update student error:', error)
    res.status(500).json({
      success: false,
      message: error.message || 'Error updating student'
    })
  }
}

// Delete Student
export const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params

    const student = await User.findByIdAndDelete(id)

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Student deleted successfully'
    })
  } catch (error) {
    console.error('Delete student error:', error)
    res.status(500).json({
      success: false,
      message: 'Error deleting student'
    })
  }
}

// Create Student (Admin)
export const createStudent = async (req, res) => {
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

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { username }]
    })

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: existingUser.email === email ? 'Email already registered' : 'Username already taken'
      })
    }

    // Create user
    const user = await User.create({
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
      achievements: achievements || '',
      username,
      password,
      newsletter: newsletter || false
    })

    res.status(201).json({
      success: true,
      message: 'Student created successfully',
      data: {
        id: user._id,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        username: user.username
      }
    })
  } catch (error) {
    console.error('Create student error:', error)
    res.status(500).json({
      success: false,
      message: error.message || 'Error creating student'
    })
  }
}


// Bulk Delete Students
export const bulkDeleteStudents = async (req, res) => {
  try {
    const { studentIds } = req.body

    if (!studentIds || !Array.isArray(studentIds) || studentIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide student IDs'
      })
    }

    const result = await User.deleteMany({ _id: { $in: studentIds } })

    res.status(200).json({
      success: true,
      message: `${result.deletedCount} students deleted successfully`,
      deletedCount: result.deletedCount
    })
  } catch (error) {
    console.error('Bulk delete error:', error)
    res.status(500).json({
      success: false,
      message: 'Error deleting students'
    })
  }
}

// Get Enrollment Reports
export const getEnrollmentReports = async (req, res) => {
  try {
    const students = await User.find()

    const reports = {
      totalStudents: students.length,
      totalEnrollments: 0,
      totalCredits: 0,
      enrollmentByStatus: {
        enrolled: 0,
        completed: 0,
        dropped: 0
      },
      studentEnrollmentDetails: []
    }

    students.forEach(student => {
      const enrollments = student.enrollments || []
      reports.totalEnrollments += enrollments.length
      reports.totalCredits += enrollments.reduce((sum, e) => sum + e.credits, 0)

      enrollments.forEach(enrollment => {
        if (enrollment.status === 'enrolled') reports.enrollmentByStatus.enrolled++
        else if (enrollment.status === 'completed') reports.enrollmentByStatus.completed++
        else if (enrollment.status === 'dropped') reports.enrollmentByStatus.dropped++
      })

      reports.studentEnrollmentDetails.push({
        studentId: student._id,
        name: `${student.first_name} ${student.last_name}`,
        email: student.email,
        totalEnrollments: enrollments.length,
        totalCredits: enrollments.reduce((sum, e) => sum + e.credits, 0),
        courses: enrollments.map(e => ({
          courseId: e.courseId,
          courseName: e.courseName,
          credits: e.credits,
          status: e.status
        }))
      })
    })

    res.status(200).json({
      success: true,
      reports
    })
  } catch (error) {
    console.error('Get reports error:', error)
    res.status(500).json({
      success: false,
      message: 'Error fetching reports'
    })
  }
}

// Export to CSV
export const exportToCSV = async (req, res) => {
  try {
    const students = await User.find()

    let csv = 'First Name,Last Name,Email,GPA,Field of Study,Total Enrollments,Total Credits\n'

    students.forEach(student => {
      const enrollments = student.enrollments || []
      const totalCredits = enrollments.reduce((sum, e) => sum + e.credits, 0)
      csv += `"${student.first_name}","${student.last_name}","${student.email}",${student.gpa},"${student.field_of_study}",${enrollments.length},${totalCredits}\n`
    })

    res.setHeader('Content-Type', 'text/csv')
    res.setHeader('Content-Disposition', 'attachment; filename="students.csv"')
    res.send(csv)
  } catch (error) {
    console.error('Export CSV error:', error)
    res.status(500).json({
      success: false,
      message: 'Error exporting to CSV'
    })
  }
}

// Get Student Analytics
export const getStudentAnalytics = async (req, res) => {
  try {
    const students = await User.find()

    const analytics = {
      totalStudents: students.length,
      averageGPA: students.length > 0 ? (students.reduce((sum, s) => sum + s.gpa, 0) / students.length).toFixed(2) : 0,
      gpaDistribution: {
        excellent: students.filter(s => s.gpa >= 3.7).length,
        good: students.filter(s => s.gpa >= 3.0 && s.gpa < 3.7).length,
        average: students.filter(s => s.gpa >= 2.0 && s.gpa < 3.0).length,
        below: students.filter(s => s.gpa < 2.0).length
      },
      fieldOfStudyDistribution: {},
      enrollmentStats: {
        averageEnrollmentsPerStudent: students.length > 0 ? (students.reduce((sum, s) => sum + (s.enrollments?.length || 0), 0) / students.length).toFixed(2) : 0,
        totalEnrollments: students.reduce((sum, s) => sum + (s.enrollments?.length || 0), 0),
        totalCredits: students.reduce((sum, s) => sum + ((s.enrollments || []).reduce((cs, e) => cs + e.credits, 0)), 0)
      }
    }

    // Calculate field of study distribution
    students.forEach(student => {
      const field = student.field_of_study || 'Unknown'
      analytics.fieldOfStudyDistribution[field] = (analytics.fieldOfStudyDistribution[field] || 0) + 1
    })

    res.status(200).json({
      success: true,
      analytics
    })
  } catch (error) {
    console.error('Get analytics error:', error)
    res.status(500).json({
      success: false,
      message: 'Error fetching analytics'
    })
  }
}
