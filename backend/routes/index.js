import express from 'express'
import authRoutes from './auth.js'
import adminRoutes from './admin.js'
import enrollmentRoutes from './enrollment.js'

const router = express.Router()

router.use('/auth', authRoutes)
router.use('/admin', adminRoutes)
router.use('/enrollment', enrollmentRoutes)

export default router
