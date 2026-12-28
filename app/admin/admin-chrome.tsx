import type { ReactNode } from "react";

const items = [
  ["▦", "Dashboard", "/admin"], ["▤", "Courses", "/admin/courses"], ["⊕", "Add New Course", "/admin/courses/new"],
  ["◈", "Categories", "#categories"], ["♙", "Students", "#students"], ["▣", "Enrollments", "#enrollments"],
  ["₹", "Payments", "#payments"], ["♧", "Certificates", "#certificates"], ["☆", "Reviews", "#reviews"],
  ["▥", "Reports & Analytics", "#reports"], ["⚙", "Settings", "#settings"],
];

export function AdminChrome({ active, children }: { active: "Dashboard" | "Courses"; children: ReactNode }) {
  return <main className="admin-page admin-editor-page"><div className="admin-layout">
    <aside className="admin-sidebar"><a className="admin-brand" href="/"><span className="home-mark"><i /><b /></span><strong>Selva Learn</strong></a><nav aria-label="Admin navigation">{items.map(([icon, title, href]) => <a className={title === active ? "selected" : ""} href={href} key={title}><span>{icon}</span>{title}</a>)}</nav><a className="admin-logout" href="/login"><span>↪</span>Logout</a></aside>
    <section className="admin-main"><div className="admin-toolbar"><label className="admin-search"><span>⌕</span><input placeholder="Search admin, courses, students, invoices..." aria-label="Search admin dashboard" /></label><div className="admin-toolbar-right"><button className="admin-notification" aria-label="Notifications">♧<i /></button><span className="admin-role">♙ Admin</span><span className="admin-mini-avatar">AS</span><span className="admin-name">Amit Sharma<small>Administrator</small></span><button className="admin-toolbar-menu" aria-label="Admin menu">⌘</button></div></div>{children}</section>
  </div></main>;
}
