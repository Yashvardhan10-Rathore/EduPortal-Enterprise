import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function About() {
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
          <div className="max-w-container-max mx-auto px-gutter relative z-10">
            <h1 className="font-display text-display text-on-primary mb-base leading-tight">
              About <span className="text-secondary-container">EduPortal</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-primary/80 max-w-2xl">
              Transforming higher education through innovative technology and institutional excellence.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-xl max-w-container-max mx-auto px-gutter">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-xl items-center">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-md">Our Mission</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-md">
                EduPortal Enterprise is dedicated to empowering educational institutions with cutting-edge management solutions that streamline operations, enhance student experiences, and drive academic excellence.
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant">
                We believe that technology should serve education, not complicate it. Our platform is built on principles of accessibility, efficiency, and institutional trust.
              </p>
            </div>
            <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-lg border border-outline-variant">
              <img
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAHfY-U9s6HffJlCZop2ecsY3Ml-vr0TLVsqFHLkKhz0JRA-X5w0eekBX_r2bSD7CjZztKYrAy0qxsljPuPonnhORY0LmwgDA6RVP5kh7f4hQPJGRcMIeFgnczEiMkM3eBxTDTDyrU1EB26u2qN11ilgZOWdmUm1uvE0QiDmAoNT2YIpaLPg3bNdjFtgIsEAijLGqK5eFM46bad1DU8GrNWb_qAKP415szWLkrwL5jy30U9yvuQHcEKFJAIOSqZDjI38afFg4_WIA"
                alt="Team"
              />
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-surface-container-low py-xl">
          <div className="max-w-container-max mx-auto px-gutter">
            <div className="text-center mb-xl">
              <h2 className="font-headline-lg text-headline-lg text-primary">Our Core Values</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
              {[
                {
                  icon: 'verified',
                  title: 'Integrity',
                  description: 'We maintain the highest standards of data security and institutional trust.'
                },
                {
                  icon: 'lightbulb',
                  title: 'Innovation',
                  description: 'Continuously evolving our platform to meet the changing needs of modern education.'
                },
                {
                  icon: 'people',
                  title: 'Community',
                  description: 'Supporting institutions and students in their pursuit of academic excellence.'
                }
              ].map((value, idx) => (
                <div key={idx} className="bg-surface-container-lowest border border-outline-variant p-md rounded-xl shadow-sm hover:shadow-lg transition-all">
                  <div className="w-12 h-12 bg-primary-fixed rounded-lg flex items-center justify-center mb-md text-primary">
                    <span className="material-symbols-outlined">{value.icon}</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-primary mb-sm">{value.title}</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-xl max-w-container-max mx-auto px-gutter">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-md">
            {[
              { number: '500+', label: 'Institutions' },
              { number: '2M+', label: 'Students' },
              { number: '99.9%', label: 'Uptime' },
              { number: '24/7', label: 'Support' }
            ].map((stat, idx) => (
              <div key={idx} className="text-center p-md bg-surface-container-lowest rounded-xl border border-outline-variant">
                <p className="font-display text-display text-primary mb-sm">{stat.number}</p>
                <p className="font-body-md text-body-md text-on-surface-variant">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary text-on-primary py-xl">
          <div className="max-w-container-max mx-auto px-gutter text-center">
            <h2 className="font-headline-lg text-headline-lg mb-md">Ready to Transform Your Institution?</h2>
            <p className="font-body-lg text-body-lg text-on-primary/80 mb-lg max-w-2xl mx-auto">
              Join hundreds of institutions already using EduPortal to streamline operations and enhance student success.
            </p>
            <div className="flex flex-wrap gap-md justify-center">
              <Link to="/register" className="bg-secondary-container text-on-secondary-container px-xl py-base rounded-lg font-button text-button hover:opacity-90 transition-all">
                Get Started
              </Link>
              <Link to="/contact" className="border border-on-primary text-on-primary px-xl py-base rounded-lg font-button text-button hover:bg-white/10 transition-all">
                Contact Sales
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
