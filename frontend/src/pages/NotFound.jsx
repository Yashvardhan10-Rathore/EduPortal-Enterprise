import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function NotFound() {
  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow flex items-center justify-center px-gutter py-xl">
        <div className="text-center max-w-md">
          <div className="mb-lg">
            <p className="font-display text-display text-primary mb-md animate-bounce">404</p>
            <h1 className="font-headline-lg text-headline-lg text-primary mb-sm">Page Not Found</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-lg">
              Sorry, the page you're looking for doesn't exist or has been moved.
            </p>
          </div>

          <div className="space-y-md">
            <Link
              to="/"
              className="inline-block bg-primary text-on-primary px-xl py-base rounded-lg font-button text-button hover:bg-secondary transition-all active:scale-95"
            >
              Back to Home
            </Link>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Need help? <Link to="/contact" className="text-secondary font-bold hover:underline">Contact us</Link>
            </p>
          </div>

          <div className="mt-xl">
            <div className="w-32 h-32 mx-auto bg-surface-container-low rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-[64px] text-primary">error_outline</span>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
