import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAdminAuth } from '../hooks/useAdminAuth'
import { showError } from '../utils/toast'
import api from '../services/api'
import AdminHeader from '../components/admin/AdminHeader'
import AdminSidebar from '../components/admin/AdminSidebar'

export default function AdminReports() {
  const navigate = useNavigate()
  const { isAdminAuthenticated } = useAdminAuth()
  const [loading, setLoading] = useState(true)
  const [enrollmentReports, setEnrollmentReports] = useState([])
  const [analytics, setAnalytics] = useState(null)
  const [activeTab, setActiveTab] = useState('analytics')

  useEffect(() => {
    if (!isAdminAuthenticated) {
      navigate('/admin/login')
      return
    }
    fetchReports()
  }, [navigate, isAdminAuthenticated])

  const fetchReports = async () => {
    try {
      setLoading(true)
      const [analyticsRes, enrollmentRes] = await Promise.all([
        api.get('/admin/reports/analytics'),
        api.get('/admin/reports/enrollments')
      ])

      if (analyticsRes.data.success) {
        setAnalytics(analyticsRes.data.data)
      }
      if (enrollmentRes.data.success) {
        setEnrollmentReports(enrollmentRes.data.data)
      }
    } catch (error) {
      console.error('Error fetching reports:', error)
      showError('Failed to fetch reports')
    } finally {
      setLoading(false)
    }
  }

  const handleExportCSV = async () => {
    try {
      const response = await api.get('/admin/export/csv', {
        responseType: 'blob'
      })
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `students_${new Date().toISOString().split('T')[0]}.csv`)
      document.body.appendChild(link)
      link.click()
      link.parentChild.removeChild(link)
    } catch (error) {
      showError('Failed to export CSV')
    }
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
              <li className="text-primary font-bold">Reports</li>
            </ol>
          </nav>

          {/* Header */}
          <div className="flex items-center justify-between">
            <h1 className="font-headline-lg text-headline-lg text-primary">Reports & Analytics</h1>
            <button
              onClick={handleExportCSV}
              className="flex items-center gap-xs bg-primary text-on-primary px-md py-base rounded-lg font-button hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined">download</span>
              Export CSV
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-base border-b border-outline-variant">
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-md py-base font-button transition-colors ${
                activeTab === 'analytics'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Analytics
            </button>
            <button
              onClick={() => setActiveTab('enrollments')}
              className={`px-md py-base font-button transition-colors ${
                activeTab === 'enrollments'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Enrollment Reports
            </button>
          </div>

          {loading ? (
            <div className="p-lg text-center">
              <span className="material-symbols-outlined animate-spin text-[32px] text-primary">refresh</span>
              <p className="mt-sm text-on-surface-variant">Loading reports...</p>
            </div>
          ) : (
            <>
              {/* Analytics Tab */}
              {activeTab === 'analytics' && analytics && (
                <div className="space-y-lg">
                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
                    <div className="bg-surface-container-low rounded-lg p-lg border border-outline-variant">
                      <p className="text-on-surface-variant font-body-sm mb-sm">Total Students</p>
                      <p className="text-headline-lg font-bold text-primary">{analytics.totalStudents}</p>
                    </div>
                    <div className="bg-surface-container-low rounded-lg p-lg border border-outline-variant">
                      <p className="text-on-surface-variant font-body-sm mb-sm">Average GPA</p>
                      <p className="text-headline-lg font-bold text-primary">{analytics.averageGPA?.toFixed(2) || 'N/A'}</p>
                    </div>
                    <div className="bg-surface-container-low rounded-lg p-lg border border-outline-variant">
                      <p className="text-on-surface-variant font-body-sm mb-sm">Total Enrollments</p>
                      <p className="text-headline-lg font-bold text-primary">{analytics.totalEnrollments}</p>
                    </div>
                  </div>

                  {/* GPA Distribution */}
                  {analytics.gpaDistribution && (
                    <div className="bg-surface-container-low rounded-lg p-lg border border-outline-variant">
                      <h3 className="font-headline-sm text-headline-sm text-primary mb-md">GPA Distribution</h3>
                      <div className="space-y-md">
                        {Object.entries(analytics.gpaDistribution).map(([range, count]) => (
                          <div key={range}>
                            <div className="flex justify-between mb-xs">
                              <span className="font-body-sm text-on-surface-variant">{range}</span>
                              <span className="font-body-sm font-bold text-primary">{count}</span>
                            </div>
                            <div className="w-full bg-surface-container-high rounded-full h-2">
                              <div
                                className="bg-primary h-2 rounded-full"
                                style={{ width: `${(count / analytics.totalStudents) * 100}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Field of Study Distribution */}
                  {analytics.fieldDistribution && (
                    <div className="bg-surface-container-low rounded-lg p-lg border border-outline-variant">
                      <h3 className="font-headline-sm text-headline-sm text-primary mb-md">Students by Field of Study</h3>
                      <div className="space-y-md">
                        {Object.entries(analytics.fieldDistribution).map(([field, count]) => (
                          <div key={field}>
                            <div className="flex justify-between mb-xs">
                              <span className="font-body-sm text-on-surface-variant">{field}</span>
                              <span className="font-body-sm font-bold text-primary">{count}</span>
                            </div>
                            <div className="w-full bg-surface-container-high rounded-full h-2">
                              <div
                                className="bg-secondary h-2 rounded-full"
                                style={{ width: `${(count / analytics.totalStudents) * 100}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Enrollment Reports Tab */}
              {activeTab === 'enrollments' && (
                <div className="bg-surface-container-low rounded-lg border border-outline-variant overflow-hidden">
                  <div className="overflow-x-auto">
                    {enrollmentReports.length === 0 ? (
                      <div className="p-lg text-center text-on-surface-variant">
                        <p>No enrollment data available</p>
                      </div>
                    ) : (
                      <table className="w-full text-left border-collapse">
                        <thead className="bg-surface-container-high">
                          <tr>
                            <th className="px-md py-base font-label-caps text-label-caps text-on-surface-variant">Student Name</th>
                            <th className="px-md py-base font-label-caps text-label-caps text-on-surface-variant">Total Enrollments</th>
                            <th className="px-md py-base font-label-caps text-label-caps text-on-surface-variant">Completed</th>
                            <th className="px-md py-base font-label-caps text-label-caps text-on-surface-variant">In Progress</th>
                            <th className="px-md py-base font-label-caps text-label-caps text-on-surface-variant">Average Grade</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant">
                          {enrollmentReports.map((report, index) => (
                            <tr key={index} className={index % 2 === 1 ? 'bg-surface-container-low/50' : ''}>
                              <td className="px-md py-md font-body-sm text-on-surface">{report.studentName}</td>
                              <td className="px-md py-md font-body-sm text-on-surface">{report.totalEnrollments}</td>
                              <td className="px-md py-md font-body-sm text-on-surface">{report.completed}</td>
                              <td className="px-md py-md font-body-sm text-on-surface">{report.inProgress}</td>
                              <td className="px-md py-md font-body-sm text-on-surface">{report.averageGrade?.toFixed(2) || 'N/A'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  )
}
