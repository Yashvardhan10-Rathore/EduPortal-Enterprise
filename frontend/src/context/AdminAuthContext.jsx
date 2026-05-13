import { createContext, useState, useEffect } from 'react'
import api from '../services/api'

export const AdminAuthContext = createContext()

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false)

  // Check if admin is logged in on mount
  useEffect(() => {
    const adminToken = localStorage.getItem('adminToken')
    if (adminToken) {
      setIsAdminAuthenticated(true)
      const adminEmail = localStorage.getItem('adminEmail')
      setAdmin({ email: adminEmail })
    }
    setLoading(false)
  }, [])

  const adminLogin = async (email, password) => {
    try {
      const response = await api.post('/admin/login', { email, password })
      const { token, admin: adminData } = response.data
      localStorage.setItem('adminToken', token)
      localStorage.setItem('adminEmail', adminData.email)
      setAdmin(adminData)
      setIsAdminAuthenticated(true)
      return { success: true, data: response.data }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Admin login failed'
      }
    }
  }

  const adminLogout = () => {
    localStorage.removeItem('adminToken')
    localStorage.removeItem('adminEmail')
    setAdmin(null)
    setIsAdminAuthenticated(false)
  }

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        loading,
        isAdminAuthenticated,
        adminLogin,
        adminLogout
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  )
}
