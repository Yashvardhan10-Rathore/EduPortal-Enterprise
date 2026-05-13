export default function DashboardStats({ stats }) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-md">
      {/* Total Students Card */}
      <div className="bg-surface-container-lowest p-md border-t-4 border-primary shadow-[0_2px_4px_rgba(26,54,93,0.05)] rounded-lg flex items-center justify-between hover:shadow-[0_10px_15px_rgba(26,54,93,0.1)] transition-all">
        <div>
          <p className="font-label-caps text-label-caps text-on-surface-variant mb-xs">TOTAL STUDENTS</p>
          <h2 className="font-display text-headline-lg text-primary">{stats.totalStudents.toLocaleString()}</h2>
          <p className="text-green-600 font-body-sm flex items-center gap-xs mt-xs">
            <span className="material-symbols-outlined text-[16px]">trending_up</span>
            +5.2% from last term
          </p>
        </div>
        <div className="bg-primary-fixed p-sm rounded-full text-primary">
          <span className="material-symbols-outlined text-[32px]">groups</span>
        </div>
      </div>

      {/* Active Courses Card */}
      <div className="bg-surface-container-lowest p-md border-t-4 border-primary shadow-[0_2px_4px_rgba(26,54,93,0.05)] rounded-lg flex items-center justify-between hover:shadow-[0_10px_15px_rgba(26,54,93,0.1)] transition-all">
        <div>
          <p className="font-label-caps text-label-caps text-on-surface-variant mb-xs">ACTIVE COURSES</p>
          <h2 className="font-display text-headline-lg text-primary">{stats.activeCourses.toLocaleString()}</h2>
          <p className="text-on-surface-variant font-body-sm flex items-center gap-xs mt-xs">
            <span className="material-symbols-outlined text-[16px]">check_circle</span>
            24 New this week
          </p>
        </div>
        <div className="bg-primary-fixed p-sm rounded-full text-primary">
          <span className="material-symbols-outlined text-[32px]">menu_book</span>
        </div>
      </div>

      {/* Recent Enrollments Card */}
      <div className="bg-surface-container-lowest p-md border-t-4 border-primary shadow-[0_2px_4px_rgba(26,54,93,0.05)] rounded-lg flex items-center justify-between hover:shadow-[0_10px_15px_rgba(26,54,93,0.1)] transition-all">
        <div>
          <p className="font-label-caps text-label-caps text-on-surface-variant mb-xs">RECENT ENROLLMENTS</p>
          <h2 className="font-display text-headline-lg text-primary">{stats.recentEnrollments.toLocaleString()}</h2>
          <p className="text-primary font-body-sm flex items-center gap-xs mt-xs">
            <span className="material-symbols-outlined text-[16px]">schedule</span>
            Processing 42 pending
          </p>
        </div>
        <div className="bg-primary-fixed p-sm rounded-full text-primary">
          <span className="material-symbols-outlined text-[32px]">person_add</span>
        </div>
      </div>
    </section>
  )
}
