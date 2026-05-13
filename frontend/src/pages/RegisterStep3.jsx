import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useAuth } from '../hooks/useAuth'
import { validatePassword } from '../utils/validation'
import { showError, showSuccess } from '../utils/toast'

export default function RegisterStep3() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirm_password: '',
    terms: false,
    newsletter: false
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  useEffect(() => {
    // Check if Step 1 and 2 are completed
    const step1Data = localStorage.getItem('registrationStep1')
    const step2Data = localStorage.getItem('registrationStep2')
    if (!step1Data || !step2Data) {
      showError('Please complete all previous steps first')
      navigate('/register-step-1')
    }
  }, [navigate])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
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

    // Validate username
    if (!formData.username || formData.username.trim().length < 3) {
      validationErrors.username = 'Username must be at least 3 characters'
    }

    // Validate password
    if (!formData.password || !validatePassword(formData.password)) {
      validationErrors.password = 'Password must be at least 8 characters'
    }

    // Validate confirm password
    if (!formData.confirm_password) {
      validationErrors.confirm_password = 'Please confirm your password'
    } else if (formData.password !== formData.confirm_password) {
      validationErrors.confirm_password = 'Passwords do not match'
    }

    // Validate terms
    if (!formData.terms) {
      validationErrors.terms = 'You must accept the terms and conditions'
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      showError('Please fix the errors in the form')
      return
    }

    setLoading(true)
    try {
      // Get all data from localStorage
      const step1 = JSON.parse(localStorage.getItem('registrationStep1'))
      const step2 = JSON.parse(localStorage.getItem('registrationStep2'))
      
      // Combine all data for registration
      const completeData = {
        ...step1,
        ...step2,
        username: formData.username,
        password: formData.password,
        newsletter: formData.newsletter
      }

      // Call backend registration
      const result = await register(completeData)
      
      if (result.success) {
        // Clear step data
        localStorage.removeItem('registrationStep1')
        localStorage.removeItem('registrationStep2')

        showSuccess('Registration completed successfully!')
        setTimeout(() => {
          navigate('/')
        }, 2000)
      } else {
        showError(result.message)
      }
    } catch (error) {
      showError('Error completing registration. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col">
      <ToastContainer />
      <Header />
      <main className="flex-grow flex items-start justify-center pt-xl pb-xl px-gutter bg-surface">
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-lg">
          {/* Left Panel - Steps */}
          <div className="lg:col-span-4 space-y-lg">
            <div className="bg-primary p-md rounded-xl text-on-primary shadow-xl">
              <h2 className="font-headline-sm text-headline-sm mb-sm">Student Enrollment</h2>
              <p className="font-body-sm text-body-sm text-on-primary/80 mb-lg">
                Welcome to the EduPortal academic community. Please complete the following steps to secure your enrollment for the upcoming semester.
              </p>

              {/* Vertical Stepper */}
              <div className="space-y-base">
                {/* Step 1 - Completed */}
                <div className="flex items-center gap-sm group">
                  <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container font-bold">
                    <span className="material-symbols-outlined text-[18px]">check</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-caps text-label-caps text-on-primary/70">STEP 1</span>
                    <span className="font-body-md text-body-md text-on-primary/70">Personal Information</span>
                  </div>
                </div>
                <div className="w-px h-6 bg-on-primary/20 ml-4"></div>

                {/* Step 2 - Completed */}
                <div className="flex items-center gap-sm group">
                  <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container font-bold">
                    <span className="material-symbols-outlined text-[18px]">check</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-caps text-label-caps text-on-primary/70">STEP 2</span>
                    <span className="font-body-md text-body-md text-on-primary/70">Academic History</span>
                  </div>
                </div>
                <div className="w-px h-6 bg-on-primary/20 ml-4"></div>

                {/* Step 3 - Active */}
                <div className="flex items-center gap-sm group">
                  <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container font-bold border-l-4 border-on-secondary-container">
                    <span className="material-symbols-outlined text-[18px]">manage_accounts</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-caps text-label-caps text-on-primary">STEP 3</span>
                    <span className="font-body-md text-body-md font-bold text-on-primary">Account Setup</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl h-64 shadow-sm border border-outline-variant bg-white">
              <img
                alt="Academic Building"
                className="absolute inset-0 w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvGT64hDeRCGmi1x0w9Oz5yua09ByQRE271LZoQMVbAW2uaO2NsbF_lCAu6OrSQbP3i39KWX_UmQM6NDVctQ9OIRhYlR6COQxpSsClg_PTleHoqDaRyDe6t7-SXPbxT1nNfwpm1tADhCI9CZAofRSSjYd-c4B_FkdZ3w99xdZNBQ12ukOvgdngH-JfqNj5kIaCuU4hDNQa8N29_psNjbM4DM_U8sDhReaUHUi8BCiXHjbTcYuO6FXH96q2y4i8zsZ4n86oNH3bjGU"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex items-end p-md">
                <p className="font-body-sm text-body-sm text-white italic">
                  "Education is the most powerful weapon which you can use to change the world."
                </p>
              </div>
            </div>
          </div>

          {/* Right Panel - Form */}
          <div className="lg:col-span-8">
            <div className="bg-surface-container-lowest p-md rounded-xl shadow-sm border border-outline-variant">
              <div className="mb-lg">
                <h1 className="font-headline-lg text-headline-lg text-primary">Step 3: Account Setup</h1>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Create your account credentials to access the EduPortal.
                </p>
              </div>

              <form className="space-y-lg" onSubmit={handleSubmit}>
                <div className="space-y-xs">
                  <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="username">
                    USERNAME
                  </label>
                  <input
                    className={`w-full bg-white border rounded-lg p-sm focus:outline-none focus:ring-2 focus:ring-secondary/20 font-body-md transition-all ${
                      errors.username ? 'border-error' : 'border-outline-variant focus:border-secondary'
                    }`}
                    id="username"
                    name="username"
                    placeholder="Choose a unique username"
                    type="text"
                    value={formData.username}
                    onChange={handleChange}
                  />
                  {errors.username && <p className="text-error font-body-sm">{errors.username}</p>}
                </div>

                <div className="space-y-xs">
                  <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="password">
                    PASSWORD
                  </label>
                  <div className="relative group">
                    <input
                      className={`w-full bg-white border rounded-lg p-sm pr-lg focus:outline-none focus:ring-2 focus:ring-secondary/20 font-body-md transition-all ${
                        errors.password ? 'border-error' : 'border-outline-variant focus:border-secondary'
                      }`}
                      id="password"
                      name="password"
                      placeholder="Minimum 8 characters"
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

                <div className="space-y-xs">
                  <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="confirm_password">
                    CONFIRM PASSWORD
                  </label>
                  <div className="relative group">
                    <input
                      className={`w-full bg-white border rounded-lg p-sm pr-lg focus:outline-none focus:ring-2 focus:ring-secondary/20 font-body-md transition-all ${
                        errors.confirm_password ? 'border-error' : 'border-outline-variant focus:border-secondary'
                      }`}
                      id="confirm_password"
                      name="confirm_password"
                      placeholder="Re-enter your password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={formData.confirm_password}
                      onChange={handleChange}
                    />
                    <button
                      className="absolute right-sm top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors"
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {showConfirmPassword ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                  {errors.confirm_password && <p className="text-error font-body-sm">{errors.confirm_password}</p>}
                </div>

                <div className="space-y-sm">
                  <label className="flex items-center gap-sm cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                      <input 
                        className="peer h-5 w-5 appearance-none border border-outline rounded bg-surface transition-all checked:bg-secondary checked:border-secondary focus:ring-2 focus:ring-secondary/20" 
                        type="checkbox"
                        name="terms"
                        checked={formData.terms}
                        onChange={handleChange}
                      />
                      <span className="material-symbols-outlined absolute text-[16px] text-white opacity-0 peer-checked:opacity-100 pointer-events-none">
                        check
                      </span>
                    </div>
                    <span className="font-body-sm text-body-sm text-on-surface-variant group-hover:text-on-surface transition-colors">
                      I agree to the <a href="/terms-of-service" className="text-secondary font-bold hover:underline">Terms of Service</a> and <a href="/privacy-policy" className="text-secondary font-bold hover:underline">Privacy Policy</a>
                    </span>
                  </label>
                  {errors.terms && <p className="text-error font-body-sm">{errors.terms}</p>}
                </div>

                <label className="flex items-center gap-sm cursor-pointer group">
                  <div className="relative flex items-center justify-center">
                    <input 
                      className="peer h-5 w-5 appearance-none border border-outline rounded bg-surface transition-all checked:bg-secondary checked:border-secondary focus:ring-2 focus:ring-secondary/20" 
                      type="checkbox"
                      name="newsletter"
                      checked={formData.newsletter}
                      onChange={handleChange}
                    />
                    <span className="material-symbols-outlined absolute text-[16px] text-white opacity-0 peer-checked:opacity-100 pointer-events-none">
                      check
                    </span>
                  </div>
                  <span className="font-body-sm text-body-sm text-on-surface-variant group-hover:text-on-surface transition-colors">
                    Subscribe to our newsletter for updates and announcements
                  </span>
                </label>

                <div className="bg-surface-container p-sm rounded-lg flex items-start gap-sm border-l-4 border-secondary">
                  <span className="material-symbols-outlined text-secondary">info</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Your account will be created with the information provided in all three steps. You can log in immediately after registration.
                  </p>
                </div>

                <div className="flex justify-between items-center pt-md border-t border-outline-variant">
                  <button 
                    className="font-button text-button text-on-surface-variant hover:text-primary transition-colors flex items-center gap-xs" 
                    type="button"
                    onClick={() => navigate('/register-step-2')}
                  >
                    <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                    Back to Step 2
                  </button>
                  <button
                    className="bg-primary text-on-primary px-lg py-sm rounded-full font-button text-button hover:bg-primary/90 shadow-md flex items-center gap-sm transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? 'Creating Account...' : 'Complete Registration'}
                    <span className="material-symbols-outlined text-[18px]">check_circle</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
