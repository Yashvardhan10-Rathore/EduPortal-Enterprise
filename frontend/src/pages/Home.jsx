import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-primary overflow-hidden py-xl lg:py-[120px]">
          <div className="absolute inset-0 opacity-10">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUZtMkAJaxhes1RrEkXuI-xJtLsLi0u6ar2gtB0WZ37CPb4a5bNzxHnQaudL15ZoMHlE1D8mHotq_ItfbB3ueCvZiiMrxsxDhyIHHIWU2EP8p77FTnagvR8-w3RbudhGZokEAu5xjQMamR41OMHxvkULdbwmYzbfXi9qwFUsrLi7ICRHJtqPBKvoIKfI-N2Ree0-WnTYFKu8-h-r1yjC-jTV8zt0n6UHVMBeXSW8O_aQDTTwEDzQTDnxkGvOyKZPtlS8C8oaAp40w"
              alt="Campus"
            />
          </div>
          <div className="max-w-container-max mx-auto px-gutter relative z-10 flex flex-col md:flex-row items-center gap-xl">
            <div className="w-full md:w-1/2 text-left">
              <h1 className="font-display text-display text-on-primary mb-base leading-tight">
                Empowering Academic <br />
                <span className="text-secondary-container">Excellence.</span>
              </h1>
              <p className="font-body-lg text-body-lg text-on-primary/80 mb-lg max-w-xl">
                Streamline your educational journey with our Enterprise Management Suite. From enrollment to graduation, we provide the tools for institution-wide success.
              </p>
              <div className="flex flex-wrap gap-md">
                <Link to="/register" className="bg-secondary-container text-on-secondary-container px-xl py-base rounded-lg font-button text-button hover:opacity-90 transition-all shadow-lg active:scale-95">
                  Register Now
                </Link>
                <Link to="/courses" className="border border-on-primary text-on-primary px-xl py-base rounded-lg font-button text-button hover:bg-white/10 transition-all">
                  View Curriculum
                </Link>
              </div>
            </div>
            <div className="w-full md:w-1/2 hidden lg:block">
              <div className="bg-surface-container-lowest/10 backdrop-blur-md p-md rounded-xl border border-white/10 shadow-xl">
                <video
                  className="rounded-lg shadow-2xl w-full h-auto"
                  controls
                  autoPlay
                  muted
                  loop
                >
                  <source src="/images/mp_.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-xl max-w-container-max mx-auto px-gutter">
          <div className="text-center mb-xl">
            <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest">Why Choose Us</span>
            <h2 className="font-headline-lg text-headline-lg text-primary mt-xs">Designed for Institutional Success</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
            {/* Efficiency */}
            <div className="bg-surface-container-lowest border border-outline-variant p-md rounded-xl shadow-[0_2px_4px_rgba(26,54,93,0.05)] hover:shadow-[0_10px_15px_rgba(26,54,93,0.1)] transition-all flex flex-col group">
              <div className="w-12 h-12 bg-primary-fixed rounded-lg flex items-center justify-center mb-base text-primary group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">bolt</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-xs">Efficiency</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Automated enrollment workflows and real-time data synchronization reduce administrative overhead by up to 40%.
              </p>
            </div>

            {/* Excellence */}
            <div className="bg-primary text-on-primary p-md rounded-xl shadow-xl flex flex-col md:scale-105 group">
              <div className="w-12 h-12 bg-secondary-container rounded-lg flex items-center justify-center mb-base text-on-secondary-container group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">verified</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm mb-xs">Excellence</h3>
              <p className="font-body-md text-body-md text-on-primary/80">
                Accreditation-aligned tracking and performance analytics ensure the highest standards of academic delivery.
              </p>
            </div>

            {/* Accessibility */}
            <div className="bg-surface-container-lowest border border-outline-variant p-md rounded-xl shadow-[0_2px_4px_rgba(26,54,93,0.05)] hover:shadow-[0_10px_15px_rgba(26,54,93,0.1)] transition-all flex flex-col group">
              <div className="w-12 h-12 bg-primary-fixed rounded-lg flex items-center justify-center mb-base text-primary group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined">accessibility_new</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-xs">Accessibility</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                WCAG 2.1 compliant interface ensuring seamless access for all students across any device or connection speed.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Courses */}
        <section className="bg-surface-container-low py-xl">
          <div className="max-w-container-max mx-auto px-gutter">
            <div className="flex flex-col md:flex-row justify-between items-end mb-lg gap-base">
              <div>
                <span className="font-label-caps text-label-caps text-secondary">Course Catalog</span>
                <h2 className="font-headline-lg text-headline-lg text-primary mt-xs">Featured Enterprise Courses</h2>
              </div>
              <Link to="/courses" className="font-button text-button text-primary flex items-center gap-xs hover:underline">
                Explore Full Portal <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
              {[
                {
                  title: 'Strategic Enterprise Leadership',
                  category: 'BUSINESS & FINANCE',
                  progress: 75,
                  weeks: 12
                },
                {
                  title: 'Systems Security Engineering',
                  category: 'TECHNOLOGY',
                  progress: 50,
                  weeks: 16
                },
                {
                  title: 'Higher Ed Policy & Management',
                  category: 'ADMINISTRATION',
                  progress: 80,
                  weeks: 8
                }
              ].map((course, idx) => (
                <div key={idx} className="bg-surface-container-lowest rounded-xl overflow-hidden border-t-4 border-primary shadow-sm hover:shadow-lg transition-all group">
                  <div className="h-48 overflow-hidden relative">
                    <img
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      src={`https://lh3.googleusercontent.com/aida-public/AB6AXuD_KV02mICD8X2D2bCy_7GGu5sBQ5r5fzSMpAJJXyDPM8f8i_0OBN5QdMBHjISPN0j0CM4A1cIAskL6qzkx_KhIEaYTpVW7uWytxARtVE1f-GeIBZuKx1hR1gMfC-IBWeavA5NnoDz2qZcJtvjpF59ejlGo_b-BXHYicqNK2bMKGRp5rlg1gm57IKyDtuIu6V7wpAbp26BtjVdDqIEw_Z5FqsTWGwcWfzR2Bvs4a61bJSCqI0UpMX_b2pq471KuAkm0UjF2vXPUOWo`}
                      alt={course.title}
                    />
                    <span className="absolute top-sm right-sm bg-secondary-container text-on-secondary-container font-label-caps text-[10px] px-sm py-1 rounded-full">
                      ENROLLING
                    </span>
                  </div>
                  <div className="p-md">
                    <span className="font-label-caps text-label-caps text-secondary mb-xs block">{course.category}</span>
                    <h4 className="font-headline-sm text-headline-sm text-primary mb-base">{course.title}</h4>
                    <div className="flex items-center gap-base mb-md">
                      <div className="flex-grow bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                        <div className="bg-primary h-full" style={{ width: `${course.progress}%` }}></div>
                      </div>
                      <span className="font-label-caps text-[10px] text-on-surface-variant">{course.progress}% CAP</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-xs">
                        <span className="material-symbols-outlined text-[16px]">schedule</span> {course.weeks} Weeks
                      </span>
                      <button className="font-button text-button text-primary hover:bg-primary/5 px-sm py-1 rounded">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
