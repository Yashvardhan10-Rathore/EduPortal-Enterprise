import express from 'express'
import {
  adminLogin,
  getDashboardStats,
  getAllStudents,
  getStudent,
  updateStudent,
  deleteStudent,
  createStudent,
  bulkDeleteStudents,
  getEnrollmentReports,
  exportToCSV,
  getStudentAnalytics
} from '../controllers/adminController.js'
import { protectAdmin } from '../middleware/auth.js'

const router = express.Router()

// Public routes
router.post('/login', adminLogin)

// Protected routes (require admin authentication)
router.get('/stats', protectAdmin, getDashboardStats)
router.get('/students', protectAdmin, getAllStudents)
router.post('/students', protectAdmin, createStudent)
router.post('/students/bulk-delete', protectAdmin, bulkDeleteStudents)
router.get('/students/:id', protectAdmin, getStudent)
router.put('/students/:id', protectAdmin, updateStudent)
router.delete('/students/:id', protectAdmin, deleteStudent)
router.get('/reports/enrollments', protectAdmin, getEnrollmentReports)
router.get('/reports/analytics', protectAdmin, getStudentAnalytics)
router.get('/export/csv', protectAdmin, exportToCSV)

export default router
