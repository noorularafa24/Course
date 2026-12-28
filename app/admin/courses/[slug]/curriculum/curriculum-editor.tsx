"use client";

import { useMemo, useState } from "react";
import type { CourseDetails } from "../../../../courses/course-data";
import { AdminChrome } from "../../../../admin/admin-chrome";

export function CurriculumEditor({ course }: { course: CourseDetails }) {
  const [openModule, setOpenModule] = useState(0);
  const [activeLesson, setActiveLesson] = useState(1);
  const [extraModuleCount, setExtraModuleCount] = useState(0);
  const [extraLessons, setExtraLessons] = useState<Record<number, string[]>>({});
  const [lessonTitle, setLessonTitle] = useState(course.modules[0]?.topics[1] ?? "Course Introduction");
  const [lessonDescription, setLessonDescription] = useState("Learn about key concepts, course structure, and the practical skills you will build in this lesson.");
  const [freePreview, setFreePreview] = useState(true);
  const [videoName, setVideoName] = useState("course_lesson_demo.mp4");
  const [notice, setNotice] = useState("");
  const modules = useMemo(() => [...course.modules, ...Array.from({ length: extraModuleCount }, (_, index) => ({ title: `New Module ${String(course.modules.length + index + 1).padStart(2, "0")}`, lessons: 0, duration: "0h 00m", topics: [] as string[] }))], [course.modules, extraModuleCount]);
  const currentModule = modules[openModule];
  const titles = [...(currentModule?.topics ?? []), ...(extraLessons[openModule] ?? [])];

  const selectLesson = (title: string, index: number) => {
    setActiveLesson(index);
    setLessonTitle(title);
    setLessonDescription(`Learn about ${title.toLowerCase()} with a focused explanation and practical examples from ${course.title}.`);
    setNotice("");
  };

  return <AdminChrome active="Courses"><div className="curriculum-editor-content">
    <div className="admin-breadcrumb"><a href="/admin/courses">Courses</a><span>›</span><a href={`/courses/${course.slug}`}>{course.title}</a><span>›</span><strong>Curriculum</strong></div>
    <div className="admin-page-heading"><div><h1>Manage Course Content</h1><p>Organize modules, add lessons, and upload course videos.</p></div></div>
    <section className="curriculum-course-summary"><div><strong>{course.title}</strong><span>{modules.length} Modules&nbsp; • &nbsp;{course.lessonCount} Lessons&nbsp; • &nbsp;{course.hours} Total Hours</span></div><button type="button" onClick={() => { setExtraModuleCount((count) => count + 1); setNotice("New module added to this preview."); }}>＋ Add New Module</button></section>

    <div className="curriculum-editor-grid">
      <section className="curriculum-module-list" aria-label="Course modules">
        {modules.map((module, moduleIndex) => {
          const moduleTitles = [...module.topics, ...(extraLessons[moduleIndex] ?? [])];
          return <article className={`editor-module ${openModule === moduleIndex ? "open" : ""}`} key={`${module.title}-${moduleIndex}`}>
            <button className="editor-module-heading" type="button" aria-expanded={openModule === moduleIndex} onClick={() => setOpenModule(openModule === moduleIndex ? -1 : moduleIndex)}><span className="editor-chevron">{openModule === moduleIndex ? "⌄" : "›"}</span><strong>Module {String(moduleIndex + 1).padStart(2, "0")} — {module.title}</strong><small>{module.lessons} lessons&nbsp; • &nbsp;{module.duration}</small>{openModule === moduleIndex && <span className="editor-module-actions"><i>✎ Edit Module</i><i>♲ Delete</i></span>}</button>
            {openModule === moduleIndex && <div className="editor-lesson-list">{moduleTitles.map((title, lessonIndex) => <button type="button" className={`editor-lesson ${activeLesson === lessonIndex && openModule === moduleIndex ? "active" : ""}`} key={`${title}-${lessonIndex}`} onClick={() => selectLesson(title, lessonIndex)}><span className="lesson-drag">⠿</span><span className="editor-lesson-copy"><strong>{lessonIndex + 1}. {title}</strong><small>◉ Video uploaded&nbsp; • &nbsp;⊙ Preview</small></span><span className="lesson-check">✓</span></button>)}<div className="editor-module-footer"><button type="button" onClick={() => setExtraLessons((items) => ({ ...items, [moduleIndex]: [...(items[moduleIndex] ?? []), `New Lesson ${(moduleTitles.length + 1).toString().padStart(2, "0")}`] }))}>＋ Add Lesson</button><button type="button" onClick={() => setNotice(`Module ${moduleIndex + 1} edit controls are ready.`)}>✎ Edit Module</button><button type="button" className="danger" onClick={() => setNotice("Module deletion is unavailable in this preview.")}>♲ Delete</button></div></div>}
          </article>;
        })}
      </section>

      <section className="lesson-editor-panel"><div className="lesson-editor-heading"><h2>Add / Edit Lesson</h2><span>Lesson Details: {activeLesson + 1}. {lessonTitle}</span></div>
        <label>Lesson Title<input value={lessonTitle} onChange={(event) => setLessonTitle(event.target.value)} /></label>
        <label>Lesson Description<textarea rows={3} value={lessonDescription} onChange={(event) => setLessonDescription(event.target.value)} /></label>
        <div className="lesson-editor-row"><label>Lesson Order<input type="number" min={1} value={activeLesson + 1} onChange={(event) => setActiveLesson(Math.max(0, Number(event.target.value) - 1))} /></label><label className="preview-toggle">Free Preview<input type="checkbox" checked={freePreview} onChange={(event) => setFreePreview(event.target.checked)} /><span /></label></div>

        <div className="video-upload-label">Video Upload Dropzone</div><div className="editor-video-preview"><a href={`/courses/${course.slug}/learn`} aria-label="Preview lesson video"><img src={course.image} alt="Course video preview" /><span>▶</span></a><strong>{videoName}</strong><small>16:45&nbsp; • &nbsp;MP4, MOV, WebM</small><div className="upload-complete">✓ Upload Complete <span>100%</span></div><div className="upload-meter"><span /></div><div className="video-file-actions"><label>Replace Video<input type="file" accept="video/*" onChange={(event) => { const file = event.target.files?.[0]; if (file) { setVideoName(file.name); setNotice("Video selected for upload. Connect storage to publish it."); } }} /></label><button type="button" onClick={() => { setVideoName("No video selected"); setNotice("Video removed from this preview."); }}>♲ Remove Video</button></div></div>

        <div className="resource-dropzone"><strong>＋ Upload PDF / Resources</strong><small>html_structure_cheat_sheet.pdf<br />exercise_02.zip</small><input aria-label="Upload lesson resources" type="file" multiple /></div>
        <button className="add-lesson-notes" type="button" onClick={() => setNotice("Lesson notes editor is ready to connect.")}>＋ Add Lesson Notes</button>
        {notice && <p className="course-create-notice" role="status">{notice}</p>}
        <div className="lesson-editor-actions"><a href="/admin/courses">Cancel</a><button type="button" className="button-publish" onClick={() => setNotice("Lesson changes saved in this preview.")}>Save Lesson</button></div>
      </section>
    </div>
    <div className="curriculum-footer-actions"><button type="button" onClick={() => setNotice("Course changes saved in this preview.")}>Save Changes</button><a href={`/courses/${course.slug}`}>Preview Course</a><button type="button" className="button-publish" onClick={() => setNotice("Publish is ready to connect to your course service.")}>Publish Course</button></div>
  </div></AdminChrome>;
}
