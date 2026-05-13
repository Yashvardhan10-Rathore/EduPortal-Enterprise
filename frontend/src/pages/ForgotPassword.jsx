import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function ForgotPassword() {
  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow flex items-center justify-center p-gutter relative overflow-hidden">
        <div className="absolute -top-[10%] -right-[5%] w-[400px] h-[400px] bg-primary-fixed-dim/20 rounded-full blur-3xl -z-10"></div>
        <div className="absolute -bottom-[10%] -left-[5%] w-[300px] h-[300px] bg-secondary-container/20 rounded-full blur-3xl -z-10"></div>
        <div className="w-full max-w-[480px] bg-surface-container-lowest rounded-xl shadow-[0px_2px_4px_rgba(26,54,93,0.05)] border border-outline-variant overflow-hidden">
          <div className="h-2 bg-primary"></div>
          <div className="p-lg">
            <div className="flex flex-col items-center text-center mb-lg">
              <div className="w-16 h-16 bg-primary-fixed rounded-full flex items-center justify-center mb-sm text-primary">
                <span className="material-symbols-outlined !text-[32px]">lock_reset</span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-primary mb-xs">Forgot Password</h1>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-[320px]">
                Enter your registered email address and we'll send you a link to reset your password.
              </p>
            </div>

            <form className="space-y-md">
              <div className="space-y-xs">
                <label className="font-label-caps text-label-caps text-on-surface-variant" htmlFor="email">
                  Registered Email Address
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-sm top-1/2 -translate-y-1/2 text-outline">
                    mail
                  </span>
                  <input
                    className="w-full pl-xl pr-md py-sm border border-outline-variant rounded-lg bg-surface-container-lowest focus:ring-2 focus:ring-primary-fixed-dim focus:border-primary outline-none transition-all font-body-md text-body-md placeholder:text-outline/60"
                    id="email"
                    name="email"
                    placeholder="e.g. student@institution.edu"
                    required
                    type="email"
                  />
                </div>
              </div>
              <button
                className="w-full py-sm px-md bg-primary text-on-primary font-button text-button rounded-lg shadow-sm hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-base"
                type="submit"
              >
                Send Recovery Link
                <span className="material-symbols-outlined !text-body-md">arrow_forward</span>
              </button>
            </form>

            <div className="mt-lg pt-md border-t border-outline-variant flex justify-center">
              <Link to="/login" className="flex items-center gap-xs font-button text-button text-secondary hover:text-primary transition-colors">
                <span className="material-symbols-outlined !text-body-md">arrow_back</span>
                Back to Login
              </Link>
            </div>
          </div>

          <div className="bg-surface-container-low p-md border-t border-outline-variant">
            <div className="flex gap-sm">
              <span className="material-symbols-outlined text-primary">info</span>
              <div>
                <p className="font-label-caps text-label-caps text-primary mb-1">HAVING TROUBLE?</p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  If you no longer have access to your email, please contact the{' '}
                  <Link to="/contact" className="text-secondary font-bold underline">
                    IT Help Desk
                  </Link>{' '}
                  for manual identity verification.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
