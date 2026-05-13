import { useNavigate } from 'react-router-dom'
import { showSuccess } from '../../utils/toast'

export default function AdminHeader() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    localStorage.removeItem('adminEmail')
    showSuccess('Logged out successfully')
    navigate('/admin/login')
  }

  const adminEmail = localStorage.getItem('adminEmail') || 'Admin'

  return (
    <header className="sticky top-0 z-40 bg-primary-container dark:bg-primary text-on-primary-container dark:text-on-primary shadow-sm border-b border-outline-variant dark:border-outline">
      <div className="flex justify-between items-center w-full px-gutter py-4 max-w-container-max mx-auto">
        <div className="flex items-center gap-md">
          <span className="font-headline-md text-headline-md font-bold text-on-primary-container dark:text-on-primary">
            EduPortal Admin
          </span>
        </div>
        <div className="flex items-center gap-md">
          <div className="hidden sm:flex items-center gap-sm px-md py-sm bg-primary/10 rounded-lg">
            <span className="material-symbols-outlined text-on-primary-container">admin_panel_settings</span>
            <div className="flex flex-col">
              <span className="font-label-caps text-[10px] text-on-primary-container/70">Admin</span>
              <span className="font-body-sm text-body-sm text-on-primary-container font-bold">
                {adminEmail}
              </span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-xs px-md py-sm font-button text-on-primary-container hover:text-on-primary-container transition-colors hover:bg-on-primary-container/10 rounded-lg"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  )
}
