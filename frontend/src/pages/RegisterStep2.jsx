import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { validateForm } from '../utils/validation'
import { showError, showSuccess } from '../utils/toast'

export default function RegisterStep2() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    school_name: '',
    graduation_year: '',
    gpa: '',
    field_of_study: '',
    achievements: ''
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Check if Step 1 is completed
    const step1Data = localStorage.getItem('registrationStep1')
    if (!step1Data) {
      showError('Please complete Step 1 first')
      navigate('/register-step-1')
    }
  }, [navigate])

  const validationRules = {
    school_name: { required: true, label: 'School Name', minLength: 3 },
    graduation_year: { required: true, label: 'Graduation Year' },
    gpa: { required: true, label: 'GPA' },
    field_of_study: { required: true, label: 'Field of Study' },
    achievements: { required: false, label: 'Achievements' }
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
      localStorage.setItem('registrationStep2', JSON.stringify(formData))
      showSuccess('Step 2 completed! Moving to Step 3...')
      setTimeout(() => {
        navigate('/register-step-3')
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

                {/* Step 2 - Active */}
                <div className="flex items-center gap-sm group">
                  <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container font-bold border-l-4 border-on-secondary-container">
                    <span className="material-symbols-outlined text-[18px]">school</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-caps text-label-caps text-on-primary">STEP 2</span>
                    <span className="font-body-md text-body-md font-bold text-on-primary">Academic History</span>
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
                <h1 className="font-headline-lg text-headline-lg text-primary">Step 2: Academic History</h1>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Tell us about your academic background and achievements.
                </p>
              </div>

              <form className="space-y-lg" onSubmit={handleSubmit}>
                <div className="space-y-xs">
                  <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="school_name">
                    PREVIOUS SCHOOL/COLLEGE NAME
                  </label>
                  <input
                    className={`w-full bg-white border rounded-lg p-sm focus:outline-none focus:ring-2 focus:ring-secondary/20 font-body-md transition-all ${
                      errors.school_name ? 'border-error' : 'border-outline-variant focus:border-secondary'
                    }`}
                    id="school_name"
                    name="school_name"
                    placeholder="Enter your school/college name"
                    type="text"
                    value={formData.school_name}
                    onChange={handleChange}
                  />
                  {errors.school_name && <p className="text-error font-body-sm">{errors.school_name}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                  <div className="space-y-xs">
                    <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="graduation_year">
                      GRADUATION YEAR
                    </label>
                    <input
                      className={`w-full bg-white border rounded-lg p-sm focus:outline-none focus:ring-2 focus:ring-secondary/20 font-body-md transition-all ${
                        errors.graduation_year ? 'border-error' : 'border-outline-variant focus:border-secondary'
                      }`}
                      id="graduation_year"
                      name="graduation_year"
                      type="number"
                      placeholder="e.g., 2023"
                      value={formData.graduation_year}
                      onChange={handleChange}
                    />
                    {errors.graduation_year && <p className="text-error font-body-sm">{errors.graduation_year}</p>}
                  </div>
                  <div className="space-y-xs">
                    <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="gpa">
                      GPA / PERCENTAGE
                    </label>
                    <input
                      className={`w-full bg-white border rounded-lg p-sm focus:outline-none focus:ring-2 focus:ring-secondary/20 font-body-md transition-all ${
                        errors.gpa ? 'border-error' : 'border-outline-variant focus:border-secondary'
                      }`}
                      id="gpa"
                      name="gpa"
                      type="number"
                      placeholder="e.g., 3.8"
                      step="0.01"
                      value={formData.gpa}
                      onChange={handleChange}
                    />
                    {errors.gpa && <p className="text-error font-body-sm">{errors.gpa}</p>}
                  </div>
                </div>

                <div className="space-y-xs">
                  <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="field_of_study">
                    FIELD OF STUDY
                  </label>
                  <select
                    className={`w-full bg-white border rounded-lg p-sm focus:outline-none focus:ring-2 focus:ring-secondary/20 font-body-md transition-all ${
                      errors.field_of_study ? 'border-error' : 'border-outline-variant focus:border-secondary'
                    }`}
                    id="field_of_study"
                    name="field_of_study"
                    value={formData.field_of_study}
                    onChange={handleChange}
                  >
                    <option value="">Select your field of study</option>
                    <option value="engineering">Engineering</option>
                    <option value="business">Business Administration</option>
                    <option value="computer_science">Computer Science</option>
                    <option value="medicine">Medicine</option>
                    <option value="law">Law</option>
                    <option value="arts">Arts & Humanities</option>
                    <option value="science">Science</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.field_of_study && <p className="text-error font-body-sm">{errors.field_of_study}</p>}
                </div>

                <div className="space-y-xs">
                  <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="achievements">
                    ACHIEVEMENTS & AWARDS (OPTIONAL)
                  </label>
                  <textarea
                    className="w-full bg-white border border-outline-variant rounded-lg p-sm focus:outline-none focus:ring-2 focus:ring-secondary/20 font-body-md transition-all"
                    id="achievements"
                    name="achievements"
                    placeholder="List any scholarships, awards, or achievements..."
                    rows="4"
                    value={formData.achievements}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <div className="bg-surface-container p-sm rounded-lg flex items-start gap-sm border-l-4 border-secondary">
                  <span className="material-symbols-outlined text-secondary">info</span>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    This information helps us understand your academic background and may be used for scholarship eligibility.
                  </p>
                </div>

                <div className="flex justify-between items-center pt-md border-t border-outline-variant">
                  <button 
                    className="font-button text-button text-on-surface-variant hover:text-primary transition-colors flex items-center gap-xs" 
                    type="button"
                    onClick={() => navigate('/register-step-1')}
                  >
                    <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                    Back to Step 1
                  </button>
                  <button
                    className="bg-primary text-on-primary px-lg py-sm rounded-full font-button text-button hover:bg-primary/90 shadow-md flex items-center gap-sm transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? 'Processing...' : 'Continue to Step 3'}
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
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
