import Header from '../components/Header'
import Footer from '../components/Footer'

export default function PrivacyPolicy() {
  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow max-w-container-max mx-auto px-gutter py-xl w-full">
        <nav className="flex items-center gap-xs mb-lg text-on-surface-variant">
          <span className="font-label-caps text-label-caps">Home</span>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="font-label-caps text-label-caps text-primary">Privacy Policy</span>
        </nav>

        <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant p-lg md:p-xl">
          <h1 className="font-display text-display text-primary mb-lg">Privacy Policy</h1>
          <p className="font-body-md text-body-md text-on-surface-variant mb-lg">
            Last Updated: January 2024
          </p>

          <div className="space-y-lg">
            <section>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-md">1. Introduction</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                EduPortal Enterprise ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
              </p>
            </section>

            <section>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-md">2. Information We Collect</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-md">We may collect information about you in a variety of ways:</p>
              <ul className="list-disc list-inside space-y-sm text-body-md text-on-surface-variant">
                <li>Personal identification information (name, email, phone number, etc.)</li>
                <li>Academic records and enrollment information</li>
                <li>Device information and usage data</li>
                <li>Cookies and similar tracking technologies</li>
              </ul>
            </section>

            <section>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-md">3. Use of Your Information</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-md">We use the information we collect to:</p>
              <ul className="list-disc list-inside space-y-sm text-body-md text-on-surface-variant">
                <li>Provide and maintain our services</li>
                <li>Process your enrollment and academic records</li>
                <li>Send administrative information and updates</li>
                <li>Improve our website and services</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-md">4. Data Security</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. All data is encrypted using 256-bit SSL encryption.
              </p>
            </section>

            <section>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-md">5. Your Rights</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-md">You have the right to:</p>
              <ul className="list-disc list-inside space-y-sm text-body-md text-on-surface-variant">
                <li>Access your personal information</li>
                <li>Correct inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Opt-out of marketing communications</li>
              </ul>
            </section>

            <section>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-md">6. Contact Us</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                If you have questions about this Privacy Policy, please contact us at:
              </p>
              <p className="font-body-md text-body-md text-primary mt-md">
                privacy@eduportal.edu<br />
                +1 (555) 890-4421
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
