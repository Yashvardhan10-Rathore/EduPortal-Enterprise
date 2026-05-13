import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Header() {
  const navigate = useNavigate()
  const { user, isAuthenticated, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="bg-primary-container dark:bg-primary docked full-width top-0 border-b border-outline-variant dark:border-outline shadow-sm z-50">
      <div className="flex justify-between items-center w-full px-gutter py-4 max-w-container-max mx-auto">
        <Link to="/" className="flex items-center gap-base hover:opacity-80 transition-opacity">
          <span className="font-headline-md text-headline-md font-bold text-on-primary-container dark:text-on-primary">
            EduPortal Enterprise
          </span>
        </Link>
        <nav className="hidden md:flex items-center space-x-lg">
          <Link to="/courses" className="text-on-primary-container/80 font-medium hover:text-on-primary-container font-body-md text-body-md transition-colors duration-200">
            Courses
          </Link>
          <Link to="/about" className="text-on-primary-container/80 font-medium hover:text-on-primary-container font-body-md text-body-md transition-colors duration-200">
            About
          </Link>
          <Link to="/contact" className="text-on-primary-container/80 font-medium hover:text-on-primary-container font-body-md text-body-md transition-colors duration-200">
            Contact
          </Link>
        </nav>
        <div className="flex items-center gap-sm">
          {isAuthenticated && user ? (
            <>
              <div className="hidden sm:flex items-center gap-sm px-md py-sm bg-secondary-container/20 rounded-lg">
                <span className="material-symbols-outlined text-secondary">account_circle</span>
                <div className="flex flex-col">
                  <span className="font-label-caps text-[10px] text-on-primary-container/70">Logged in as</span>
                  <span className="font-body-sm text-body-sm text-on-primary-container font-bold">
                    {user.first_name} {user.last_name}
                  </span>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="px-md py-sm font-button text-button text-on-primary-container hover:text-on-primary-container transition-colors flex items-center gap-xs"
              >
                <span className="material-symbols-outlined text-[18px]">logout</span>
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-md py-sm font-button text-button text-on-primary-container/80 hover:text-on-primary-container transition-colors">
                Login
              </Link>
              <Link to="/register-step-1" className="bg-secondary-container text-on-secondary-container px-md py-sm rounded-lg font-button text-button hover:bg-secondary/20 transition-all active:scale-95">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
