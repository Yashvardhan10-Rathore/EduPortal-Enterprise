import Header from '../components/Header'
import Footer from '../components/Footer'

export default function CampusMap() {
  const locations = [
    {
      name: 'Main Academic Building',
      description: 'Central hub for all academic departments and classrooms',
      icon: 'school'
    },
    {
      name: 'Student Services Center',
      description: 'Admissions, registrar, and student support services',
      icon: 'support_agent'
    },
    {
      name: 'Library & Research Center',
      description: 'Extensive collection of academic resources and study spaces',
      icon: 'library_books'
    },
    {
      name: 'Technology Hub',
      description: 'Computer labs and IT support services',
      icon: 'computer'
    },
    {
      name: 'Student Residence',
      description: 'On-campus housing facilities',
      icon: 'home'
    },
    {
      name: 'Athletic Complex',
      description: 'Sports facilities and recreation center',
      icon: 'sports_basketball'
    }
  ]

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow max-w-container-max mx-auto px-gutter py-xl w-full">
        <nav className="flex items-center gap-xs mb-lg text-on-surface-variant">
          <span className="font-label-caps text-label-caps">Home</span>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="font-label-caps text-label-caps text-primary">Campus Map</span>
        </nav>

        <div className="mb-xl">
          <h1 className="font-display text-display text-primary mb-sm">Campus Map</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Explore our state-of-the-art campus facilities and locate key buildings and services.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
          {/* Map Section */}
          <div className="lg:col-span-2">
            <div className="relative w-full h-[500px] bg-surface-container-highest rounded-xl overflow-hidden shadow-lg border border-outline-variant">
              <img
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3Ag0_haDsVUs9mDBkQGPRZvClZODlLMFUI1z2WWTYW5YLeJI5tZEQME7TDTG8xFM4ePHotBMO5ghBCfcsXaq9CnuRP-5N4RzWS2dHKisP9-u-Ww8qcxG6KthShCSA9x96_HFom5jELkjRhJ98FC2AZ1dD9WXo2LL0V5kE0HYqkZL7v7GqA9_tx3vc9QzXPIHKc-NnOf6xwuwpYFH92TxKfbBlDJTDELgQMWH_aCdckFvWTKdSzDb4HOuoAWB8RRtlg8X1sExE-VI"
                alt="Campus Map"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              <div className="absolute bottom-lg left-gutter">
                <button className="bg-primary text-on-primary px-lg py-sm rounded-lg font-button text-button hover:bg-secondary transition-all flex items-center gap-sm">
                  <span className="material-symbols-outlined">open_in_new</span>
                  Open Full Map
                </button>
              </div>
            </div>
          </div>

          {/* Locations List */}
          <div className="space-y-md">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-md">Key Locations</h2>
            <div className="space-y-sm max-h-[500px] overflow-y-auto">
              {locations.map((location, idx) => (
                <div key={idx} className="bg-surface-container-lowest border border-outline-variant p-md rounded-lg hover:shadow-md transition-all cursor-pointer group">
                  <div className="flex items-start gap-sm">
                    <div className="w-10 h-10 bg-primary-fixed rounded-lg flex items-center justify-center text-primary flex-shrink-0 group-hover:bg-primary group-hover:text-on-primary transition-all">
                      <span className="material-symbols-outlined text-[18px]">{location.icon}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-headline-sm text-headline-sm text-primary">{location.name}</h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">{location.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Directions Section */}
        <div className="mt-xl grid grid-cols-1 md:grid-cols-2 gap-gutter">
          <div className="bg-surface-container-low p-lg rounded-xl border border-outline-variant">
            <h3 className="font-headline-md text-headline-md text-primary mb-md">Getting Here</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-md">
              Our campus is conveniently located in the heart of Education City with easy access via public transportation and ample parking facilities.
            </p>
            <div className="space-y-sm">
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                <span className="font-bold text-primary">Address:</span><br />
                1200 University Ave, Suite 400<br />
                Education City, EC 54321
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                <span className="font-bold text-primary">Phone:</span><br />
                +1 (555) 890-4421
              </p>
            </div>
          </div>

          <div className="bg-surface-container-low p-lg rounded-xl border border-outline-variant">
            <h3 className="font-headline-md text-headline-md text-primary mb-md">Parking & Transportation</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-md">
              Multiple parking options available for students, faculty, and visitors. Campus shuttle service operates throughout the day.
            </p>
            <ul className="space-y-sm text-body-sm text-on-surface-variant">
              <li>• Visitor parking: Building A, Level 2</li>
              <li>• Student parking: Lots 1-3</li>
              <li>• Shuttle service: Every 15 minutes</li>
              <li>• Bike racks: Throughout campus</li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
