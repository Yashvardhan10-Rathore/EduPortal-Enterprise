import Header from '../components/Header'
import Footer from '../components/Footer'

export default function TermsOfService() {
  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow max-w-container-max mx-auto px-gutter py-xl w-full">
        <nav className="flex items-center gap-xs mb-lg text-on-surface-variant">
          <span className="font-label-caps text-label-caps">Home</span>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="font-label-caps text-label-caps text-primary">Terms of Service</span>
        </nav>

        <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant p-lg md:p-xl">
          <h1 className="font-display text-display text-primary mb-lg">Terms of Service</h1>
          <p className="font-body-md text-body-md text-on-surface-variant mb-lg">
            Last Updated: January 2024
          </p>

          <div className="space-y-lg">
            <section>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-md">1. Agreement to Terms</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                By accessing and using the EduPortal Enterprise website and services, you accept and agree to be bound by and comply with these Terms of Service. If you do not agree to abide by the above, please do not use this service.
              </p>
            </section>

            <section>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-md">2. Use License</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-md">
                Permission is granted to temporarily download one copy of the materials (information or software) on EduPortal Enterprise's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc list-inside space-y-sm text-body-md text-on-surface-variant">
                <li>Modifying or copying the materials</li>
                <li>Using the materials for any commercial purpose or for any public display</li>
                <li>Attempting to decompile or reverse engineer any software contained on the website</li>
                <li>Removing any copyright or other proprietary notations from the materials</li>
                <li>Transferring the materials to another person or "mirroring" the materials on any other server</li>
              </ul>
            </section>

            <section>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-md">3. Disclaimer</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                The materials on EduPortal Enterprise's website are provided on an 'as is' basis. EduPortal Enterprise makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
            </section>

            <section>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-md">4. Limitations</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                In no event shall EduPortal Enterprise or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on EduPortal Enterprise's website.
              </p>
            </section>

            <section>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-md">5. Accuracy of Materials</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                The materials appearing on EduPortal Enterprise's website could include technical, typographical, or photographic errors. EduPortal Enterprise does not warrant that any of the materials on its website are accurate, complete, or current. EduPortal Enterprise may make changes to the materials contained on its website at any time without notice.
              </p>
            </section>

            <section>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-md">6. Links</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                EduPortal Enterprise has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by EduPortal Enterprise of the site. Use of any such linked website is at the user's own risk.
              </p>
            </section>

            <section>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-md">7. Modifications</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                EduPortal Enterprise may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
              </p>
            </section>

            <section>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-md">8. Governing Law</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction in which EduPortal Enterprise operates, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
