import { Link, useLocation } from 'react-router-dom'

export default function AdminSidebar() {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <aside className="hidden lg:flex flex-col h-full p-sm space-y-base fixed left-0 top-0 h-full w-[280px] bg-primary dark:bg-on-surface text-on-primary dark:text-inverse-on-surface shadow-xl z-50">
      <div className="px-md py-lg flex flex-col">
        <h1 className="font-headline-sm text-headline-sm font-black text-on-primary">Admin Panel</h1>
        <p className="font-body-sm text-body-sm opacity-70">Management Suite</p>
      </div>
      <nav className="flex-1 space-y-1 px-sm">
        <Link
          to="/admin/dashboard"
          className={`flex items-center gap-base px-md py-base rounded-lg transition-all duration-200 ${
            isActive('/admin/dashboard')
              ? 'bg-secondary-container text-on-secondary-container font-bold border-l-4 border-on-secondary-container'
              : 'text-on-primary/70 hover:bg-on-primary/10 hover:text-on-primary'
          }`}
        >
          <span className="material-symbols-outlined">dashboard</span>
          <span className="font-label-caps text-label-caps">Dashboard</span>
        </Link>
        <Link
          to="/admin/students"
          className={`flex items-center gap-base px-md py-base rounded-lg transition-all duration-200 ${
            isActive('/admin/students')
              ? 'bg-secondary-container text-on-secondary-container font-bold border-l-4 border-on-secondary-container'
              : 'text-on-primary/70 hover:bg-on-primary/10 hover:text-on-primary'
          }`}
        >
          <span className="material-symbols-outlined">groups</span>
          <span className="font-label-caps text-label-caps">Students</span>
        </Link>
        <Link
          to="/admin/courses"
          className={`flex items-center gap-base px-md py-base rounded-lg transition-all duration-200 ${
            isActive('/admin/courses')
              ? 'bg-secondary-container text-on-secondary-container font-bold border-l-4 border-on-secondary-container'
              : 'text-on-primary/70 hover:bg-on-primary/10 hover:text-on-primary'
          }`}
        >
          <span className="material-symbols-outlined">menu_book</span>
          <span className="font-label-caps text-label-caps">Courses</span>
        </Link>
        <Link
          to="/admin/enrollments"
          className={`flex items-center gap-base px-md py-base rounded-lg transition-all duration-200 ${
            isActive('/admin/enrollments')
              ? 'bg-secondary-container text-on-secondary-container font-bold border-l-4 border-on-secondary-container'
              : 'text-on-primary/70 hover:bg-on-primary/10 hover:text-on-primary'
          }`}
        >
          <span className="material-symbols-outlined">assignment_ind</span>
          <span className="font-label-caps text-label-caps">Enrollments</span>
        </Link>
        <Link
          to="/admin/reports"
          className={`flex items-center gap-base px-md py-base rounded-lg transition-all duration-200 ${
            isActive('/admin/reports')
              ? 'bg-secondary-container text-on-secondary-container font-bold border-l-4 border-on-secondary-container'
              : 'text-on-primary/70 hover:bg-on-primary/10 hover:text-on-primary'
          }`}
        >
          <span className="material-symbols-outlined">assessment</span>
          <span className="font-label-caps text-label-caps">Reports</span>
        </Link>
      </nav>
      <div className="mt-auto px-md py-lg border-t border-on-primary/10 space-y-md">
        <Link
          to="/admin/settings"
          className="flex items-center gap-base text-on-primary/70 hover:text-on-primary transition-colors"
        >
          <span className="material-symbols-outlined">settings</span>
          <span className="font-label-caps text-label-caps">Settings</span>
        </Link>
      </div>
    </aside>
  )
}
