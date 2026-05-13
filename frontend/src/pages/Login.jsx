import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useAuth } from '../hooks/useAuth'
import { showError, showSuccess } from '../utils/toast'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const validationErrors = {}
    if (!formData.email) {
      validationErrors.email = 'Email is required'
    }
    if (!formData.password) {
      validationErrors.password = 'Password is required'
    }
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      showError('Please fix the errors in the form')
      return
    }

    setLoading(true)
    try {
      const result = await login(formData.email, formData.password)
      if (result.success) {
        showSuccess('Login successful! Redirecting...')
        setTimeout(() => {
          navigate('/')
        }, 1500)
      } else {
        showError(result.message)
      }
    } catch (error) {
      showError('Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col">
      <ToastContainer />
      <Header />
      <main className="flex-grow flex items-center justify-center pt-[80px] pb-xl px-gutter relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
          <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-primary-container/5 blur-3xl"></div>
          <div className="absolute bottom-[-10%] left-[-5%] w-[300px] h-[300px] rounded-full bg-secondary-container/10 blur-3xl"></div>
        </div>
        <div className="w-full max-w-[480px] z-10">
          <nav className="flex items-center gap-xs mb-lg text-on-surface-variant">
            <span className="font-label-caps text-label-caps opacity-60">HOME</span>
            <span className="material-symbols-outlined text-[12px]">chevron_right</span>
            <span className="font-label-caps text-label-caps">AUTHENTICATION</span>
          </nav>

          <div className="bg-surface-container-lowest border border-outline-variant shadow-[0_2px_4px_rgba(26,54,93,0.05)] rounded-xl overflow-hidden">
            <div className="h-2 bg-primary w-full"></div>
            <div className="p-lg md:p-xl">
              <header className="mb-lg">
                <h2 className="font-headline-lg text-headline-lg text-primary mb-xs">Welcome Back</h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Access your academic records and course materials.
                </p>
              </header>
              <form className="space-y-sm" onSubmit={handleSubmit}>
                {/* ID/Email Input */}
                <div className="space-y-xs">
                  <label className="font-label-caps text-label-caps text-on-surface-variant block" htmlFor="email">
                    EMAIL ADDRESS
                  </label>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-outline group-focus-within:text-secondary transition-colors">
                      person
                    </span>
                    <input
                      className={`w-full pl-lg pr-sm py-sm bg-surface-container-lowest border rounded-lg font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all ${
                        errors.email ? 'border-error' : 'border-outline-variant focus:border-secondary'
                      }`}
                      id="email"
                      name="email"
                      placeholder="your.email@example.com"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                  {errors.email && <p className="text-error font-body-sm">{errors.email}</p>}
                </div>

                {/* Password Input */}
                <div className="space-y-xs">
                  <label className="font-label-caps text-label-caps text-on-surface-variant block" htmlFor="password">
                    PASSWORD
                  </label>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-outline group-focus-within:text-secondary transition-colors">
                      lock
                    </span>
                    <input
                      className={`w-full pl-lg pr-sm py-sm bg-surface-container-lowest border rounded-lg font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/20 transition-all ${
                        errors.password ? 'border-error' : 'border-outline-variant focus:border-secondary'
                      }`}
                      id="password"
                      name="password"
                      placeholder="••••••••"
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={handleChange}
                    />
                    <button
                      className="absolute right-sm top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors"
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {showPassword ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                  {errors.password && <p className="text-error font-body-sm">{errors.password}</p>}
                </div>

                {/* Utilities */}
                <div className="flex items-center justify-between pt-xs pb-sm">
                  <label className="flex items-center gap-xs cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                      <input className="peer h-5 w-5 appearance-none border border-outline rounded bg-surface transition-all checked:bg-secondary checked:border-secondary focus:ring-2 focus:ring-secondary/20" type="checkbox" />
                      <span className="material-symbols-outlined absolute text-[16px] text-white opacity-0 peer-checked:opacity-100 pointer-events-none">
                        check
                      </span>
                    </div>
                    <span className="font-body-sm text-body-sm text-on-surface-variant group-hover:text-on-surface transition-colors">
                      Remember Me
                    </span>
                  </label>
                  <Link to="/forgot-password" className="font-body-sm text-body-sm text-secondary font-semibold hover:underline">
                    Forgot Password?
                  </Link>
                </div>

                {/* Submit */}
                <button
                  className="w-full py-sm bg-primary text-on-primary font-button rounded-xl shadow-md hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-xs disabled:opacity-50 disabled:cursor-not-allowed"
                  type="submit"
                  disabled={loading}
                >
                  <span className="material-symbols-outlined text-[20px]">login</span>
                  {loading ? 'Logging in...' : 'Login to Portal'}
                </button>
              </form>

              {/* Verification Notice */}
              <div className="mt-lg pt-lg border-t border-outline-variant flex items-start gap-sm">
                <span className="material-symbols-outlined text-secondary text-[20px]">verified_user</span>
                <div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-tight">
                    Secured by EduShield Protection. All login attempts are monitored and recorded for security compliance.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Supporting Action */}
          <div className="mt-md text-center">
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Need help with your credentials?{' '}
              <Link to="/contact" className="text-secondary font-semibold hover:underline">
                Contact Student Support
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
