import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Contact() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex flex-1 pt-20">
        {/* Main Content */}
        <main className="flex-1 px-gutter py-xl max-w-container-max mx-auto w-full">
          <nav className="flex items-center space-x-xs mb-lg text-on-surface-variant">
            <span className="font-label-caps text-label-caps">Home</span>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="font-label-caps text-label-caps text-primary">Contact Us</span>
          </nav>

          <div className="mb-xl">
            <h1 className="font-display text-display text-primary mb-sm">Get in Touch</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[800px]">
              Have a question about enrollments, academic programs, or campus life? Our administrative team is here to provide the support and clarity you need.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
            {/* Form */}
            <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl shadow-[0_2px_4px_rgba(26,54,93,0.05)] border border-outline-variant/30 p-lg">
              <h2 className="font-headline-lg text-headline-lg text-primary mb-lg border-b border-outline-variant/30 pb-sm">
                Send an Inquiry
              </h2>
              <form className="space-y-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                  <div className="space-y-xs">
                    <label className="font-label-caps text-label-caps text-on-surface-variant block">Full Name</label>
                    <input
                      className="w-full bg-surface border border-outline-variant rounded-lg p-sm focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all"
                      placeholder="John Doe"
                      type="text"
                    />
                  </div>
                  <div className="space-y-xs">
                    <label className="font-label-caps text-label-caps text-on-surface-variant block">Email Address</label>
                    <input
                      className="w-full bg-surface border border-outline-variant rounded-lg p-sm focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all"
                      placeholder="j.doe@university.edu"
                      type="email"
                    />
                  </div>
                </div>
                <div className="space-y-xs">
                  <label className="font-label-caps text-label-caps text-on-surface-variant block">Subject</label>
                  <select className="w-full bg-surface border border-outline-variant rounded-lg p-sm focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all appearance-none">
                    <option>Admissions Inquiry</option>
                    <option>Financial Aid & Billing</option>
                    <option>Technical Support</option>
                    <option>General Information</option>
                  </select>
                </div>
                <div className="space-y-xs">
                  <label className="font-label-caps text-label-caps text-on-surface-variant block">Message</label>
                  <textarea
                    className="w-full bg-surface border border-outline-variant rounded-lg p-sm focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all resize-none"
                    placeholder="How can we help you today?"
                    rows="6"
                  ></textarea>
                </div>
                <button
                  className="bg-primary text-on-primary px-xl py-4 rounded-xl font-button text-button hover:bg-primary/90 transition-all flex items-center justify-center space-x-sm w-full md:w-auto"
                  type="submit"
                >
                  <span>Submit Inquiry</span>
                  <span className="material-symbols-outlined">send</span>
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-gutter">
              <div className="grid grid-cols-1 gap-base">
                <div className="bg-surface-container-low border border-outline-variant/30 p-md rounded-xl flex items-start space-x-md transition-all hover:bg-surface-container-high">
                  <div className="bg-primary-container text-on-primary-container p-sm rounded-lg">
                    <span className="material-symbols-outlined">call</span>
                  </div>
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-primary">Phone Support</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">+1 (555) 890-4421</p>
                    <p className="font-label-caps text-label-caps text-secondary mt-xs">Mon-Fri, 9am - 5pm EST</p>
                  </div>
                </div>
                <div className="bg-surface-container-low border border-outline-variant/30 p-md rounded-xl flex items-start space-x-md transition-all hover:bg-surface-container-high">
                  <div className="bg-primary-container text-on-primary-container p-sm rounded-lg">
                    <span className="material-symbols-outlined">mail</span>
                  </div>
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-primary">Email Desk</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">support@eduportal.edu</p>
                    <p className="font-label-caps text-label-caps text-secondary mt-xs">Typical response: 24h</p>
                  </div>
                </div>
                <div className="bg-surface-container-low border border-outline-variant/30 p-md rounded-xl flex items-start space-x-md transition-all hover:bg-surface-container-high">
                  <div className="bg-primary-container text-on-primary-container p-sm rounded-lg">
                    <span className="material-symbols-outlined">location_on</span>
                  </div>
                  <div>
                    <h3 className="font-headline-sm text-headline-sm text-primary">Campus Office</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      1200 University Ave, Suite 400
                      <br />
                      Education City, EC 54321
                    </p>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="relative w-full h-[300px] bg-surface-container-highest rounded-xl overflow-hidden shadow-sm border border-outline-variant/30">
                <img
                  className="w-full h-full object-cover grayscale opacity-60"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3Ag0_haDsVUs9mDBkQGPRZvClZODlLMFUI1z2WWTYW5YLeJI5tZEQME7TDTG8xFM4ePHotBMO5ghBCfcsXaq9CnuRP-5N4RzWS2dHKisP9-u-Ww8qcxG6KthShCSA9x96_HFom5jELkjRhJ98FC2AZ1dD9WXo2LL0V5kE0HYqkZL7v7GqA9_tx3vc9QzXPIHKc-NnOf6xwuwpYFH92TxKfbBlDJTDELgQMWH_aCdckFvWTKdSzDb4HOuoAWB8RRtlg8X1sExE-VI"
                  alt="Campus Map"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-surface-container-lowest p-md rounded-xl shadow-xl border border-outline-variant/50 flex flex-col items-center">
                    <span className="material-symbols-outlined text-primary text-[40px]">map</span>
                    <p className="font-headline-sm text-headline-sm text-primary mt-sm">Interactive Campus Map</p>
                    <button className="mt-base text-secondary font-button text-button hover:underline">
                      Open in Google Maps
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  )
}
