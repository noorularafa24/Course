"use client";

import { useState } from "react";
import { AdminChrome } from "../../admin-chrome";

export default function CreateCoursePage() {
  const [cover, setCover] = useState("/course-fsd.png");
  const [notice, setNotice] = useState("");

  const announce = (action: string) => setNotice(`${action} preview ready. Connect a course service to save this form.`);

  return <AdminChrome active="Courses"><div className="course-create-content">
    <div className="admin-breadcrumb"><a href="/admin/courses">Courses</a><span>›</span><strong>Create New Course</strong></div>
    <div className="admin-page-heading"><div><h1>Create New Course</h1><p>Fill in the details to create a new online course program on Selva Learn.</p></div></div>

    <form className="course-create-form" onSubmit={(event) => { event.preventDefault(); announce("Publish"); }}>
      <div className="create-top-grid">
        <section className="create-section"><h2>SECTION 1 — BASIC INFORMATION</h2>
          <label>Course Title<input defaultValue="Full Stack Web Development" /></label>
          <label>Short Description<input defaultValue="Master frontend, backend, databases, and deployment." /></label>
          <label>Full Course Description<div className="editor-toolbar"><button type="button"><b>B</b></button><button type="button"><i>I</i></button><button type="button">U</button><span /> <button type="button">≡</button><button type="button">↗</button><button type="button">Link</button><small>G</small></div><textarea defaultValue="Master frontend, backend, databases, and deployment. Build real-world full-stack applications with modern tools and guided projects." rows={4} /></label>
          <div className="create-field-grid"><label>Course Category<select defaultValue="Web Development"><option>Web Development</option><option>Programming</option><option>Data Science</option><option>AI &amp; ML</option></select></label><label>Skill Level<select defaultValue="Intermediate"><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label><label>Course Language<select defaultValue="English"><option>English</option><option>Tamil</option><option>Hindi</option></select></label><label>Instructor Name<select defaultValue="Amit Sharma"><option>Amit Sharma</option><option>Arjun Sharma</option><option>Sneha Patel</option></select></label><label>Course Duration (Hours)<input type="number" defaultValue={120} /></label><label>Total Lessons<input type="number" defaultValue={72} /></label></div>
        </section>

        <div className="create-side-sections">
          <section className="create-section cover-section"><h2>SECTION 2 — COURSE COVER IMAGE</h2><label className="cover-drop"><img src={cover} alt="Course cover preview" /><span>Upload Cover Image<input id="course-cover-upload" type="file" accept="image/*" onChange={(event) => { const file = event.target.files?.[0]; if (file) setCover(URL.createObjectURL(file)); }} /></span></label><div className="cover-actions"><button type="button" onClick={() => document.getElementById("course-cover-upload")?.click()}>Replace Image</button><button type="button" className="danger" onClick={() => setCover("/course-fsd.png")}>Remove image</button></div><small>Recommended: 16:9 ratio (1200×675px), max 5MB.<br />Formats: JPG, PNG, JPEG.</small></section>

          <section className="create-section pricing-section"><h2>SECTION 3 — PRICING &amp; ACCESS</h2><div className="create-field-grid"><label>Course Price (INR)<input defaultValue="₹18,999" /></label><label>Discounted Price (INR)<input defaultValue="₹12,999" /></label><label className="create-wide">Course Access Duration<select defaultValue="Lifetime Access"><option>Lifetime Access</option><option>12 Months</option><option>6 Months</option></select></label></div><label className="admin-toggle-row"><input type="checkbox" defaultChecked /><span>Lifetime Access: Enabled</span></label><label className="admin-toggle-row"><input type="checkbox" /><span>Free Course: Disabled</span></label></section>
        </div>

        <section className="create-section create-details-section"><h2>SECTION 4 — COURSE DETAILS</h2><label>What Students Will Learn<textarea defaultValue={"Build responsive UI with HTML/CSS/JS\nMaster React & State Management\nCreate REST APIs with Node.js & Express\nDeploy apps to AWS/Vercel"} rows={3} /></label><label>Course Requirements<input defaultValue="Basic computer literacy, code editor installed, internet connection" /></label><label>Skills Covered / Tags<div className="tag-editor"><span>HTML5</span><span>CSS3</span><span>JavaScript ES6</span><span>React</span><span>Node.js</span><span>Express</span><span>MongoDB</span><span>REST APIs</span><button type="button">＋ Add skill</button></div></label></section>
      </div>

      {notice && <p className="course-create-notice" role="status">{notice}</p>}
      <div className="course-create-actions"><button type="button" className="button-muted" onClick={() => announce("Draft")}>Save as Draft</button><button type="button" className="button-outline" onClick={() => announce("Course preview")}>Preview Course</button><button type="submit" className="button-publish">Publish Course</button></div>
    </form>
  </div></AdminChrome>;
}
