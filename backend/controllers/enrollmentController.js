import User from '../models/User.js'

// Enroll user in a course
export const enrollCourse = async (req, res) => {
  try {
    const { courseId, courseName, category, credits } = req.body
    const userId = req.user.id

    // Validate input
    if (!courseId || !courseName || !category || !credits) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all course details'
      })
    }

    // Find user
    const user = await User.findById(userId)
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }

    // Check if already enrolled
    const alreadyEnrolled = user.enrollments.some(e => e.courseId === courseId)
    if (alreadyEnrolled) {
      return res.status(400).json({
        success: false,
        message: 'You are already enrolled in this course'
      })
    }

    // Add enrollment
    user.enrollments.push({
      courseId,
      courseName,
      category,
      credits,
      enrolledAt: new Date(),
      status: 'enrolled'
    })

    await user.save()

    res.status(200).json({
      success: true,
      message: 'Successfully enrolled in course',
      enrollment: user.enrollments[user.enrollments.length - 1]
    })
  } catch (error) {
    console.error('Enrollment error:', error)
    res.status(500).json({
      success: false,
      message: error.message || 'Error enrolling in course'
    })
  }
}

// Get user enrollments
export const getEnrollments = async (req, res) => {
  try {
    const userId = req.user.id

    const user = await User.findById(userId)
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }

    res.status(200).json({
      success: true,
      enrollments: user.enrollments || []
    })
  } catch (error) {
    console.error('Get enrollments error:', error)
    res.status(500).json({
      success: false,
      message: 'Error fetching enrollments'
    })
  }
}

// Drop course
export const dropCourse = async (req, res) => {
  try {
    const { courseId } = req.body
    const userId = req.user.id

    if (!courseId) {
      return res.status(400).json({
        success: false,
        message: 'Course ID is required'
      })
    }

    const user = await User.findById(userId)
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }

    // Find and remove enrollment
    const enrollmentIndex = user.enrollments.findIndex(e => e.courseId === courseId)
    if (enrollmentIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment not found'
      })
    }

    user.enrollments.splice(enrollmentIndex, 1)
    await user.save()

    res.status(200).json({
      success: true,
      message: 'Successfully dropped course'
    })
  } catch (error) {
    console.error('Drop course error:', error)
    res.status(500).json({
      success: false,
      message: 'Error dropping course'
    })
  }
}

// Get academic records
export const getAcademicRecords = async (req, res) => {
  try {
    const userId = req.user.id

    const user = await User.findById(userId)
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      })
    }

    const academicRecords = {
      personalInfo: {
        firstName: user.first_name,
        lastName: user.last_name,
        email: user.email,
        dob: user.dob,
        gender: user.gender,
        address: user.address
      },
      academicInfo: {
        schoolName: user.school_name,
        graduationYear: user.graduation_year,
        gpa: user.gpa,
        fieldOfStudy: user.field_of_study,
        achievements: user.achievements
      },
      enrollments: user.enrollments || [],
      totalCredits: (user.enrollments || []).reduce((sum, e) => sum + e.credits, 0),
      enrolledCourses: (user.enrollments || []).filter(e => e.status === 'enrolled').length,
      completedCourses: (user.enrollments || []).filter(e => e.status === 'completed').length
    }

    res.status(200).json({
      success: true,
      records: academicRecords
    })
  } catch (error) {
    console.error('Get academic records error:', error)
    res.status(500).json({
      success: false,
      message: 'Error fetching academic records'
    })
  }
}
