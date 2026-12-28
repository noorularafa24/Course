const revenue = [
  { month: "Jan", amount: 13, secondary: 9 }, { month: "Feb", amount: 10, secondary: 7 },
  { month: "Mar", amount: 18, secondary: 11 }, { month: "Apr", amount: 15, secondary: 10 },
  { month: "May", amount: 21, secondary: 14 }, { month: "Jun", amount: 16, secondary: 11 },
  { month: "Jul", amount: 12, secondary: 8 }, { month: "Aug", amount: 19, secondary: 13 },
  { month: "Sep", amount: 24, secondary: 15 }, { month: "Oct", amount: 17, secondary: 12 },
  { month: "Nov", amount: 20, secondary: 14 }, { month: "Dec", amount: 25, secondary: 17 },
];

const recentActivity = [
  { icon: "♙", title: "New Student", text: "Rahul Verma registered for Full Stack Development", time: "2 mins ago", kind: "purple" },
  { icon: "▤", title: "Enrollment", text: "Priya Patel enrolled in JavaScript Masterclass", time: "15 mins ago", kind: "green" },
  { icon: "✓", title: "Completion", text: "Vikram Sen completed HTML & CSS course", time: "1 hr ago", kind: "blue" },
  { icon: "₹", title: "Payment", text: "Received ₹2,999 from Rajan Das (UPI)", time: "2 hrs ago", kind: "gold" },
];

const popularCourses = [
  { title: "Full Stack Development", students: 620, rating: "4.9", progress: 84, color: "purple" },
  { title: "Python Programming", students: 480, rating: "4.8", progress: 72, color: "green" },
  { title: "Data Science", students: 390, rating: "4.9", progress: 61, color: "blue" },
  { title: "Artificial Intelligence", students: 330, rating: "4.9", progress: 53, color: "gold" },
];

const adminNavigation = [
  ["▦", "Dashboard", "selected"], ["▤", "Courses", ""], ["⊕", "Add New Course", ""],
  ["◈", "Categories", ""], ["♙", "Students", ""], ["▣", "Enrollments", ""],
  ["₹", "Payments", ""], ["♧", "Certificates", ""], ["☆", "Reviews", ""],
  ["▥", "Reports & Analytics", ""], ["⚙", "Settings", ""],
];

export const metadata = { title: "Admin Dashboard | Selva Learn" };

export default function AdminDashboard() {
  return (
    <main className="admin-page">
      <div className="admin-layout">
        <aside className="admin-sidebar">
          <a className="admin-brand" href="/"><span className="home-mark"><i /><b /></span><strong>Selva Learn</strong></a>
          <nav aria-label="Admin navigation">{adminNavigation.map(([icon, title, status]) => <a className={status} href={title === "Dashboard" ? "/admin" : title === "Courses" ? "/admin/courses" : title === "Add New Course" ? "/admin/courses/new" : `#${title.toLowerCase().replaceAll(" ", "-")}`} key={title}><span>{icon}</span>{title}</a>)}</nav>
          <a className="admin-logout" href="/login"><span>↪</span>Logout</a>
        </aside>

        <section className="admin-main">
          <div className="admin-toolbar"><label className="admin-search"><span>⌕</span><input placeholder="Search admin, courses, students, invoices..." aria-label="Search admin dashboard" /></label><div className="admin-toolbar-right"><button className="admin-notification" aria-label="Notifications">♧<i /></button><span className="admin-role">♙ Admin</span><span className="admin-mini-avatar">AS</span><span className="admin-name">Amit Sharma<small>Administrator</small></span><button className="admin-toolbar-menu" aria-label="Admin menu">⌘</button></div></div>

          <div className="admin-content">
            <div className="admin-page-heading"><div><h1>Welcome Back, Admin!</h1><p>Here&apos;s what&apos;s happening across Selva Learn today.</p></div><a href="/admin/courses/new" className="admin-add-course">＋ Add New Course</a></div>

            <section className="admin-metrics" aria-label="Platform overview">
              <article><span className="metric-icon purple">♙</span><small>Total Students</small><strong>2,450</strong><em>↑ 12% this month</em></article>
              <article><span className="metric-icon violet">▤</span><small>Total Courses</small><strong>15</strong><em>Active platform courses</em></article>
              <article><span className="metric-icon green">♧</span><small>Active Enrollments</small><strong>1,820</strong><em>↑ 8.5% this week</em></article>
              <article><span className="metric-icon gold">₹</span><small>Total Revenue</small><strong>₹4,85,000</strong><em>↑ 18% this month</em></article>
            </section>

            <section className="admin-charts">
              <article className="admin-panel enrollment-chart"><div className="admin-panel-heading"><div><h2>Enrollment Growth</h2><p>Average monthly learners curve</p></div><button aria-label="Enrollment chart options">•••</button></div><div className="line-chart" role="img" aria-label="Enrollment growth over the year, increasing from January to December"><div className="chart-y-labels"><span>100</span><span>80</span><span>60</span><span>40</span><span>20</span><span>0</span></div><svg viewBox="0 0 600 190" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="enrollment-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#765881" stopOpacity=".18" /><stop offset="100%" stopColor="#765881" stopOpacity="0" /></linearGradient></defs><path className="enrollment-area" d="M15 158 C48 155 54 113 90 122 S137 142 166 116 S209 118 243 105 S280 72 318 84 S363 102 394 72 S438 86 470 57 S515 69 543 35 S570 40 586 12 L586 180 L15 180 Z" /><path className="enrollment-line" d="M15 158 C48 155 54 113 90 122 S137 142 166 116 S209 118 243 105 S280 72 318 84 S363 102 394 72 S438 86 470 57 S515 69 543 35 S570 40 586 12" /><circle cx="166" cy="116" r="4" /><circle cx="318" cy="84" r="4" /><circle cx="470" cy="57" r="4" /><circle cx="586" cy="12" r="4" /></svg><div className="chart-x-labels">{["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month) => <span key={month}>{month}</span>)}</div></div></article>

              <article className="admin-panel revenue-chart"><div className="admin-panel-heading"><div><h2>Revenue Breakdown</h2><p>Average paid enrollments per month</p></div><button aria-label="Revenue chart options">•••</button></div><div className="revenue-plot"><div className="revenue-y-labels"><span>$25K</span><span>$20K</span><span>$15K</span><span>$10K</span><span>$5K</span></div><div className="revenue-bars">{revenue.map((item) => <div className="revenue-month" key={item.month}><div className="revenue-bar-pair"><span className="revenue-bar main" style={{ height: `${item.amount * 3.1}px` }} /><span className="revenue-bar secondary" style={{ height: `${item.secondary * 3.1}px` }} /></div><small>{item.month}</small></div>)}</div></div></article>
            </section>

            <section className="admin-bottom-grid">
              <article className="admin-panel recent-activity"><div className="admin-panel-heading"><h2>Recent Activity Feed</h2><button aria-label="Activity options">•••</button></div>{recentActivity.map((item) => <div className="activity-item" key={item.title}><span className={`activity-icon ${item.kind}`}>{item.icon}</span><div><strong>{item.title}</strong><p>{item.text}</p></div><small>{item.time}</small></div>)}</article>
              <article className="admin-panel popular-courses"><div className="admin-panel-heading"><h2>Popular Courses Overview</h2><button aria-label="Course overview options">•••</button></div>{popularCourses.map((course) => <div className="popular-course" key={course.title}><div><strong>{course.title} — {course.students} Students</strong><span>⭐ {course.rating}</span></div><div className="popular-course-track"><span className={course.color} style={{ width: `${course.progress}%` }} /></div></div>)}</article>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}
