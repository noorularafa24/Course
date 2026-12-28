"use client";

import { useMemo, useState } from "react";
import { courseCatalog } from "../../courses/course-data";

const studentCounts: Record<string, number> = {
  "html-css": 380, javascript: 420, python: 480, frontend: 390,
  backend: 240, "full-stack": 620, "data-science": 180, "ai-ml": 330,
};
const draftCourses = new Set(["backend"]);
const pageSize = 6;

const adminItems = [
  ["▦", "Dashboard", "/admin"], ["▤", "Courses", "/admin/courses"], ["⊕", "Add New Course", "#add-course"],
  ["◈", "Categories", "#categories"], ["♙", "Students", "#students"], ["▣", "Enrollments", "#enrollments"],
  ["₹", "Payments", "#payments"], ["♧", "Certificates", "#certificates"], ["☆", "Reviews", "#reviews"],
  ["▥", "Reports & Analytics", "#reports"], ["⚙", "Settings", "#settings"],
];

export default function ManageCoursesPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [status, setStatus] = useState("Any status");
  const [sort, setSort] = useState("Newest");
  const [page, setPage] = useState(1);
  const [notice, setNotice] = useState("");
  const categories = [...new Set(courseCatalog.map((course) => course.category))];

  const filteredCourses = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const rows = courseCatalog.filter((course) => {
      const matchesQuery = !normalizedQuery || [course.title, course.category, course.instructor].some((value) => value.toLowerCase().includes(normalizedQuery));
      const courseStatus = draftCourses.has(course.slug) ? "Draft" : "Published";
      return matchesQuery && (category === "All Categories" || course.category === category) && (status === "Any status" || courseStatus === status);
    });
    if (sort === "A to Z") rows.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "Z to A") rows.sort((a, b) => b.title.localeCompare(a.title));
    if (sort === "Most Students") rows.sort((a, b) => (studentCounts[b.slug] ?? 0) - (studentCounts[a.slug] ?? 0));
    return rows;
  }, [query, category, status, sort]);

  const pageCount = Math.max(1, Math.ceil(filteredCourses.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const visibleCourses = filteredCourses.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const changeFilter = (change: () => void) => { change(); setPage(1); };

  return (
    <main className="admin-page manage-courses-page">
      <div className="admin-layout">
        <aside className="admin-sidebar">
          <a className="admin-brand" href="/"><span className="home-mark"><i /><b /></span><strong>Selva Learn</strong></a>
          <nav aria-label="Admin navigation">{adminItems.map(([icon, title, href]) => <a className={title === "Courses" ? "selected" : ""} href={href} key={title}><span>{icon}</span>{title}</a>)}</nav>
          <a className="admin-logout" href="/login"><span>↪</span>Logout</a>
        </aside>

        <section className="admin-main">
          <div className="admin-toolbar"><label className="admin-search"><span>⌕</span><input placeholder="Search admin, courses, students, invoices..." aria-label="Search admin dashboard" /></label><div className="admin-toolbar-right"><button className="admin-notification" aria-label="Notifications">♧<i /></button><span className="admin-role">♙ Admin</span><span className="admin-mini-avatar">AS</span><span className="admin-name">Amit Sharma<small>Administrator</small></span><button className="admin-toolbar-menu" aria-label="Admin menu">⌘</button></div></div>

          <div className="manage-courses-content">
            <div className="admin-page-heading"><div><h1>Manage Courses</h1><p>Create, edit, and organize all learning programs.</p></div><a className="admin-add-course" id="add-course" href="/admin/courses/new">＋ Add New Course</a></div>

            <section className="course-filter-panel" aria-label="Filter courses">
              <label className="course-filter-search"><span>⌕</span><input value={query} onChange={(event) => changeFilter(() => setQuery(event.target.value))} placeholder="Search courses by name, instructor, ID..." /></label>
              <label><span>Category</span><select value={category} onChange={(event) => changeFilter(() => setCategory(event.target.value))}><option>All Categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
              <label><span>Status</span><select value={status} onChange={(event) => changeFilter(() => setStatus(event.target.value))}><option>Any status</option><option>Published</option><option>Draft</option></select></label>
              <label><span>Sort by</span><select value={sort} onChange={(event) => changeFilter(() => setSort(event.target.value))}><option>Newest</option><option>A to Z</option><option>Z to A</option><option>Most Students</option></select></label>
              <div className="course-filter-chips"><button className={status === "Any status" ? "active" : ""} onClick={() => changeFilter(() => setStatus("Any status"))}>All ({courseCatalog.length})</button><button className={status === "Published" ? "active" : ""} onClick={() => changeFilter(() => setStatus("Published"))}>Published ({courseCatalog.length - draftCourses.size})</button><button className={status === "Draft" ? "active" : ""} onClick={() => changeFilter(() => setStatus("Draft"))}>Draft ({draftCourses.size})</button><button className="clear-filter" onClick={() => { setQuery(""); setCategory("All Categories"); setStatus("Any status"); setSort("Newest"); setPage(1); }}>Clear filters</button></div>
            </section>

            {notice && <p className="course-admin-notice" role="status">{notice}</p>}
            <section className="course-table-panel" aria-label="Course list">
              <div className="course-table-scroll"><table className="course-table"><thead><tr><th>Course</th><th>Category</th><th>Instructor</th><th>Students</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead><tbody>
                {visibleCourses.map((course) => {
                  const isDraft = draftCourses.has(course.slug);
                  return <tr key={course.slug}><td><div className="course-table-name"><img src={course.image} alt="" /><strong>{course.title}</strong></div></td><td>{course.category}</td><td>{course.instructor}</td><td>{studentCounts[course.slug] ?? 0}</td><td>{course.price}</td><td><span className={`course-status ${isDraft ? "draft" : "published"}`}>{isDraft ? "Draft" : "Published"}</span></td><td><div className="course-row-actions"><a href={`/courses/${course.slug}`} aria-label={`View ${course.title}`} title="View">⌕</a><a href={`/admin/courses/${course.slug}/curriculum`} aria-label={`Edit ${course.title}`} title="Edit">✎</a><button type="button" aria-label={`Delete ${course.title}`} title="Delete" onClick={() => setNotice(`Delete ${course.title} after a course management backend is connected.`)}>♲</button></div></td></tr>;
                })}
                {visibleCourses.length === 0 && <tr><td className="course-empty-state" colSpan={7}>No courses match these filters.</td></tr>}
              </tbody></table></div>
              <div className="course-table-footer"><span>Showing {filteredCourses.length ? (currentPage - 1) * pageSize + 1 : 0}–{Math.min(currentPage * pageSize, filteredCourses.length)} of {filteredCourses.length} courses</span><div className="course-pagination"><button disabled={currentPage === 1} onClick={() => setPage((value) => Math.max(1, value - 1))}>‹</button>{Array.from({ length: pageCount }, (_, index) => <button className={currentPage === index + 1 ? "active" : ""} key={index + 1} onClick={() => setPage(index + 1)}>{index + 1}</button>)}<button disabled={currentPage === pageCount} onClick={() => setPage((value) => Math.min(pageCount, value + 1))}>Next</button></div></div>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}
