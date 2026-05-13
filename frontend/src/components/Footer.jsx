import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-surface-container-highest dark:bg-surface-dim w-full mt-auto border-t border-outline-variant">
      <div className="w-full py-lg px-gutter flex flex-col md:flex-row justify-between items-center max-w-container-max mx-auto">
        <div className="mb-lg md:mb-0 text-center md:text-left">
          <span className="font-headline-sm text-headline-sm text-primary dark:text-primary-fixed mb-xs block">
            EduPortal Enterprise
          </span>
          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs">
            © 2024 EduPortal Enterprise. Empowering Academic Excellence.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-lg">
          <Link to="/privacy-policy" className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors">
            Privacy Policy
          </Link>
          <Link to="/terms-of-service" className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors">
            Terms of Service
          </Link>
          <Link to="/campus-map" className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors">
            Campus Map
          </Link>
          <Link to="/accessibility" className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors">
            Accessibility
          </Link>
          <Link to="/careers" className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors">
            Careers
          </Link>
        </div>
        <div className="mt-lg md:mt-0 flex gap-md">
          <button className="w-8 h-8 rounded-full border border-outline flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-white transition-all">
            <span className="material-symbols-outlined text-[18px]">public</span>
          </button>
          <button className="w-8 h-8 rounded-full border border-outline flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-white transition-all">
            <span className="material-symbols-outlined text-[18px]">share</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
