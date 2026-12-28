"use client";

import { useState } from "react";
import type { CourseDetails } from "../course-data";

function Brand() {
  return <a className="home-brand" href="/" aria-label="Selva Learn home"><span className="home-mark"><i /><b /></span><span>Selva Learn</span></a>;
}

export function CourseDetail({ course }: { course: CourseDetails }) {
  const [openModules, setOpenModules] = useState<number[]>([0]);
  const toggleModule = (index: number) => setOpenModules((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);

  return (
    <main className="home-page course-detail-page">
      <div className="site-shell">
<div className="course-detail-wrap">
          <div className="explore-breadcrumb"><a href="/">Home</a><span>›</span><a href="/explore">Explore Courses</a><span>›</span><strong>{course.title}</strong></div>
          <section className="detail-hero"><div className="detail-hero-copy"><span className="detail-eyebrow">CAREER PATH · {course.category.toUpperCase()}</span><h1>{course.title}</h1><p>{course.description}</p><div className="detail-tags"><span>{course.level === "Beginner" ? "Beginner Friendly" : "Career Skills"}</span><span>{course.level}</span><small>{course.hours} Hours</small><i>•</i><small>{course.lessonCount} Lessons</small><i>•</i><small>Certificate Included</small></div><div className="detail-rating"><span>★★★★★</span> 4.9 ({course.reviews} reviews) <i>·</i> Instructor: {course.instructor} <i>·</i> Self-paced</div></div><aside className="detail-price"><strong>{course.price}</strong><span className="old-price">{course.oldPrice}</span><a href={`/checkout?course=${course.slug}`}>Enroll Now</a><small>30-Day Money-Back Guarantee</small><small>Lifetime Access</small></aside></section>

          <div className="detail-layout"><div className="detail-main">
            <section className="detail-section"><h2>What You Will Learn</h2><div className="learning-points">{course.outcomes.map((outcome) => <div key={outcome}><span>✓</span>{outcome}</div>)}</div></section>
            <section className="detail-section requirements-section"><h2>Course Requirements</h2><ul>{course.requirements.map((requirement) => <li key={requirement}>{requirement}</li>)}</ul></section>
            <section className="detail-section skills-section"><h2>Skills Covered</h2><div className="skill-tags">{course.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></section>
            <section className="detail-section curriculum-section" id="course-curriculum"><h2>Course Curriculum</h2><div className="module-list">{course.modules.map((module, index) => { const isOpen = openModules.includes(index); return <article className={`curriculum-module ${isOpen ? "expanded" : ""}`} key={module.title}><button type="button" className="curriculum-toggle" onClick={() => toggleModule(index)} aria-expanded={isOpen}><strong>Module {String(index + 1).padStart(2, "0")} — {module.title}</strong><span>{module.lessons} lessons<i> · </i>{module.duration}<i className="module-caret">{isOpen ? "⌃" : "⌄"}</i></span></button>{isOpen && <ul className="module-lessons">{module.topics.map((topic, topicIndex) => <li key={topic}><span>▷</span>{topic}{index === 0 && topicIndex === 0 && <small>Preview available</small>}</li>)}</ul>}</article>; })}</div></section>
          </div><aside className="detail-includes"><h2>This Course Includes</h2><ul>{course.includes.map((item, index) => <li key={item}><span>{["◷", "▤", "⌘", "♧", "◷", "☏"][index % 6]}</span>{item}</li>)}</ul><a href={`/checkout?course=${course.slug}`}>Enroll Now</a></aside></div>
          <section className="detail-enrollment" id="enroll"><div><h2>Ready to take your next step?</h2><p>Start learning at your own pace with Selva Learn.</p></div><a href="#course-curriculum">View Curriculum</a></section>
        </div>
        <footer className="home-footer"><Brand /><span className="footer-credit">by Selva Infotech</span><nav aria-label="Footer navigation"><a href="/">Home</a><a href="/explore">Explore Courses</a><a href="/learning">My Learning</a><a href="/#about">About</a></nav><span>All rights reserved.</span></footer>
      </div>
    </main>
  );
}
