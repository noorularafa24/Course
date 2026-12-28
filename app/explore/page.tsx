"use client";

import { useMemo, useState } from "react";

const categories = ["All Courses", "Web Development", "Data Science", "Programming", "AI & ML", "Design", "Marketing"];

const courses = [
  { title: "HTML & CSS", category: "Web Development", level: "Beginner", instructor: "A. Sneha Patel", price: "₹1,999", image: "/course-html-css.png" },
  { title: "JavaScript Masterclass", category: "Web Development", level: "Intermediate", instructor: "R. Rohan Das", price: "₹3,499", image: "/course-javascript.png" },
  { title: "Python for Beginners", category: "Programming", level: "Beginner", instructor: "R. Rajesh Kumar", price: "₹2,999", image: "/course-python.png" },
  { title: "Frontend Development", category: "Web Development", level: "Intermediate", instructor: "P. Priya Nair", price: "₹5,999", image: "/course-frontend.png" },
  { title: "Backend Development", category: "Backend Development", level: "Advanced", instructor: "A. Arjun Menon", price: "₹6,499", image: "/course-backend.png" },
  { title: "Full Stack Web Development", category: "Full Stack", level: "Intermediate", instructor: "A. Smith Sharma", price: "₹12,999", image: "/course-fsd.png" },
  { title: "Data Science & Analytics", category: "Data Science", level: "Intermediate", instructor: "D. Ananya Rao", price: "₹6,999", image: "/course-data-science.png" },
  { title: "Artificial Intelligence", category: "AI & ML", level: "Advanced", instructor: "R. Vikram Sen", price: "₹14,999", image: "/course-ai-ml.png" },
  { title: "Frontend UI Design", category: "Design", level: "Beginner", instructor: "M. Meera Iyer", price: "₹2,499", image: "/course-frontend.png" },
  { title: "Modern Web Development", category: "Web Development", level: "Advanced", instructor: "K. Kiran Shah", price: "₹7,999", image: "/course-fsd.png" },
  { title: "JavaScript & DOM", category: "Programming", level: "Intermediate", instructor: "R. Rohan Das", price: "₹3,999", image: "/course-javascript.png" },
  { title: "Python Data Essentials", category: "Data Science", level: "Beginner", instructor: "R. Rajesh Kumar", price: "₹3,499", image: "/course-python.png" },
];

function Brand() {
  return <a className="home-brand" href="/" aria-label="Selva Learn home"><span className="home-mark"><i /><b /></span><span>Selva Learn</span></a>;
}

export default function ExplorePage() {
  const [category, setCategory] = useState("All Courses");
  const [level, setLevel] = useState("All Levels");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("Most Popular");
  const [page, setPage] = useState(1);
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const result = courses.filter((course) => {
      const matchesCategory = category === "All Courses" || course.category === category;
      const matchesLevel = level === "All Levels" || course.level === level;
      const matchesSearch = !query || `${course.title} ${course.category} ${course.instructor}`.toLowerCase().includes(query);
      return matchesCategory && matchesLevel && matchesSearch;
    });
    if (sort === "Price: Low to High") result.sort((a, b) => Number(a.price.replace(/\D/g, "")) - Number(b.price.replace(/\D/g, "")));
    if (sort === "Price: High to Low") result.sort((a, b) => Number(b.price.replace(/\D/g, "")) - Number(a.price.replace(/\D/g, "")));
    return result;
  }, [category, level, search, sort]);
  const pages = Math.max(1, Math.ceil(filtered.length / 6));
  const visible = filtered.slice((page - 1) * 6, page * 6);
  const chooseCategory = (value: string) => { setCategory(value); setPage(1); };

  return (
    <main className="home-page explore-page">
      <div className="site-shell">
<div className="explore-wrap">
          <div className="explore-breadcrumb"><a href="/">Home</a><span>›</span><strong>Explore Courses</strong></div>
          <section className="explore-intro"><h1>Explore All Courses</h1><p>Discover industry-ready courses across technology and business.</p></section>
          <label className="course-search"><span aria-hidden="true">⌕</span><input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search courses, topics, or skills..." aria-label="Search courses" />{search && <button type="button" onClick={() => setSearch("")} aria-label="Clear search">×</button>}</label>
          <div className="category-tabs" aria-label="Course categories">{categories.map((item) => <button className={category === item ? "active" : ""} type="button" key={item} onClick={() => chooseCategory(item)}>{item}</button>)}</div>
          <div className="explore-filters"><div className="filter-group"><label><span>Level:</span><select value={level} onChange={(event) => { setLevel(event.target.value); setPage(1); }}><option>All Levels</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label><select aria-label="Sort courses" className="mobile-sort" value={sort} onChange={(event) => setSort(event.target.value)}><option>Most Popular</option><option>Price: Low to High</option><option>Price: High to Low</option></select></div><label className="desktop-sort">Sort by: <select value={sort} onChange={(event) => setSort(event.target.value)}><option>Most Popular</option><option>Price: Low to High</option><option>Price: High to Low</option></select></label></div>

          {visible.length ? <div className="explore-grid">{visible.map((course) => { const destination = course.title.includes("Full Stack") || course.title.includes("Modern Web") ? "/courses/full-stack" : course.title.includes("HTML & CSS") ? "/courses/html-css" : course.title.includes("JavaScript") ? "/courses/javascript" : course.title.includes("Python") ? "/courses/python" : course.title.includes("Frontend") ? "/courses/frontend" : course.title.includes("Backend") ? "/courses/backend" : course.title.includes("Data Science") ? "/courses/data-science" : "/courses/ai-ml"; return <article className="explore-card" key={course.title}><div className="explore-cover" role="img" aria-label={`${course.title} course cover`}><img src={course.image} alt="" /><span>{course.category}</span><b>{course.level}</b></div><div className="explore-card-body"><h2>{course.title}</h2><div className="explore-card-meta"><span>♙ &nbsp;{course.instructor}</span><strong>{course.price}</strong></div><a href={destination}>View Course</a></div></article>; })}</div> : <div className="empty-courses"><strong>No courses found</strong><span>Try another search or adjust your filters.</span><button type="button" onClick={() => { setSearch(""); setLevel("All Levels"); chooseCategory("All Courses"); }}>Clear filters</button></div>}

          {visible.length > 0 && <nav className="pagination" aria-label="Course pages"><button type="button" className="page-number" disabled={page === 1} onClick={() => setPage(page - 1)} aria-label="Previous page">‹</button>{Array.from({ length: pages }, (_, index) => index + 1).map((number) => <button type="button" className={`page-number ${page === number ? "current" : ""}`} key={number} onClick={() => setPage(number)}>{number}</button>)}<button type="button" className="next-page" disabled={page === pages} onClick={() => setPage(page + 1)}>Next</button></nav>}
        </div>

        <footer className="home-footer"><Brand /><span className="footer-credit">by Selva Infotech</span><nav aria-label="Footer navigation"><a href="/">Home</a><a href="/explore">Explore Courses</a><a href="/learning">My Learning</a><a href="/#about">About</a></nav><span>All rights reserved.</span></footer>
      </div>
    </main>
  );
}
