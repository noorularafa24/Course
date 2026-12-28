const benefits = [
  { icon: "▤", title: "Industry-Led Curriculum", text: "Syllabi built for real-world development" },
  { icon: "♧", title: "1-on-1 Mentorship", text: "Learn with a dedicated mentor" },
  { icon: "♙", title: "Verified Certification", text: "Certified and recognized credentials" },
  { icon: "◷", title: "Lifetime Access", text: "Your lessons, always within reach" },
];

const courses = [
  { title: "Full Stack Development", author: "A. Smith Sharma", lessons: "126 hrs", price: "₹4,999", image: "/course-fsd.png" },
  { title: "Python Programming", author: "R. Rajesh Kumar", lessons: "82 hrs", price: "₹3,999", image: "/course-python.png" },
  { title: "Data Science", author: "D. R. Ananya Rao", lessons: "96 hrs", price: "₹6,999", image: "/course-data-science.png" },
  { title: "Artificial Intelligence", author: "R. Vikram Sen", lessons: "114 hrs", price: "₹14,999", image: "/course-ai-ml.png" },
];

function Brand() {
  return <a className="home-brand" href="#home" aria-label="Selva Learn home"><span className="home-mark"><i /><b /></span><span>Selva Learn</span></a>;
}

export default function Home() {
  return (
    <main className="home-page" id="home">
      <div className="site-shell">
<section className="home-hero">
          <div className="hero-copy"><p className="hero-eyebrow">LEARN AT YOUR PACE · GROW FOR LIFE</p><h1>Learn Today.<br />Build Tomorrow.</h1><p className="hero-description">Upgrade your skills with industry-focused courses designed for your future.</p><div className="hero-actions"><a className="button-primary" href="#courses">Explore Courses</a><a className="button-secondary" href="#about">Start Learning</a></div></div>
          <img className="hero-art" src="/hero-Photoroom.png" alt="Illustration of code, learning materials and digital tools" />
        </section>

        <section className="benefits-section" id="about"><h2>Why Learn With Selva?</h2><div className="benefits-grid">{benefits.map((benefit) => <article className="benefit-card" key={benefit.title}><span className="benefit-icon">{benefit.icon}</span><div><h3>{benefit.title}</h3><p>{benefit.text}</p></div></article>)}</div></section>

        <section className="courses-section" id="courses"><div className="section-heading"><h2>Popular Courses</h2><a href="/explore">View All <span>→</span></a></div><div className="courses-grid">{courses.map((course) => <article className="course-card" key={course.title}><div className="course-cover" role="img" aria-label={`${course.title} course cover`}><img src={course.image} alt="" /></div><div className="course-card-body"><div className="course-title-row"><h3>{course.title}</h3><span className="rating">★ 4.9</span></div><div className="course-meta"><span>♙ {course.author}</span><span>{course.price}</span></div><div className="course-card-bottom"><span>{course.lessons}</span><a href={course.title.startsWith("Full Stack") ? "/courses/full-stack" : course.title.startsWith("Python") ? "/courses/python" : course.title.startsWith("Data") ? "/courses/data-science" : "/courses/ai-ml"}>View Course</a></div></div></article>)}</div></section>

        <section className="student-quote" id="students"><div className="student-avatar">S</div><strong>What Our<br />Students Say</strong><p>“We&apos;ve studied you as an opportunity to transcribe insights into growth courses, which perfectly customizable by aspiring people to be Selva&apos;s individuals.”</p><span className="quote-arrow">›</span></section>

        <footer className="home-footer"><Brand /><nav aria-label="Footer navigation"><a href="#home">Home</a><a href="/explore">Explore Courses</a><a href="/learning">My Learning</a><a href="#about">About</a></nav><span>All rights reserved.</span></footer>
      </div>
    </main>
  );
}
