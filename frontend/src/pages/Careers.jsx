import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Careers() {
  const jobs = [
    {
      title: 'Senior Full Stack Developer',
      department: 'Engineering',
      location: 'Education City, EC',
      type: 'Full-time',
      salary: '$120,000 - $150,000'
    },
    {
      title: 'UX/UI Designer',
      department: 'Design',
      location: 'Education City, EC',
      type: 'Full-time',
      salary: '$90,000 - $120,000'
    },
    {
      title: 'Product Manager',
      department: 'Product',
      location: 'Education City, EC',
      type: 'Full-time',
      salary: '$110,000 - $140,000'
    },
    {
      title: 'Data Analyst',
      department: 'Analytics',
      location: 'Remote',
      type: 'Full-time',
      salary: '$85,000 - $110,000'
    },
    {
      title: 'Customer Success Manager',
      department: 'Sales & Support',
      location: 'Education City, EC',
      type: 'Full-time',
      salary: '$75,000 - $95,000'
    },
    {
      title: 'DevOps Engineer',
      department: 'Infrastructure',
      location: 'Remote',
      type: 'Full-time',
      salary: '$115,000 - $145,000'
    }
  ]

  const benefits = [
    { icon: 'health_and_safety', title: 'Health Insurance', description: 'Comprehensive medical, dental, and vision coverage' },
    { icon: 'school', title: 'Education Benefits', description: 'Tuition reimbursement and professional development' },
    { icon: 'work', title: 'Flexible Work', description: 'Remote work options and flexible schedules' },
    { icon: 'card_giftcard', title: 'Competitive Salary', description: 'Market-competitive compensation packages' },
    { icon: 'family_restroom', title: 'Work-Life Balance', description: 'Generous PTO and parental leave' },
    { icon: 'groups', title: 'Team Culture', description: 'Collaborative and inclusive work environment' }
  ]

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow max-w-container-max mx-auto px-gutter py-xl w-full">
        <nav className="flex items-center gap-xs mb-lg text-on-surface-variant">
          <span className="font-label-caps text-label-caps">Home</span>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="font-label-caps text-label-caps text-primary">Careers</span>
        </nav>

        <div className="mb-xl">
          <h1 className="font-display text-display text-primary mb-sm">Join Our Team</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Help us transform higher education. We're looking for talented individuals who are passionate about making a difference.
          </p>
        </div>

        {/* Why Join Us */}
        <div className="bg-primary text-on-primary p-lg rounded-xl mb-xl">
          <h2 className="font-headline-lg text-headline-lg mb-md">Why Join EduPortal?</h2>
          <p className="font-body-md text-body-md text-on-primary/90 mb-md">
            At EduPortal Enterprise, we're building the future of educational technology. We offer a dynamic work environment where innovation thrives, collaboration is valued, and your contributions directly impact millions of students worldwide.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-md mt-md">
            <div>
              <p className="font-headline-sm text-headline-sm mb-sm">500+</p>
              <p className="font-body-sm text-body-sm text-on-primary/80">Institutions Served</p>
            </div>
            <div>
              <p className="font-headline-sm text-headline-sm mb-sm">2M+</p>
              <p className="font-body-sm text-body-sm text-on-primary/80">Students Impacted</p>
            </div>
            <div>
              <p className="font-headline-sm text-headline-sm mb-sm">50+</p>
              <p className="font-body-sm text-body-sm text-on-primary/80">Team Members</p>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="mb-xl">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-lg">Benefits & Perks</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="bg-surface-container-lowest border border-outline-variant p-md rounded-xl hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-primary-fixed rounded-lg flex items-center justify-center mb-md text-primary">
                  <span className="material-symbols-outlined">{benefit.icon}</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-primary mb-sm">{benefit.title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Open Positions */}
        <div className="mb-xl">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-lg">Open Positions</h2>
          <div className="space-y-md">
            {jobs.map((job, idx) => (
              <div key={idx} className="bg-surface-container-lowest border border-outline-variant p-md rounded-xl hover:shadow-md transition-all">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-md">
                  <div className="flex-1">
                    <h3 className="font-headline-sm text-headline-sm text-primary mb-sm">{job.title}</h3>
                    <div className="flex flex-wrap gap-md text-body-sm text-on-surface-variant">
                      <span className="flex items-center gap-xs">
                        <span className="material-symbols-outlined text-[16px]">business</span>
                        {job.department}
                      </span>
                      <span className="flex items-center gap-xs">
                        <span className="material-symbols-outlined text-[16px]">location_on</span>
                        {job.location}
                      </span>
                      <span className="flex items-center gap-xs">
                        <span className="material-symbols-outlined text-[16px]">schedule</span>
                        {job.type}
                      </span>
                    </div>
                    <p className="font-body-md text-primary font-bold mt-sm">{job.salary}</p>
                  </div>
                  <button className="bg-primary text-on-primary px-lg py-sm rounded-lg font-button text-button hover:bg-secondary transition-all whitespace-nowrap">
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Application Process */}
        <div className="bg-surface-container-low p-lg rounded-xl border border-outline-variant">
          <h3 className="font-headline-md text-headline-md text-primary mb-md">Our Hiring Process</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-md">
            {[
              { step: '1', title: 'Application', desc: 'Submit your resume and cover letter' },
              { step: '2', title: 'Screening', desc: 'Initial review by our HR team' },
              { step: '3', title: 'Interview', desc: 'Technical and cultural fit interviews' },
              { step: '4', title: 'Offer', desc: 'Receive your offer and join us!' }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-sm">
                  {item.step}
                </div>
                <h4 className="font-headline-sm text-headline-sm text-primary mb-xs">{item.title}</h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
