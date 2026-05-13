import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { validateForm } from '../utils/validation'
import { showError, showSuccess } from '../utils/toast'

export default function RegisterStep1() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    dob: '',
    gender: '',
    address: ''
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const validationRules = {
    first_name: { required: true, label: 'First Name', type: 'name' },
    last_name: { required: true, label: 'Last Name', type: 'name' },
    email: { required: true, label: 'Email', type: 'email' },
    dob: { required: true, label: 'Date of Birth' },
    gender: { required: true, label: 'Gender' },
    address: { required: true, label: 'Address', minLength: 5 }
  }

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
    
    const validationErrors = validateForm(formData, validationRules)
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      showError('Please fix the errors in the form')
      return
    }

    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      // Save to localStorage for next steps
      localStorage.setItem('registrationStep1', JSON.stringify(formData))
      showSuccess('Step 1 completed! Moving to Step 2...')
      setTimeout(() => {
        navigate('/register-step-2')
      }, 1500)
    } catch (error) {
      showError('Error saving data. Please try again.')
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
                {/* Step 1 - Active */}
                <div className="flex items-center gap-sm group">
                  <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container font-bold border-l-4 border-on-secondary-container">
                    <span className="material-symbols-outlined text-[18px]">person</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-caps text-label-caps text-on-primary">STEP 1</span>
                    <span className="font-body-md text-body-md font-bold text-on-primary">Personal Information</span>
                  </div>
                </div>
                <div className="w-px h-6 bg-on-primary/20 ml-4"></div>

                {/* Step 2 - Disabled */}
                <div className="flex items-center gap-sm opacity-50">
                  <div className="w-8 h-8 rounded-full bg-on-primary/10 flex items-center justify-center text-on-primary font-bold">
                    <span className="material-symbols-outlined text-[18px]">school</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-caps text-label-caps">STEP 2</span>
                    <span className="font-body-md text-body-md">Academic History</span>
                  </div>
                </div>
                <div className="w-px h-6 bg-on-primary/20 ml-4"></div>

                {/* Step 3 - Disabled */}
                <div className="flex items-center gap-sm opacity-50">
                  <div className="w-8 h-8 rounded-full bg-on-primary/10 flex items-center justify-center text-on-primary font-bold">
                    <span className="material-symbols-outlined text-[18px]">manage_accounts</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-caps text-label-caps">STEP 3</span>
                    <span className="font-body-md text-body-md">Account Setup</span>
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
                <h1 className="font-headline-lg text-headline-lg text-primary">Step 1: Personal Information</h1>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Tell us about yourself. This information will be used for your official student record.
                </p>
              </div>

              <form className="space-y-lg" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                  <div className="space-y-xs">
                    <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="first_name">
                      FIRST NAME
                    </label>
                    <input
                      className={`w-full bg-white border rounded-lg p-sm focus:outline-none focus:ring-2 focus:ring-secondary/20 font-body-md transition-all ${
                        errors.first_name ? 'border-error' : 'border-outline-variant focus:border-secondary'
                      }`}
                      id="first_name"
                      name="first_name"
                      placeholder="Enter your first name"
                      type="text"
                      value={formData.first_name}
                      onChange={handleChange}
                    />
                    {errors.first_name && <p className="text-error font-body-sm">{errors.first_name}</p>}
                  </div>
                  <div className="space-y-xs">
                    <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="last_name">
                      LAST NAME
                    </label>
                    <input
                      className={`w-full bg-white border rounded-lg p-sm focus:outline-none focus:ring-2 focus:ring-secondary/20 font-body-md transition-all ${
                        errors.last_name ? 'border-error' : 'border-outline-variant focus:border-secondary'
                      }`}
                      id="last_name"
                      name="last_name"
                      placeholder="Enter your last name"
                      type="text"
                      value={formData.last_name}
                      onChange={handleChange}
                    />
                    {errors.last_name && <p className="text-error font-body-sm">{errors.last_name}</p>}
                  </div>
                </div>

                <div className="space-y-xs">
                  <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="email">
                    PRIMARY EMAIL ADDRESS
                  </label>
                  <input
                    className={`w-full bg-white border rounded-lg p-sm focus:outline-none focus:ring-2 focus:ring-secondary/20 font-body-md transition-all ${
                      errors.email ? 'border-error' : 'border-outline-variant focus:border-secondary'
                    }`}
                    id="email"
                    name="email"
                    placeholder="email@example.edu"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && <p className="text-error font-body-sm">{errors.email}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                  <div className="space-y-xs">
                    <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="dob">
                      DATE OF BIRTH
                    </label>
                    <input
                      className={`w-full bg-white border rounded-lg p-sm focus:outline-none focus:ring-2 focus:ring-secondary/20 font-body-md transition-all ${
                        errors.dob ? 'border-error' : 'border-outline-variant focus:border-secondary'
                      }`}
                      id="dob"
                      name="dob"
                      type="date"
                      value={formData.dob}
                      onChange={handleChange}
                    />
                    {errors.dob && <p className="text-error font-body-sm">{errors.dob}</p>}
                  </div>
                  <div className="space-y-xs">
                    <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="gender">
                      GENDER
                    </label>
                    <select
                      className={`w-full bg-white border rounded-lg p-sm focus:outline-none focus:ring-2 focus:ring-secondary/20 font-body-md transition-all ${
                        errors.gender ? 'border-error' : 'border-outline-variant focus:border-secondary'
                      }`}
                      id="gender"
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                    >
                      <option value="">Select an option</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other / Prefer not to say</option>
                    </select>
                    {errors.gender && <p className="text-error font-body-sm">{errors.gender}</p>}
                  </div>
                </div>

                <div className="space-y-xs">
                  <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="address">
                    RESIDENTIAL ADDRESS
                  </label>
                  <textarea
                    className={`w-full bg-white border rounded-lg p-sm focus:outline-none focus:ring-2 focus:ring-secondary/20 font-body-md transition-all ${
                      errors.address ? 'border-error' : 'border-outline-variant focus:border-secondary'
                    }`}
                    id="address"
                    name="address"
                    placeholder="Street, City, Zip Code"
                    rows="3"
                    value={formData.address}
                    onChange={handleChange}
                  ></textarea>
                  {errors.address && <p className="text-error font-body-sm">{errors.address}</p>}
                </div>

                <div className="bg-surface-container p-sm rounded-lg flex items-start gap-sm border-l-4 border-secondary">
                  <span className="material-symbols-outlined text-secondary">info</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Ensure your name matches your official government-issued ID for verification purposes.
                  </p>
                </div>

                <div className="flex justify-between items-center pt-md border-t border-outline-variant">
                  <button 
                    className="font-button text-button text-on-surface-variant hover:text-primary transition-colors flex items-center gap-xs" 
                    type="button"
                    onClick={() => window.history.back()}
                  >
                    <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                    Back
                  </button>
                  <button
                    className="bg-primary text-on-primary px-lg py-sm rounded-full font-button text-button hover:bg-primary/90 shadow-md flex items-center gap-sm transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? 'Processing...' : 'Continue to Step 2'}
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </button>
                </div>
              </form>
            </div>

            <div className="mt-md grid grid-cols-1 sm:grid-cols-2 gap-base">
              <div className="p-sm bg-surface-container-high rounded-xl border border-outline-variant flex items-center gap-sm">
                <div className="w-10 h-10 rounded-full bg-on-tertiary-container/10 flex items-center justify-center text-on-tertiary-container">
                  <span className="material-symbols-outlined">lock</span>
                </div>
                <div>
                  <p className="font-label-caps text-[10px] text-on-surface-variant">SECURE FORM</p>
                  <p className="font-body-sm text-body-sm font-bold text-primary">256-bit Encryption</p>
                </div>
              </div>
              <div className="p-sm bg-surface-container-high rounded-xl border border-outline-variant flex items-center gap-sm">
                <div className="w-10 h-10 rounded-full bg-on-tertiary-container/10 flex items-center justify-center text-on-tertiary-container">
                  <span className="material-symbols-outlined">support_agent</span>
                </div>
                <div>
                  <p className="font-label-caps text-[10px] text-on-surface-variant">NEED ASSISTANCE?</p>
                  <p className="font-body-sm text-body-sm font-bold text-primary">Live Admissions Chat</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
