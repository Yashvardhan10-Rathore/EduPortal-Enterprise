import { useState } from 'react'
import { showError, showSuccess } from '../../utils/toast'
import api from '../../services/api'

export default function AddStudentModal({ onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    dob: '',
    gender: 'male',
    address: '',
    school_name: '',
    graduation_year: new Date().getFullYear(),
    gpa: '',
    field_of_study: '',
    username: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await api.post('/admin/students', formData)
      if (response.data.success) {
        showSuccess('Student created successfully')
        setFormData({
          first_name: '',
          last_name: '',
          email: '',
          dob: '',
          gender: 'male',
          address: '',
          school_name: '',
          graduation_year: new Date().getFullYear(),
          gpa: '',
          field_of_study: '',
          username: '',
          password: ''
        })
        onSuccess()
        onClose()
      }
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to create student')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-gutter overflow-y-auto">
      <div className="bg-surface-container-lowest rounded-xl shadow-xl max-w-2xl w-full p-lg border border-outline-variant my-lg">
        <div className="flex items-center justify-between mb-lg">
          <h2 className="font-headline-md text-headline-md text-primary">Add New Student</h2>
          <button onClick={onClose} className="text-on-surface-variant hover:text-on-surface">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-md">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            <div>
              <label className="font-label-caps text-label-caps text-on-surface-variant mb-xs block">First Name</label>
              <input
                type="text"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                required
                className="w-full px-md py-sm border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/20"
              />
            </div>
            <div>
              <label className="font-label-caps text-label-caps text-on-surface-variant mb-xs block">Last Name</label>
              <input
                type="text"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                required
                className="w-full px-md py-sm border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/20"
              />
            </div>
            <div>
              <label className="font-label-caps text-label-caps text-on-surface-variant mb-xs block">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-md py-sm border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/20"
              />
            </div>
            <div>
              <label className="font-label-caps text-label-caps text-on-surface-variant mb-xs block">Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                className="w-full px-md py-sm border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/20"
              />
            </div>
            <div>
              <label className="font-label-caps text-label-caps text-on-surface-variant mb-xs block">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full px-md py-sm border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/20"
              />
            </div>
            <div>
              <label className="font-label-caps text-label-caps text-on-surface-variant mb-xs block">DOB</label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                required
                className="w-full px-md py-sm border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/20"
              />
            </div>
            <div>
              <label className="font-label-caps text-label-caps text-on-surface-variant mb-xs block">Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full px-md py-sm border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/20"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="font-label-caps text-label-caps text-on-surface-variant mb-xs block">GPA</label>
              <input
                type="number"
                step="0.01"
                name="gpa"
                value={formData.gpa}
                onChange={handleChange}
                required
                className="w-full px-md py-sm border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/20"
              />
            </div>
            <div>
              <label className="font-label-caps text-label-caps text-on-surface-variant mb-xs block">School Name</label>
              <input
                type="text"
                name="school_name"
                value={formData.school_name}
                onChange={handleChange}
                required
                className="w-full px-md py-sm border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/20"
              />
            </div>
            <div>
              <label className="font-label-caps text-label-caps text-on-surface-variant mb-xs block">Graduation Year</label>
              <input
                type="number"
                name="graduation_year"
                value={formData.graduation_year}
                onChange={handleChange}
                required
                className="w-full px-md py-sm border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/20"
              />
            </div>
            <div>
              <label className="font-label-caps text-label-caps text-on-surface-variant mb-xs block">Field of Study</label>
              <input
                type="text"
                name="field_of_study"
                value={formData.field_of_study}
                onChange={handleChange}
                required
                className="w-full px-md py-sm border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/20"
              />
            </div>
          </div>

          <div>
            <label className="font-label-caps text-label-caps text-on-surface-variant mb-xs block">Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              rows="2"
              className="w-full px-md py-sm border border-outline-variant rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/20"
            />
          </div>

          <div className="flex gap-md justify-end pt-md border-t border-outline-variant">
            <button
              type="button"
              onClick={onClose}
              className="px-lg py-sm rounded-lg border border-outline-variant text-on-surface font-button hover:bg-surface-container transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-lg py-sm rounded-lg bg-primary text-on-primary font-button hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-xs"
            >
              {loading ? (
                <>
                  <span className="animate-spin">⏳</span>
                  Creating...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[18px]">add</span>
                  Add Student
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
