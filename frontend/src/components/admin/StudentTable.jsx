import { useState } from 'react'

export default function StudentTable({
  students,
  loading,
  searchTerm,
  setSearchTerm,
  filterStatus,
  setFilterStatus,
  onAddStudent,
  onEditStudent,
  onDeleteStudent,
  onViewProfile,
  currentPage,
  setCurrentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onBulkDelete
}) {
  const [selectedIds, setSelectedIds] = useState(new Set())
  const startIndex = (currentPage - 1) * itemsPerPage + 1
  const endIndex = Math.min(currentPage * itemsPerPage, totalItems)

  const toggleSelectAll = () => {
    if (selectedIds.size === students.length) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(students.map(s => s.id)))
    }
  }

  const toggleSelect = (id) => {
    const newSelected = new Set(selectedIds)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedIds(newSelected)
  }

  const handleBulkDelete = () => {
    if (selectedIds.size === 0) return
    if (window.confirm(`Delete ${selectedIds.size} student(s)?`)) {
      onBulkDelete(Array.from(selectedIds))
      setSelectedIds(new Set())
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'enrolled':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'graduated':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusLabel = (status) => {
    return status.charAt(0).toUpperCase() + status.slice(1)
  }

  return (
    <section className="bg-surface-container-lowest rounded-lg shadow-[0_2px_4px_rgba(26,54,93,0.05)] overflow-hidden border border-outline-variant">
      {/* Header */}
      <div className="p-md flex flex-col md:flex-row md:items-center justify-between gap-md border-b border-outline-variant">
        <h3 className="font-headline-sm text-headline-sm text-primary">Student Management</h3>
        <div className="flex items-center gap-sm flex-wrap">
          <div className="relative w-full md:w-64">
            <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-outline">search</span>
            <input
              className="w-full pl-xl pr-md py-base border border-outline-variant rounded-lg text-body-sm focus:ring-2 focus:ring-primary focus:border-primary"
              placeholder="Search students..."
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-base">
            <select
              className="bg-surface-container-low border border-outline-variant px-md py-base rounded-lg font-button text-on-surface hover:bg-surface-container-high transition-colors"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="enrolled">Enrolled</option>
              <option value="pending">Pending</option>
              <option value="graduated">Graduated</option>
            </select>
            {selectedIds.size > 0 && (
              <button
                onClick={handleBulkDelete}
                className="flex items-center gap-xs bg-error text-on-error px-md py-base rounded-lg font-button hover:opacity-90 transition-opacity"
              >
                <span className="material-symbols-outlined text-[18px]">delete</span>
                Delete ({selectedIds.size})
              </button>
            )}
            <button
              onClick={onAddStudent}
              className="flex items-center gap-xs bg-primary text-on-primary px-md py-base rounded-lg font-button hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
              Add Student
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        {loading ? (
          <div className="p-lg text-center text-on-surface-variant">
            <span className="material-symbols-outlined animate-spin text-[32px] text-primary">refresh</span>
            <p className="mt-sm">Loading students...</p>
          </div>
        ) : students.length === 0 ? (
          <div className="p-lg text-center text-on-surface-variant">
            <span className="material-symbols-outlined text-[48px] text-outline opacity-50">person_off</span>
            <p className="mt-sm">No students found</p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-low">
              <tr>
                <th className="px-md py-base font-label-caps text-label-caps text-on-surface-variant w-12">
                  <input
                    type="checkbox"
                    checked={selectedIds.size === students.length && students.length > 0}
                    onChange={toggleSelectAll}
                    className="w-5 h-5 cursor-pointer"
                  />
                </th>
                <th className="px-md py-base font-label-caps text-label-caps text-on-surface-variant">Name</th>
                <th className="px-md py-base font-label-caps text-label-caps text-on-surface-variant">ID</th>
                <th className="px-md py-base font-label-caps text-label-caps text-on-surface-variant">Course</th>
                <th className="px-md py-base font-label-caps text-label-caps text-on-surface-variant">Status</th>
                <th className="px-md py-base font-label-caps text-label-caps text-on-surface-variant text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {students.map((student, index) => (
                <tr key={student.id} className={`hover:bg-surface-container-low transition-colors ${index % 2 === 1 ? 'bg-surface-container-low/50' : ''}`}>
                  <td className="px-md py-md">
                    <input
                      type="checkbox"
                      checked={selectedIds.has(student.id)}
                      onChange={() => toggleSelect(student.id)}
                      className="w-5 h-5 cursor-pointer"
                    />
                  </td>
                  <td className="px-md py-md">
                    <div className="flex items-center gap-sm">
                      {student.avatar ? (
                        <img
                          className="w-10 h-10 rounded-full object-cover border-2 border-primary-fixed"
                          src={student.avatar}
                          alt={student.name}
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-tertiary-fixed text-tertiary flex items-center justify-center font-bold text-sm">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </div>
                      )}
                      <div>
                        <p className="font-headline-sm text-body-md text-primary font-bold">{student.name}</p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">{student.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-md py-md font-body-sm text-on-surface-variant">{student.studentId}</td>
                  <td className="px-md py-md font-body-sm text-on-surface-variant">{student.course}</td>
                  <td className="px-md py-md">
                    <span className={`inline-flex items-center px-sm py-xs rounded-full text-[12px] font-bold ${getStatusColor(student.status)}`}>
                      {getStatusLabel(student.status)}
                    </span>
                  </td>
                  <td className="px-md py-md text-right">
                    <div className="flex items-center justify-end gap-xs">
                      <button
                        onClick={() => onViewProfile(student)}
                        className="p-xs text-primary hover:bg-primary-fixed rounded-lg transition-colors"
                        title="View Profile"
                      >
                        <span className="material-symbols-outlined">visibility</span>
                      </button>
                      <button
                        onClick={() => onEditStudent(student)}
                        className="p-xs text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-colors"
                        title="Edit"
                      >
                        <span className="material-symbols-outlined">edit</span>
                      </button>
                      <button
                        onClick={() => onDeleteStudent(student.id)}
                        className="p-xs text-error hover:bg-error-container rounded-lg transition-colors"
                        title="Delete"
                      >
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination Footer */}
      {students.length > 0 && (
        <div className="p-md bg-surface-container-low border-t border-outline-variant flex flex-col md:flex-row items-center justify-between gap-md">
          <p className="font-body-sm text-on-surface-variant">
            Showing {startIndex} to {endIndex} of {totalItems} students
          </p>
          <nav className="flex items-center gap-xs">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="flex items-center justify-center w-10 h-10 rounded-lg border border-outline-variant hover:bg-surface-container-high disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pageNum = i + 1
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-10 h-10 rounded-lg font-bold transition-colors ${
                    currentPage === pageNum
                      ? 'bg-primary text-on-primary'
                      : 'hover:bg-surface-container-high text-on-surface'
                  }`}
                >
                  {pageNum}
                </button>
              )
            })}
            {totalPages > 5 && <span className="px-xs text-on-surface-variant">...</span>}
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="flex items-center justify-center w-10 h-10 rounded-lg border border-outline-variant hover:bg-surface-container-high disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </nav>
        </div>
      )}
    </section>
  )
}
