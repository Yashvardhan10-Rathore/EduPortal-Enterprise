import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useAuth } from '../hooks/useAuth'
import { showError, showSuccess } from '../utils/toast'
import api from '../services/api'

export default function Courses() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const [selectedFaculty, setSelectedFaculty] = useState('business')
  const [enrolledCourses, setEnrolledCourses] = useState([])
  const [loading, setLoading] = useState(false)
  const [showEnrollModal, setShowEnrollModal] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState(null)

  const courses = [
    {
      id: 'course-001',
      title: 'Advanced Data Analytics for Executives',
      category: 'BUSINESS',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_wB52ShtfP37iGEZD8sC8jqg4UU99JAN_3OViGNhkzDQKFtIrjGiYjPdfTNqWCBZwatDF6r8EsbqpvP0BiPQAHYp3fOsJ87zVYysTcVlaQ7ExGceEJeqpx9DV7eTOWPp9-qhDvLwY0NL31jJytntutOgzpyBusXbyxEdj0HmrgcZGW8R3rrhZzPiroKn4rUFfWtjaJ6jfOA_-67AUUTzw9ZEd5dabp1yUBnqL7JmRsj32z90UimMikWthn-7HOHzpDU1f44iin0Q',
      credits: 4
    },
    {
      id: 'course-002',
      title: 'Structural Integrity & Material Science',
      category: 'ENGINEERING',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCo2VgbMg1_W9RFgA6-DJPqZ6PzSrGKzP9dMsNp63fw19SN4sd3VqFjpLDD33W44tvwlBKL7v9po6-5ygyjRF1A8cbvq0tOHSHK_u_2wL8K-HeUuWU8RfHU81eDMiZ0Ev9X_fzhTRYHLnHSD2UWLk7_spNWQBTC77Ncmk-yenfgSVp-SaZ_JkmfFb6_BvZ-OKy_eVy93VjccKzIomEPPqsGus4fsRc53KFYnb7tTA8kJAvBTR8r4lQQZOwy1yyIh6-0j-P0TGh3dRI',
      credits: 3
    },
    {
      id: 'course-003',
      title: 'Cloud Architecture Patterns',
      category: 'COMPUTER SCIENCE',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB2GvtqtIV1LYm-Mjh6gnzqvk9obsUv3BCGqBqHqVN4geEMJRVLxUlUMIRBdOJPEb_iUipL58VL6JmEhMqHJ_iu2S_hGjjUr4kEaDcfbv7Q8YEjSREoajfFQX2suFZDNkkySmkaA01_Bfg_KqxtwLu_AEORelxTDYBGMHYqjZVAV-BWLV_IxLNUGNzi2RkX8tBRjz4pa7WhJkA-BK07xASsbAmuQOmnVaeZ-_je-clPX37Ey1c_2Ga9Ap2-yyJWFvhWbsnhyHT9LmI',
      credits: 4
    },
    {
      id: 'course-004',
      title: 'Ethical Leadership in Corporations',
      category: 'BUSINESS',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6czogVAYL6EIQAwdz5IZUbWdpQJy1UC_EeF7ktRduaA8CILtp8GxRolamaWFDYXsIZHPBsSVxpLLdEESz0SAATwFHb1aNRpj1rzGESeyRjq8lDQreg2a7xFfHBJc0parop4h5hx840cWfNZVQK6xDR2tJ8NtbC2Sh6FgaaoVjiPXRxvc07uJV-JOO1O9gAx9tGZDiARLxUMxBdsGfRmqGCrtZWNqQYkrzP-KAGQiLfg7M8LTH30knuXx97DaSdrWjGgRrey74nu0',
      credits: 2
    }
  ]

  // Fetch enrolled courses on mount
  useEffect(() => {
    if (isAuthenticated) {
      fetchEnrollments()
    }
  }, [isAuthenticated])

  const fetchEnrollments = async () => {
    try {
      const response = await api.get('/enrollment/my-enrollments')
      if (response.data.success) {
        setEnrolledCourses(response.data.enrollments)
      }
    } catch (error) {
      console.error('Error fetching enrollments:', error)
    }
  }

  const handleEnrollClick = (course) => {
    if (!isAuthenticated) {
      showError('Please login to enroll in courses')
      navigate('/login')
      return
    }

    const isEnrolled = enrolledCourses.some(e => e.courseId === course.id)
    if (isEnrolled) {
      showError('You are already enrolled in this course')
      return
    }

    setSelectedCourse(course)
    setShowEnrollModal(true)
  }

  const confirmEnrollment = async () => {
    if (!selectedCourse) return

    setLoading(true)
    try {
      const response = await api.post('/enrollment/enroll', {
        courseId: selectedCourse.id,
        courseName: selectedCourse.title,
        category: selectedCourse.category,
        credits: selectedCourse.credits
      })

      if (response.data.success) {
        showSuccess(`Successfully enrolled in ${selectedCourse.title}!`)
        setEnrolledCourses([...enrolledCourses, response.data.enrollment])
        setShowEnrollModal(false)
        setSelectedCourse(null)
      }
    } catch (error) {
      showError(error.response?.data?.message || 'Enrollment failed')
    } finally {
      setLoading(false)
    }
  }

  const isEnrolled = (courseId) => {
    return enrolledCourses.some(e => e.courseId === courseId)
  }

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col">
      <ToastContainer />
      <Header />
      <div className="flex-1 flex max-w-container-max mx-auto w-full relative">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col h-[calc(100vh-72px)] sticky top-[72px] w-[280px] p-sm space-y-base bg-primary dark:bg-on-surface text-on-primary dark:text-inverse-on-surface shadow-xl">
          <div className="px-sm py-md">
            <h2 className="font-headline-sm text-headline-sm font-black text-on-primary">Student Portal</h2>
            <p className="text-body-sm opacity-70">Management Suite</p>
          </div>
          <nav className="flex-1 flex flex-col space-y-xs overflow-y-auto">
            <Link to="/" className="flex items-center gap-sm px-sm py-base text-on-primary/70 hover:bg-on-primary/10 hover:text-on-primary rounded-lg transition-all duration-200">
              <span className="material-symbols-outlined">dashboard</span>
              <span className="font-label-caps text-label-caps">Dashboard</span>
            </Link>
            <Link to="/courses" className="flex items-center gap-sm px-sm py-base bg-secondary-container text-on-secondary-container font-bold rounded-lg border-l-4 border-on-secondary-container transition-all duration-200">
              <span className="material-symbols-outlined">school</span>
              <span className="font-label-caps text-label-caps">My Courses</span>
            </Link>
            <Link to="/enrollments" className="flex items-center gap-sm px-sm py-base text-on-primary/70 hover:bg-on-primary/10 hover:text-on-primary rounded-lg transition-all duration-200">
              <span className="material-symbols-outlined">assignment_ind</span>
              <span className="font-label-caps text-label-caps">Enrollments</span>
            </Link>
            <Link to="/academic-records" className="flex items-center gap-sm px-sm py-base text-on-primary/70 hover:bg-on-primary/10 hover:text-on-primary rounded-lg transition-all duration-200">
              <span className="material-symbols-outlined">description</span>
              <span className="font-label-caps text-label-caps">Academic Records</span>
            </Link>
            <Link to="/contact" className="flex items-center gap-sm px-sm py-base text-on-primary/70 hover:bg-on-primary/10 hover:text-on-primary rounded-lg transition-all duration-200">
              <span className="material-symbols-outlined">help</span>
              <span className="font-label-caps text-label-caps">Support</span>
            </Link>
          </nav>
          <div className="pt-base border-t border-on-primary/10 flex flex-col space-y-xs">
            <Link to="#" className="flex items-center gap-sm px-sm py-base text-on-primary/70 hover:bg-on-primary/10 hover:text-on-primary rounded-lg transition-all duration-200">
              <span className="material-symbols-outlined">settings</span>
              <span className="font-label-caps text-label-caps text-sm">Settings</span>
            </Link>
            <Link to="#" className="flex items-center gap-sm px-sm py-base text-on-primary/70 hover:bg-on-primary/10 hover:text-on-primary rounded-lg transition-all duration-200">
              <span className="material-symbols-outlined">logout</span>
              <span className="font-label-caps text-label-caps text-sm">Logout</span>
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-gutter bg-surface-container-low min-h-screen">
          <div className="max-w-6xl mx-auto">
            <nav className="mb-lg flex items-center gap-xs text-body-sm text-on-surface-variant">
              <span>Academic</span>
              <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              <span className="font-bold text-primary">Course Catalog</span>
            </nav>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-md mb-xl">
              <div className="space-y-base">
                <h1 className="font-display text-display text-primary">Browse Courses</h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                  Explore our comprehensive curriculum designed to prepare you for the highest levels of professional excellence in the modern enterprise landscape.
                </p>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-gutter">
              {/* Filters */}
              <aside className="w-full lg:w-64 flex-shrink-0 space-y-lg">
                <div className="bg-surface-container-lowest rounded-xl p-md shadow-sm border border-outline-variant">
                  <h3 className="font-label-caps text-label-caps text-primary mb-md">FACULTY</h3>
                  <div className="space-y-sm">
                    {['School of Engineering', 'Business Administration', 'Computer Science', 'Humanities'].map((faculty) => (
                      <label key={faculty} className="flex items-center gap-sm cursor-pointer group">
                        <input className="w-4 h-4 rounded border-outline-variant text-secondary focus:ring-secondary/20" type="checkbox" />
                        <span className="font-body-sm text-on-surface group-hover:text-primary transition-colors">{faculty}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </aside>

              {/* Courses Grid */}
              <div className="flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                  {courses.map((course, idx) => (
                    <div key={idx} className="group bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant hover:shadow-md hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
                      <div className="h-32 bg-primary overflow-hidden relative">
                        <img className="w-full h-full object-cover opacity-80" src={course.image} alt={course.title} />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
                        <span className="absolute bottom-base left-base bg-secondary-container text-on-secondary-container font-label-caps text-label-caps px-base py-xs rounded">
                          {course.category}
                        </span>
                      </div>
                      <div className="p-md flex-1 flex flex-col border-t-8 border-primary">
                        <h3 className="font-headline-sm text-headline-sm text-primary mb-sm">{course.title}</h3>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mb-md line-clamp-3">
                          Master the strategic application of statistical models and predictive analytics to drive enterprise decision-making at scale.
                        </p>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center gap-xs text-secondary">
                            <span className="material-symbols-outlined text-[18px]">schedule</span>
                            <span className="font-label-caps text-label-caps">{course.credits} CREDIT HOURS</span>
                          </div>
                          <button 
                            onClick={() => handleEnrollClick(course)}
                            disabled={isEnrolled(course.id)}
                            className={`font-button text-button px-md py-xs rounded-lg transition-colors ${
                              isEnrolled(course.id)
                                ? 'bg-green-600 text-white cursor-not-allowed'
                                : 'bg-primary text-on-primary hover:bg-secondary'
                            }`}
                          >
                            {isEnrolled(course.id) ? 'Enrolled ✓' : 'Enroll'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                <div className="mt-xl flex items-center justify-center gap-sm">
                  <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container-highest transition-colors">
                    <span className="material-symbols-outlined">chevron_left</span>
                  </button>
                  <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-on-primary font-bold">1</button>
                  <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container-highest transition-colors font-medium">
                    2
                  </button>
                  <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container-highest transition-colors font-medium">
                    3
                  </button>
                  <span className="text-on-surface-variant">...</span>
                  <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container-highest transition-colors font-medium">
                    12
                  </button>
                  <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:bg-surface-container-highest transition-colors">
                    <span className="material-symbols-outlined">chevron_right</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
      <Footer />

      {/* Enrollment Confirmation Modal */}
      {showEnrollModal && selectedCourse && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-gutter">
          <div className="bg-surface-container-lowest rounded-xl shadow-xl max-w-md w-full p-lg border border-outline-variant">
            <div className="flex items-center gap-md mb-md">
              <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-on-secondary-container">school</span>
              </div>
              <div>
                <h2 className="font-headline-sm text-headline-sm text-primary">Confirm Enrollment</h2>
                <p className="font-body-sm text-on-surface-variant">Are you sure you want to enroll?</p>
              </div>
            </div>

            <div className="bg-surface-container p-md rounded-lg mb-lg border-l-4 border-secondary space-y-sm">
              <div>
                <p className="font-label-caps text-label-caps text-on-surface-variant">COURSE</p>
                <p className="font-body-md text-body-md text-primary font-bold">{selectedCourse.title}</p>
              </div>
              <div className="grid grid-cols-2 gap-md">
                <div>
                  <p className="font-label-caps text-label-caps text-on-surface-variant">CATEGORY</p>
                  <p className="font-body-sm text-body-sm">{selectedCourse.category}</p>
                </div>
                <div>
                  <p className="font-label-caps text-label-caps text-on-surface-variant">CREDITS</p>
                  <p className="font-body-sm text-body-sm">{selectedCourse.credits} hours</p>
                </div>
              </div>
            </div>

            <div className="flex gap-md">
              <button
                onClick={() => {
                  setShowEnrollModal(false)
                  setSelectedCourse(null)
                }}
                className="flex-1 px-md py-sm rounded-lg border border-outline-variant text-on-surface font-button hover:bg-surface-container transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmEnrollment}
                disabled={loading}
                className="flex-1 px-md py-sm rounded-lg bg-primary text-on-primary font-button hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-xs"
              >
                {loading ? (
                  <>
                    <span className="animate-spin">⏳</span>
                    Enrolling...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-[18px]">check_circle</span>
                    Confirm Enrollment
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
