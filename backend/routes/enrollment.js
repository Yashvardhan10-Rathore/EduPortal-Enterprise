import express from 'express'
import {
  enrollCourse,
  getEnrollments,
  dropCourse,
  getAcademicRecords
} from '../controllers/enrollmentController.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

// Protected routes (require user authentication)
router.post('/enroll', protect, enrollCourse)
router.get('/my-enrollments', protect, getEnrollments)
router.post('/drop', protect, dropCourse)
router.get('/academic-records', protect, getAcademicRecords)

export default router
