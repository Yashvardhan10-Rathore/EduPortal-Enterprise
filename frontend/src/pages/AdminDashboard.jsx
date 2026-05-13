import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAdminAuth } from '../hooks/useAdminAuth'
import { showError, showSuccess } from '../utils/toast'
import api from '../services/api'
import AdminHeader from '../components/admin/AdminHeader'
import AdminSidebar from '../components/admin/AdminSidebar'
import DashboardStats from '../components/admin/DashboardStats'
import StudentTable from '../components/admin/StudentTable'
import StudentProfileModal from '../components/admin/StudentProfileModal'
import AddStudentModal from '../components/admin/AddStudentModal'
import EditStudentModal from '../components/admin/EditStudentModal'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const { admin, isAdminAuthenticated } = useAdminAuth()
  const [students, setStudents] = useState([])
  const [filteredStudents, setFilteredStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(10)
  const [stats, setStats] = useState({
    totalStudents: 0,
    activeCourses: 0,
    recentEnrollments: 0
  })

  // Check admin access
  useEffect(() => {
    if (!isAdminAuthenticated) {
      navigate('/admin/login')
      return
    }

    fetchStudents()
  }, [navigate, isAdminAuthenticated])

  // Fetch students from backend
  const fetchStudents = async () => {
    try {
      setLoading(true)
      
      // Fetch stats
      const statsResponse = await api.get('/admin/stats')
      if (statsResponse.data.success) {
        setStats(statsResponse.data.stats)
      }

      // Fetch students
      const studentsResponse = await api.get('/admin/students?page=1&limit=100')
      if (studentsResponse.data.success) {
        const formattedStudents = studentsResponse.data.data.map((student, index) => ({
          id: student._id,
          name: `${student.first_name} ${student.last_name}`,
          email: student.email,
          studentId: `EDU-${new Date(student.createdAt).getFullYear()}-${String(index + 1).padStart(4, '0')}`,
          course: student.field_of_study,
          status: student.isActive ? 'enrolled' : 'inactive',
          gpa: student.gpa,
          enrollmentDate: new Date(student.createdAt).toISOString().split('T')[0],
          phone: 'N/A',
          address: student.address,
          avatar: null,
          ...student
        }))
        setStudents(formattedStudents)
        setFilteredStudents(formattedStudents)
      }
    } catch (error) {
      console.error('Error fetching data:', error)
      showError('Failed to fetch students')
    } finally {
      setLoading(false)
    }
  }

  // Handle search and filter
  useEffect(() => {
    let filtered = students

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(student =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.studentId.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter(student => student.status === filterStatus)
    }

    setFilteredStudents(filtered)
    setCurrentPage(1)
  }, [searchTerm, filterStatus, students])

  // Pagination
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedStudents = filteredStudents.slice(startIndex, startIndex + itemsPerPage)

  // Handle add student
  const handleAddStudent = () => {
    setShowAddModal(true)
  }

  // Handle edit student
  const handleEditStudent = (student) => {
    setSelectedStudent(student)
    setShowEditModal(true)
  }

  // Handle bulk delete
  const handleBulkDelete = async (studentIds) => {
    try {
      const response = await api.post('/admin/students/bulk-delete', { studentIds })
      if (response.data.success) {
        setStudents(students.filter(s => !studentIds.includes(s.id)))
        showSuccess(`${studentIds.length} student(s) deleted successfully`)
      }
    } catch (error) {
      showError('Failed to delete students')
    }
  }

  // Handle delete student
  const handleDeleteStudent = async (studentId) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        const response = await api.delete(`/admin/students/${studentId}`)
        if (response.data.success) {
          setStudents(students.filter(s => s.id !== studentId))
          showSuccess('Student deleted successfully')
        }
      } catch (error) {
        showError('Failed to delete student')
      }
    }
  }

  // Handle view profile
  const handleViewProfile = (student) => {
    setSelectedStudent(student)
    setShowModal(true)
  }

  // Handle add student success
  const handleAddStudentSuccess = () => {
    setShowAddModal(false)
    fetchStudents()
  }

  // Handle edit student success
  const handleEditStudentSuccess = () => {
    setShowEditModal(false)
    setSelectedStudent(null)
    fetchStudents()
  }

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
              <li className="text-primary font-bold">Students</li>
            </ol>
          </nav>

          {/* Stats Grid */}
          <DashboardStats stats={stats} />

          {/* Student Management Table */}
          <StudentTable
            students={paginatedStudents}
            loading={loading}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filterStatus={filterStatus}
            setFilterStatus={setFilterStatus}
            onAddStudent={handleAddStudent}
            onEditStudent={handleEditStudent}
            onDeleteStudent={handleDeleteStudent}
            onViewProfile={handleViewProfile}
            onBulkDelete={handleBulkDelete}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalPages={totalPages}
            totalItems={filteredStudents.length}
            itemsPerPage={itemsPerPage}
          />
        </div>
      </main>

      {/* Student Profile Modal */}
      {showModal && (
        <StudentProfileModal
          student={selectedStudent}
          onClose={() => {
            setShowModal(false)
            setSelectedStudent(null)
          }}
        />
      )}

      {/* Add Student Modal */}
      {showAddModal && (
        <AddStudentModal
          onClose={() => setShowAddModal(false)}
          onSuccess={handleAddStudentSuccess}
        />
      )}

      {/* Edit Student Modal */}
      {showEditModal && (
        <EditStudentModal
          student={selectedStudent}
          onClose={() => {
            setShowEditModal(false)
            setSelectedStudent(null)
          }}
          onSuccess={handleEditStudentSuccess}
        />
      )}
    </div>
  )
}
