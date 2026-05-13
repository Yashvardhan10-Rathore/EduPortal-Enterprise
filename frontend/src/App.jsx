import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { AuthProvider } from './context/AuthContext'
import { AdminAuthProvider } from './context/AdminAuthContext'
import ScrollToTop from './components/ScrollToTop'
import ProtectedRoute from './components/ProtectedRoute'
import ProtectedAdminRoute from './components/ProtectedAdminRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import RegisterStep1 from './pages/RegisterStep1'
import RegisterStep2 from './pages/RegisterStep2'
import RegisterStep3 from './pages/RegisterStep3'
import ForgotPassword from './pages/ForgotPassword'
import Courses from './pages/Courses'
import Enrollments from './pages/Enrollments'
import AcademicRecords from './pages/AcademicRecords'
import Contact from './pages/Contact'
import About from './pages/About'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import CampusMap from './pages/CampusMap'
import Accessibility from './pages/Accessibility'
import Careers from './pages/Careers'
import AdminDashboard from './pages/AdminDashboard'
import AdminLogin from './pages/AdminLogin'
import AdminReports from './pages/AdminReports'
import AdminStudentEnrollments from './pages/AdminStudentEnrollments'
import NotFound from './pages/NotFound'

function App() {
  return (
    <AuthProvider>
      <AdminAuthProvider>
        <>
          <ToastContainer 
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
          <Router>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/register-step-1" element={<RegisterStep1 />} />
              <Route path="/register-step-2" element={<RegisterStep2 />} />
              <Route path="/register-step-3" element={<RegisterStep3 />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/courses" element={<ProtectedRoute><Courses /></ProtectedRoute>} />
              <Route path="/enrollments" element={<ProtectedRoute><Enrollments /></ProtectedRoute>} />
              <Route path="/academic-records" element={<ProtectedRoute><AcademicRecords /></ProtectedRoute>} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<About />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/campus-map" element={<CampusMap />} />
              <Route path="/accessibility" element={<Accessibility />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<ProtectedAdminRoute><AdminDashboard /></ProtectedAdminRoute>} />
              <Route path="/admin/reports" element={<ProtectedAdminRoute><AdminReports /></ProtectedAdminRoute>} />
              <Route path="/admin/enrollments" element={<ProtectedAdminRoute><AdminStudentEnrollments /></ProtectedAdminRoute>} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Router>
        </>
      </AdminAuthProvider>
    </AuthProvider>
  )
}

export default App
