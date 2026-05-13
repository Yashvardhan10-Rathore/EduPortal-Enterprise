import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useAuth } from '../hooks/useAuth'
import { showError } from '../utils/toast'
import api from '../services/api'

export default function AcademicRecords() {
  const { isAuthenticated } = useAuth()
  const [records, setRecords] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (isAuthenticated) {
      fetchAcademicRecords()
    }
  }, [isAuthenticated])

  const fetchAcademicRecords = async () => {
    try {
      setLoading(true)
      const response = await api.get('/enrollment/academic-records')
      if (response.data.success) {
        setRecords(response.data.records)
      }
    } catch (error) {
      showError('Failed to fetch academic records')
    } finally {
      setLoading(false)
    }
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
            <Link to="/courses" className="flex items-center gap-sm px-sm py-base text-on-primary/70 hover:bg-on-primary/10 hover:text-on-primary rounded-lg transition-all duration-200">
              <span className="material-symbols-outlined">school</span>
              <span className="font-label-caps text-label-caps">My Courses</span>
            </Link>
            <Link to="/enrollments" className="flex items-center gap-sm px-sm py-base text-on-primary/70 hover:bg-on-primary/10 hover:text-on-primary rounded-lg transition-all duration-200">
              <span className="material-symbols-outlined">assignment_ind</span>
              <span className="font-label-caps text-label-caps">Enrollments</span>
            </Link>
            <Link to="/academic-records" className="flex items-center gap-sm px-sm py-base bg-secondary-container text-on-secondary-container font-bold rounded-lg border-l-4 border-on-secondary-container transition-all duration-200">
              <span className="material-symbols-outlined">description</span>
              <span className="font-label-caps text-label-caps">Academic Records</span>
            </Link>
            <Link to="/contact" className="flex items-center gap-sm px-sm py-base text-on-primary/70 hover:bg-on-primary/10 hover:text-on-primary rounded-lg transition-all duration-200">
              <span className="material-symbols-outlined">help</span>
              <span className="font-label-caps text-label-caps">Support</span>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-gutter bg-surface-container-low min-h-screen">
          <div className="max-w-6xl mx-auto">
            <nav className="mb-lg flex items-center gap-xs text-body-sm text-on-surface-variant">
              <span>Academic</span>
              <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              <span className="font-bold text-primary">Academic Records</span>
            </nav>

            <div className="mb-xl">
              <h1 className="font-display text-display text-primary mb-md">Academic Records</h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                View your complete academic profile and enrollment history
              </p>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-xl">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-md"></div>
                  <p className="text-on-surface-variant">Loading academic records...</p>
                </div>
              </div>
            ) : records ? (
              <div className="space-y-xl">
                {/* Personal Information */}
                <div className="bg-surface-container-lowest rounded-xl p-lg border border-outline-variant shadow-sm">
                  <h2 className="font-headline-md text-headline-md text-primary mb-md flex items-center gap-sm">
                    <span className="material-symbols-outlined">person</span>
                    Personal Information
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                    <div>
                      <p className="font-label-caps text-label-caps text-on-surface-variant mb-xs">FIRST NAME</p>
                      <p className="font-body-md text-on-surface">{records.personalInfo.firstName}</p>
                    </div>
                    <div>
                      <p className="font-label-caps text-label-caps text-on-surface-variant mb-xs">LAST NAME</p>
                      <p className="font-body-md text-on-surface">{records.personalInfo.lastName}</p>
                    </div>
                    <div>
                      <p className="font-label-caps text-label-caps text-on-surface-variant mb-xs">EMAIL</p>
                      <p className="font-body-md text-on-surface">{records.personalInfo.email}</p>
                    </div>
                    <div>
                      <p className="font-label-caps text-label-caps text-on-surface-variant mb-xs">DATE OF BIRTH</p>
                      <p className="font-body-md text-on-surface">{new Date(records.personalInfo.dob).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="font-label-caps text-label-caps text-on-surface-variant mb-xs">GENDER</p>
                      <p className="font-body-md text-on-surface capitalize">{records.personalInfo.gender}</p>
                    </div>
                    <div>
                      <p className="font-label-caps text-label-caps text-on-surface-variant mb-xs">ADDRESS</p>
                      <p className="font-body-md text-on-surface">{records.personalInfo.address}</p>
                    </div>
                  </div>
                </div>

                {/* Academic Information */}
                <div className="bg-surface-container-lowest rounded-xl p-lg border border-outline-variant shadow-sm">
                  <h2 className="font-headline-md text-headline-md text-primary mb-md flex items-center gap-sm">
                    <span className="material-symbols-outlined">school</span>
                    Academic Information
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                    <div>
                      <p className="font-label-caps text-label-caps text-on-surface-variant mb-xs">SCHOOL NAME</p>
                      <p className="font-body-md text-on-surface">{records.academicInfo.schoolName}</p>
                    </div>
                    <div>
                      <p className="font-label-caps text-label-caps text-on-surface-variant mb-xs">GRADUATION YEAR</p>
                      <p className="font-body-md text-on-surface">{records.academicInfo.graduationYear}</p>
                    </div>
                    <div>
                      <p className="font-label-caps text-label-caps text-on-surface-variant mb-xs">GPA</p>
                      <p className="font-headline-sm text-headline-sm text-secondary">{records.academicInfo.gpa}</p>
                    </div>
                    <div>
                      <p className="font-label-caps text-label-caps text-on-surface-variant mb-xs">FIELD OF STUDY</p>
                      <p className="font-body-md text-on-surface">{records.academicInfo.fieldOfStudy}</p>
                    </div>
                    {records.academicInfo.achievements && (
                      <div className="md:col-span-2">
                        <p className="font-label-caps text-label-caps text-on-surface-variant mb-xs">ACHIEVEMENTS</p>
                        <p className="font-body-md text-on-surface">{records.academicInfo.achievements}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Enrollment Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
                  <div className="bg-surface-container-lowest rounded-xl p-md border border-outline-variant shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-label-caps text-label-caps text-on-surface-variant mb-xs">TOTAL CREDITS</p>
                        <p className="font-headline-lg text-headline-lg text-primary">{records.totalCredits}</p>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary text-[24px]">schedule</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-surface-container-lowest rounded-xl p-md border border-outline-variant shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-label-caps text-label-caps text-on-surface-variant mb-xs">ENROLLED COURSES</p>
                        <p className="font-headline-lg text-headline-lg text-secondary">{records.enrolledCourses}</p>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                        <span className="material-symbols-outlined text-secondary text-[24px]">school</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-surface-container-lowest rounded-xl p-md border border-outline-variant shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-label-caps text-label-caps text-on-surface-variant mb-xs">COMPLETED COURSES</p>
                        <p className="font-headline-lg text-headline-lg text-green-600">{records.completedCourses}</p>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-green-600/10 flex items-center justify-center">
                        <span className="material-symbols-outlined text-green-600 text-[24px]">check_circle</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Enrollment History */}
                {records.enrollments.length > 0 && (
                  <div className="bg-surface-container-lowest rounded-xl p-lg border border-outline-variant shadow-sm">
                    <h2 className="font-headline-md text-headline-md text-primary mb-md flex items-center gap-sm">
                      <span className="material-symbols-outlined">history</span>
                      Enrollment History
                    </h2>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-surface-container border-b border-outline-variant">
                          <tr>
                            <th className="px-md py-sm text-left font-label-caps text-label-caps text-on-surface-variant">COURSE</th>
                            <th className="px-md py-sm text-left font-label-caps text-label-caps text-on-surface-variant">CATEGORY</th>
                            <th className="px-md py-sm text-left font-label-caps text-label-caps text-on-surface-variant">CREDITS</th>
                            <th className="px-md py-sm text-left font-label-caps text-label-caps text-on-surface-variant">STATUS</th>
                            <th className="px-md py-sm text-left font-label-caps text-label-caps text-on-surface-variant">ENROLLED DATE</th>
                          </tr>
                        </thead>
                        <tbody>
                          {records.enrollments.map((enrollment, idx) => (
                            <tr key={idx} className="border-b border-outline-variant hover:bg-surface-container transition-colors">
                              <td className="px-md py-sm font-body-md text-on-surface">{enrollment.courseName}</td>
                              <td className="px-md py-sm font-body-sm text-on-surface-variant">{enrollment.category}</td>
                              <td className="px-md py-sm font-body-sm text-on-surface">{enrollment.credits}</td>
                              <td className="px-md py-sm">
                                <span className={`px-sm py-xs rounded-full font-label-caps text-label-caps text-[10px] ${
                                  enrollment.status === 'enrolled'
                                    ? 'bg-secondary/20 text-secondary'
                                    : enrollment.status === 'completed'
                                    ? 'bg-green-600/20 text-green-600'
                                    : 'bg-error/20 text-error'
                                }`}>
                                  {enrollment.status.toUpperCase()}
                                </span>
                              </td>
                              <td className="px-md py-sm font-body-sm text-on-surface-variant">
                                {new Date(enrollment.enrolledAt).toLocaleDateString()}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-surface-container-lowest rounded-xl p-xl text-center border border-outline-variant">
                <p className="font-body-lg text-on-surface-variant">No academic records found</p>
              </div>
            )}
          </div>
        </main>
      </div>
      <Footer />
    </div>
  )
}
