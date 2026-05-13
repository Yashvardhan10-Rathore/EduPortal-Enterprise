export default function StudentProfileModal({ student, onClose }) {
  if (!student) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-md bg-on-background/20 backdrop-blur-sm">
      <div className="bg-surface-container-lowest w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-xl shadow-2xl flex flex-col border border-outline-variant">
        {/* Modal Header */}
        <div className="p-md bg-primary-container text-on-primary flex items-center justify-between">
          <h2 className="font-headline-md text-headline-md">Student Profile Details</h2>
          <button
            onClick={onClose}
            className="p-xs hover:bg-white/10 rounded-full transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-lg grid grid-cols-1 md:grid-cols-12 gap-lg">
          {/* Left Sidebar: Basic Info */}
          <div className="md:col-span-4 space-y-md">
            <div className="flex flex-col items-center text-center p-md bg-surface-container-low rounded-lg">
              {student.avatar ? (
                <img
                  className="w-32 h-32 rounded-full object-cover border-4 border-primary shadow-lg mb-md"
                  src={student.avatar}
                  alt={student.name}
                />
              ) : (
                <div className="w-32 h-32 rounded-full bg-tertiary-fixed text-tertiary flex items-center justify-center font-bold text-[48px] mb-md border-4 border-primary shadow-lg">
                  {student.name.split(' ').map(n => n[0]).join('')}
                </div>
              )}
              <h3 className="font-headline-md text-primary">{student.name}</h3>
              <p className="font-label-caps text-label-caps text-secondary mb-sm">Student</p>
              <span className="inline-flex items-center px-md py-xs rounded-full bg-green-100 text-green-800 text-[12px] font-bold uppercase">
                {student.status === 'enrolled' ? 'Active' : student.status}
              </span>
            </div>

            <div className="space-y-sm">
              <h4 className="font-label-caps text-label-caps text-on-surface-variant border-b border-outline-variant pb-xs">
                CONTACT INFORMATION
              </h4>
              <div className="flex items-center gap-sm text-body-sm">
                <span className="material-symbols-outlined text-primary">mail</span>
                {student.email}
              </div>
              <div className="flex items-center gap-sm text-body-sm">
                <span className="material-symbols-outlined text-primary">call</span>
                {student.phone}
              </div>
              <div className="flex items-center gap-sm text-body-sm">
                <span className="material-symbols-outlined text-primary">location_on</span>
                {student.address}
              </div>
            </div>

            <div className="space-y-sm">
              <h4 className="font-label-caps text-label-caps text-on-surface-variant border-b border-outline-variant pb-xs">
                ENROLLMENT INFO
              </h4>
              <div className="text-body-sm">
                <p className="text-on-surface-variant">ID: {student.studentId}</p>
                <p className="text-on-surface-variant">Enrolled: {new Date(student.enrollmentDate).toLocaleDateString()}</p>
                <p className="text-on-surface-variant">GPA: {student.gpa}</p>
              </div>
            </div>
          </div>

          {/* Right Content: Academic History */}
          <div className="md:col-span-8 space-y-lg">
            <div>
              <h4 className="font-headline-sm text-primary mb-md">Academic Performance</h4>
              <div className="grid grid-cols-2 gap-md">
                <div className="p-md bg-surface-container-low border border-outline-variant rounded-lg">
                  <p className="font-label-caps text-label-caps text-on-surface-variant">CUMULATIVE GPA</p>
                  <p className="text-headline-lg font-display text-primary">{student.gpa}</p>
                </div>
                <div className="p-md bg-surface-container-low border border-outline-variant rounded-lg">
                  <p className="font-label-caps text-label-caps text-on-surface-variant">TOTAL CREDITS</p>
                  <p className="text-headline-lg font-display text-primary">112 / 120</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-headline-sm text-primary mb-md">Current Enrollment</h4>
              <div className="space-y-base">
                <div className="p-sm flex items-center justify-between border-l-4 border-primary bg-surface-container-low rounded-r-lg">
                  <div>
                    <p className="font-button text-primary">{student.course}</p>
                    <p className="text-body-sm text-on-surface-variant">Spring 2024 • Active</p>
                  </div>
                  <span className="font-headline-sm text-primary">A</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-headline-sm text-primary mb-md">Previous Courses</h4>
              <div className="space-y-base">
                <div className="p-sm flex items-center justify-between border-l-4 border-outline-variant bg-surface-container-low/50 rounded-r-lg opacity-70">
                  <div>
                    <p className="font-button text-on-surface">Quantum Mechanics I</p>
                    <p className="text-body-sm text-on-surface-variant">Fall 2023 • Completed</p>
                  </div>
                  <span className="font-headline-sm text-on-surface">A-</span>
                </div>
                <div className="p-sm flex items-center justify-between border-l-4 border-outline-variant bg-surface-container-low/50 rounded-r-lg opacity-70">
                  <div>
                    <p className="font-button text-on-surface">Calculus IV: Multivariable</p>
                    <p className="text-body-sm text-on-surface-variant">Spring 2023 • Completed</p>
                  </div>
                  <span className="font-headline-sm text-on-surface">B+</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-md bg-surface-container-high border-t border-outline-variant flex justify-end gap-sm">
          <button
            onClick={onClose}
            className="px-md py-base font-button text-on-surface hover:bg-on-surface/10 rounded-lg transition-colors"
          >
            Close
          </button>
          <button className="px-md py-base font-button bg-primary text-on-primary rounded-lg hover:opacity-90 transition-opacity">
            Edit Student Record
          </button>
        </div>
      </div>
    </div>
  )
}
