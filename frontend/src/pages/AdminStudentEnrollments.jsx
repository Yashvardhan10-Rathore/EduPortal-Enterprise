import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAdminAuth } from '../hooks/useAdminAuth'
import { showError } from '../utils/toast'
import api from '../services/api'
import AdminHeader from '../components/admin/AdminHeader'
import AdminSidebar from '../components/admin/AdminSidebar'

export default function AdminStudentEnrollments() {
  const navigate = useNavigate()
  const { isAdminAuthenticated } = useAdminAuth()
  const [loading, setLoading] = useState(true)
  const [students, setStudents] = useState([])
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [studentEnrollments, setStudentEnrollments] = useState([])
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    if (!isAdminAuthenticated) {
      navigate('/admin/login')
      return
    }
    fetchStudents()
  }, [navigate, isAdminAuthenticated])

  const fetchStudents = async () => {
    try {
      setLoading(true)
      const response = await api.get('/admin/students?page=1&limit=100')
      if (response.data.success) {
        const formatted = response.data.data.map((student, index) => ({
          id: student._id,
          name: `${student.first_name} ${student.last_name}`,
          email: student.email,
          studentId: `EDU-${new Date(student.createdAt).getFullYear()}-${String(index + 1).padStart(4, '0')}`,
          course: student.field_of_study,
          enrollments: student.enrollments || [],
          ...student
        }))
        setStudents(formatted)
      }
    } catch (error) {
      console.error('Error fetching students:', error)
      showError('Failed to fetch students')
    } finally {
      setLoading(false)
    }
  }

  const handleSelectStudent = (student) => {
    setSelectedStudent(student)
    setStudentEnrollments(student.enrollments || [])
  }

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="bg-background text-on-surface min-h-screen flex">
      <AdminSidebar />
      <main className="flex-1 lg:ml-[280px] flex flex-col min-h-screen">
        <AdminHeader />
        <div className="p-gutter max-w-container-max mx-auto w-full space-y-lg flex-1">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex text-on-surface-variant font-body-sm mb-sm">
            <ol className="flex items-center space-x-2">
              <li><a className="hover:text-primary transition-colors" href="#">Dashboard</a></li>
              <li className="flex items-center gap-xs"><span className="material-symbols-outlined text-[16px]">chevron_right</span></li>
              <li className="text-primary font-bold">Student Enrollments</li>
            </ol>
          </nav>

          <h1 className="font-headline-lg text-headline-lg text-primary">Student Enrollments</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
            {/* Students List */}
            <div className="lg:col-span-1 bg-surface-container-low rounded-lg border border-outline-variant overflow-hidden">
              <div className="p-md border-b border-outline-variant">
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-outline">search</span>
                  <input
                    className="w-full pl-xl pr-md py-base border border-outline-variant rounded-lg text-body-sm focus:ring-2 focus:ring-primary focus:border-primary"
                    placeholder="Search students..."
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="overflow-y-auto max-h-[600px]">
                {loading ? (
                  <div className="p-lg text-center text-on-surface-variant">
                    <span className="material-symbols-outlined animate-spin text-[24px] text-primary">refresh</span>
                  </div>
                ) : filteredStudents.length === 0 ? (
                  <div className="p-lg text-center text-on-surface-variant">
                    <p className="text-body-sm">No students found</p>
                  </div>
                ) : (
                  <div className="divide-y divide-outline-variant">
                    {filteredStudents.map((student) => (
                      <button
                        key={student.id}
                        onClick={() => handleSelectStudent(student)}
                        className={`w-full text-left p-md transition-colors ${
                          selectedStudent?.id === student.id
                            ? 'bg-primary-fixed text-primary'
                            : 'hover:bg-surface-container-high'
                        }`}
                      >
                        <p className="font-body-sm font-bold">{student.name}</p>
                        <p className="text-body-xs text-on-surface-variant">{student.email}</p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Enrollments Details */}
            <div className="lg:col-span-2 bg-surface-container-low rounded-lg border border-outline-variant overflow-hidden">
              {selectedStudent ? (
                <div className="p-lg space-y-lg">
                  <div>
                    <h2 className="font-headline-sm text-headline-sm text-primary mb-md">{selectedStudent.name}</h2>
                    <div className="grid grid-cols-2 gap-md text-body-sm">
                      <div>
                        <p className="text-on-surface-variant">Student ID</p>
                        <p className="font-bold text-on-surface">{selectedStudent.studentId}</p>
                      </div>
                      <div>
                        <p className="text-on-surface-variant">Email</p>
                        <p className="font-bold text-on-surface">{selectedStudent.email}</p>
                      </div>
                      <div>
                        <p className="text-on-surface-variant">Field of Study</p>
                        <p className="font-bold text-on-surface">{selectedStudent.course}</p>
                      </div>
                      <div>
                        <p className="text-on-surface-variant">GPA</p>
                        <p className="font-bold text-on-surface">{selectedStudent.gpa?.toFixed(2) || 'N/A'}</p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-outline-variant pt-lg">
                    <h3 className="font-headline-sm text-headline-sm text-primary mb-md">
                      Enrollments ({studentEnrollments.length})
                    </h3>
                    {studentEnrollments.length === 0 ? (
                      <p className="text-body-sm text-on-surface-variant">No enrollments yet</p>
                    ) : (
                      <div className="space-y-md">
                        {studentEnrollments.map((enrollment, index) => (
                          <div key={index} className="bg-surface-container-high rounded-lg p-md border border-outline-variant">
                            <div className="flex items-start justify-between mb-md">
                              <div>
                                <p className="font-body-sm font-bold text-on-surface">{enrollment.courseName}</p>
                                <p className="text-body-xs text-on-surface-variant">{enrollment.category}</p>
                              </div>
                              <span className={`inline-flex items-center px-sm py-xs rounded-full text-[12px] font-bold ${
                                enrollment.status === 'completed'
                                  ? 'bg-green-100 text-green-800'
                                  : enrollment.status === 'in-progress'
                                  ? 'bg-blue-100 text-blue-800'
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {enrollment.status}
                              </span>
                            </div>
                            <div className="grid grid-cols-3 gap-md text-body-xs">
                              <div>
                                <p className="text-on-surface-variant">Credits</p>
                                <p className="font-bold text-on-surface">{enrollment.credits}</p>
                              </div>
                              <div>
                                <p className="text-on-surface-variant">Grade</p>
                                <p className="font-bold text-on-surface">{enrollment.grade || 'N/A'}</p>
                              </div>
                              <div>
                                <p className="text-on-surface-variant">Enrolled</p>
                                <p className="font-bold text-on-surface">
                                  {new Date(enrollment.enrolledAt).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="p-lg text-center text-on-surface-variant">
                  <span className="material-symbols-outlined text-[48px] opacity-50">person</span>
                  <p className="mt-md text-body-sm">Select a student to view enrollments</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
