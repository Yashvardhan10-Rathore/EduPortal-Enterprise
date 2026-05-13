import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Accessibility() {
  const features = [
    {
      title: 'Screen Reader Compatible',
      description: 'Full support for NVDA, JAWS, and VoiceOver screen readers',
      icon: 'hearing'
    },
    {
      title: 'Keyboard Navigation',
      description: 'Complete keyboard accessibility with logical tab order',
      icon: 'keyboard'
    },
    {
      title: 'Color Contrast',
      description: 'WCAG AA compliant color contrast ratios throughout the site',
      icon: 'palette'
    },
    {
      title: 'Text Scaling',
      description: 'Responsive text sizing up to 200% without loss of functionality',
      icon: 'text_fields'
    },
    {
      title: 'Captions & Transcripts',
      description: 'All video content includes captions and full transcripts',
      icon: 'closed_caption'
    },
    {
      title: 'Focus Indicators',
      description: 'Clear, visible focus indicators for all interactive elements',
      icon: 'visibility'
    }
  ]

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow max-w-container-max mx-auto px-gutter py-xl w-full">
        <nav className="flex items-center gap-xs mb-lg text-on-surface-variant">
          <span className="font-label-caps text-label-caps">Home</span>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="font-label-caps text-label-caps text-primary">Accessibility</span>
        </nav>

        <div className="mb-xl">
          <h1 className="font-display text-display text-primary mb-sm">Accessibility Statement</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            EduPortal Enterprise is committed to ensuring digital accessibility for all users, including those with disabilities.
          </p>
        </div>

        {/* Commitment Section */}
        <div className="bg-primary text-on-primary p-lg rounded-xl mb-xl">
          <h2 className="font-headline-lg text-headline-lg mb-md">Our Commitment</h2>
          <p className="font-body-md text-body-md text-on-primary/90">
            We are committed to providing an accessible and user-friendly experience for all visitors to our website. We strive to meet or exceed the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards set by the World Wide Web Consortium (W3C).
          </p>
        </div>

        {/* Features Grid */}
        <div className="mb-xl">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-lg">Accessibility Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-surface-container-lowest border border-outline-variant p-md rounded-xl hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-primary-fixed rounded-lg flex items-center justify-center mb-md text-primary">
                  <span className="material-symbols-outlined">{feature.icon}</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary mb-sm">{feature.title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Standards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter mb-xl">
          <div className="bg-surface-container-low p-lg rounded-xl border border-outline-variant">
            <h3 className="font-headline-md text-headline-md text-primary mb-md">Standards Compliance</h3>
            <ul className="space-y-sm text-body-md text-on-surface-variant">
              <li className="flex items-start gap-sm">
                <span className="material-symbols-outlined text-primary mt-xs">check_circle</span>
                <span>WCAG 2.1 Level AA</span>
              </li>
              <li className="flex items-start gap-sm">
                <span className="material-symbols-outlined text-primary mt-xs">check_circle</span>
                <span>Section 508 Compliance</span>
              </li>
              <li className="flex items-start gap-sm">
                <span className="material-symbols-outlined text-primary mt-xs">check_circle</span>
                <span>ADA Compliance</span>
              </li>
              <li className="flex items-start gap-sm">
                <span className="material-symbols-outlined text-primary mt-xs">check_circle</span>
                <span>EN 301 549 Standard</span>
              </li>
            </ul>
          </div>

          <div className="bg-surface-container-low p-lg rounded-xl border border-outline-variant">
            <h3 className="font-headline-md text-headline-md text-primary mb-md">Assistive Technology Support</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-md">
              Our platform has been tested with the following assistive technologies:
            </p>
            <ul className="space-y-sm text-body-sm text-on-surface-variant">
              <li>• NVDA (NonVisual Desktop Access)</li>
              <li>• JAWS (Job Access With Speech)</li>
              <li>• VoiceOver (macOS & iOS)</li>
              <li>• Narrator (Windows)</li>
              <li>• Dragon NaturallySpeaking</li>
            </ul>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-surface-container-low p-lg rounded-xl border border-outline-variant">
          <h3 className="font-headline-md text-headline-md text-primary mb-md">Accessibility Support</h3>
          <p className="font-body-md text-body-md text-on-surface-variant mb-md">
            If you experience any accessibility issues or have suggestions for improvement, please contact our accessibility team:
          </p>
          <div className="space-y-sm text-body-md text-on-surface-variant">
            <p>
              <span className="font-bold text-primary">Email:</span> accessibility@eduportal.edu
            </p>
            <p>
              <span className="font-bold text-primary">Phone:</span> +1 (555) 890-4421 ext. 5000
            </p>
            <p>
              <span className="font-bold text-primary">Response Time:</span> We aim to respond to all accessibility inquiries within 24 hours.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
