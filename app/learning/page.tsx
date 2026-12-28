import { courseCatalog } from "../courses/course-data";

const inProgress = [
  { slug: "html-css", progress: 45, completed: 14, last: "CSS Selectors and Types" },
  { slug: "javascript", progress: 20, completed: 9, last: "Variables and Data Types" },
  { slug: "python", progress: 35, completed: 14, last: "Loops and Iteration" },
  { slug: "full-stack", progress: 32, completed: 23, last: "HTML Document Structure" },
];
const activity = [
  { day: "Mon", hours: 1.1 }, { day: "Tue", hours: 1.8 }, { day: "Wed", hours: 0.9 },
  { day: "Thu", hours: 2.5 }, { day: "Fri", hours: 1.7 }, { day: "Sat", hours: 2.8 }, { day: "Sun", hours: 1.6 },
];

function Brand() {
  return <a className="home-brand" href="/" aria-label="Selva Learn home"><span className="home-mark"><i /><b /></span><span>Selva Learn</span></a>;
}

export default function LearningDashboard() {
  const findCourse = (slug: string) => courseCatalog.find((course) => course.slug === slug)!;

  return (
    <main className="home-page learning-dashboard">
      <div className="site-shell">
<div className="learning-wrap">
          <section className="learning-welcome"><h1>Welcome Back, Rahul!</h1><p>Keep up the momentum. You have 4 active courses in progress.</p></section>

          <section className="learning-stats" aria-label="Learning summary">
            <article><span>Enrolled Courses</span><strong>4</strong><small>Active</small></article>
            <article><span>Completed Courses</span><strong>2</strong><small>Certificates Ready</small></article>
            <article><span>Learning Hours</span><strong>48.5 hrs</strong><small>This month</small></article>
            <article><span>Certificates Earned</span><strong>2</strong><small>Verified</small></article>
          </section>

          <div className="learning-layout">
            <div className="learning-main-column">
              <section className="learning-section">
                <div className="learning-section-heading"><h2>In Progress Courses</h2><a href="/explore">Explore more</a></div>
                <div className="learning-course-grid">
                  {inProgress.map((item) => {
                    const course = findCourse(item.slug);
                    return <article className="learning-course-card" key={item.slug}>
                      <a className="learning-course-image" href={`/courses/${course.slug}/learn`}><img src={course.image} alt="" /><span>Continue <b>›</b></span></a>
                      <div className="learning-course-body">
                        <div className="learning-course-title"><h3>{course.title}</h3><span>{item.progress}%</span></div>
                        <p>{item.completed} of {course.lessonCount} lessons</p>
                        <div className="learning-progress"><span style={{ width: `${item.progress}%` }} /></div>
                        <div className="learning-course-meta"><span>Last viewed: 2 days ago</span><a href={`/courses/${course.slug}/learn`}>Continue Learning</a></div>
                      </div>
                    </article>;
                  })}
                </div>
              </section>

              <section className="learning-activity-card">
                <div className="learning-section-heading"><div><h2>Weekly Learning Activity</h2><p>Daily Goal: 1.5 hrs <span>·</span> 8.4 hrs total this week</p></div><span className="activity-menu">•••</span></div>
                <div className="activity-chart" role="img" aria-label="Weekly study activity: Monday 1.1 hours, Tuesday 1.8, Wednesday 0.9, Thursday 2.5, Friday 1.7, Saturday 2.8, Sunday 1.6">
                  <div className="activity-scale"><span>3h</span><span>2h</span><span>1h</span><span>0</span></div>
                  <div className="activity-bars">{activity.map((item) => <div className="activity-day" key={item.day}><div className="activity-bar-track"><span className={item.hours >= 1.5 ? "goal-met" : ""} style={{ height: `${(item.hours / 3) * 100}%` }} /></div><small>{item.day}</small></div>)}</div>
                </div>
              </section>
            </div>

            <aside className="learning-side-column">
              <section className="dashboard-panel streak-panel"><h2>Learning Streak</h2><strong className="streak-count">🔥 7 Day Streak!</strong><div className="streak-days">{["M", "T", "W", "T", "F", "S", "S"].map((day, index) => <span className={index < 5 ? "done" : ""} key={`${day}-${index}`}>{index < 5 ? "✓" : day}</span>)}</div><p>Keep going! You&apos;re on a roll!</p></section>
              <section className="dashboard-panel recently-panel"><h2>Recently Watched</h2><a href="/courses/full-stack/learn"><strong>Lesson 04</strong><span>HTML Document Structure</span><small>Full Stack Web Development</small></a><a href="/courses/javascript/learn"><strong>Lesson 12</strong><span>Arrays &amp; Loops</span><small>JavaScript Masterclass</small></a></section>
              <section className="dashboard-panel goals-panel"><h2>Upcoming Learning Goals</h2><article><strong>Goal 1</strong><span>Complete HTML Fundamentals module</span><small>By Friday</small></article><article><strong>Goal 2</strong><span>Practice React Hooks exercise</span><small>By Sunday</small></article></section>
            </aside>
          </div>
        </div>

        <footer className="home-footer"><Brand /><span className="footer-credit">by Selva Infotech</span><nav aria-label="Footer navigation"><a href="/">Home</a><a href="/explore">Explore Courses</a><a href="/learning">My Learning</a><a href="/#about">About</a></nav><span>All rights reserved.</span></footer>
      </div>
    </main>
  );
}
