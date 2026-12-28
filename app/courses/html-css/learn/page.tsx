"use client";

import { useEffect, useRef, useState } from "react";
import type { CourseDetails } from "../../course-data";
import { getCourse } from "../../course-data";

const htmlCssLessons = [
  {
    title: "Introduction to HTML",
    duration: "12 min",
    module: 0,
    description: "Start with the building blocks of the web. Learn what HTML is, how a document is structured, and how to run your first page.",
  },
  {
    title: "HTML Style Attribute",
    duration: "9 min",
    module: 0,
    description: "Add inline styles to HTML elements and see how the style attribute changes the way your page looks.",
  },
  {
    title: "CSS Introduction and Syntax",
    duration: "14 min",
    module: 1,
    description: "Meet CSS, understand its rule syntax, and connect stylesheets to the elements in your HTML document.",
  },
  {
    title: "CSS Selectors and Types",
    duration: "16 min",
    module: 1,
    description: "Learn how element, class, and ID selectors target content, and when to use each selector type.",
  },
  {
    title: "CSS Comments, Colors, Width and Height",
    duration: "18 min",
    module: 1,
    description: "Use comments and color values, then control the dimensions of your elements with width and height.",
  },
];

const modules = ["HTML Fundamentals", "CSS Fundamentals"];
const formatTime = (time: number) => {
  if (!Number.isFinite(time)) return "0:00";
  return `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, "0")}`;
};

export function LearnPage({ course }: { course: CourseDetails }) {
  const courseModules = course.modules.map((item) => item.title);
  const topics = course.modules.flatMap((item) => item.topics);
  const lessons = course.slug === "html-css" ? htmlCssLessons : htmlCssLessons.map((lesson, index) => ({ ...lesson, title: topics[index] ?? lesson.title, module: course.slug === "full-stack" ? (index < 2 ? 0 : 1) : Math.min(index, courseModules.length - 1) }));
  const lessonModules = course.slug === "html-css" ? ["HTML Fundamentals", "CSS Fundamentals"] : courseModules;
  const [active, setActive] = useState(course.slug === "full-stack" ? 3 : 0);
  const [completed, setCompleted] = useState<number[]>([]);
  const [expanded, setExpanded] = useState(() => course.slug === "full-stack" ? [false, true, false, false, false] : [true, true, false, false, false]);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [speed, setSpeed] = useState(1);
  const [muted, setMuted] = useState(false);
  const [streamUrl, setStreamUrl] = useState<string | null>(null);
  const [streamError, setStreamError] = useState(false);
  const [playbackRequest, setPlaybackRequest] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const lesson = lessons[active];

  useEffect(() => {
    let cancelled = false;
    setStreamUrl(null);
    setStreamError(false);
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setSpeed(1);
    setVolume(0.8);
    setMuted(false);
    if (videoRef.current) {
      videoRef.current.volume = 0.8;
      videoRef.current.playbackRate = 1;
    }
    void fetch("/api/course-video", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ course: course.slug, lesson: active }),
      cache: "no-store",
    })
      .then(async (response) => {
        if (!response.ok) throw new Error("Playback session request failed");
        return response.json() as Promise<{ src: string }>;
      })
      .then(({ src }) => { if (!cancelled) setStreamUrl(src); })
      .catch(() => { if (!cancelled) setStreamError(true); });
    return () => { cancelled = true; };
  }, [active, course.slug, playbackRequest]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
  };

  const goToLesson = (index: number) => {
    if (index < 0 || index >= lessons.length) return;
    setActive(index);
  };

  const markCompleted = () => {
    setCompleted((current) => current.includes(active) ? current : [...current, active]);
  };

  return (
    <main className="learn-shell">
<div className="learn-content" id="learning">
        <section className="lesson-column">
          <div className="explore-breadcrumb"><a href="/">My Learning</a><span>›</span><a href={`/courses/${course.slug}`}>{course.title}</a><span>›</span><strong>{lesson.title}</strong></div>
          <div className="learn-course-heading"><h1>{course.title}</h1><p>Instructor: {course.instructor}</p></div>
          <div className="player-frame" onContextMenu={(event) => event.preventDefault()}>
            <video
              key={active}
              ref={videoRef}
              className="lesson-video"
              src={streamUrl ?? undefined}
              title={`${lesson.title} video lesson`}
              playsInline
              preload="metadata"
              controls={false}
              controlsList="nodownload noremoteplayback"
              disableRemotePlayback
              disablePictureInPicture
              onContextMenu={(event) => event.preventDefault()}
              onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
              onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => setCompleted((items) => items.includes(active) ? items : [...items, active])}
              onVolumeChange={(event) => { setVolume(event.currentTarget.volume); setMuted(event.currentTarget.muted); }}
              onError={() => setStreamError(true)}
              onClick={togglePlayback}
            />
            {!playing && currentTime === 0 && <div className="lesson-preview" aria-hidden="true"><div className="preview-window"><span className="preview-dots">● ● ●</span><pre>{`&lt;!DOCTYPE html&gt;\n&lt;html&gt;\n  &lt;body&gt;\n    &lt;h1&gt;Hello World&lt;/h1&gt;\n    &lt;p&gt;Build something great.&lt;/p&gt;\n  &lt;/body&gt;\n&lt;/html&gt;`}</pre></div></div>}
            {!streamUrl && <div className="player-status">{streamError ? <><span>Playback couldn’t start.</span><button type="button" onClick={() => setPlaybackRequest((value) => value + 1)}>Try again</button></> : <span>Preparing secure playback…</span>}</div>}
            {streamUrl && !playing && <button className="big-play" type="button" onClick={togglePlayback} aria-label="Play lesson"><span>▶</span></button>}
            <div className="player-topline"><span className="player-course-tag">SELVA <i>LEARN</i></span><span className="player-lock"><span>●</span> COURSE VIDEO</span></div>
            <div className="player-controls" onClick={(event) => event.stopPropagation()}>
              <input className="seek-bar" aria-label="Seek video" type="range" min="0" max={duration || 100} step="0.1" value={currentTime} style={{ "--seek-progress": `${duration ? (currentTime / duration) * 100 : 0}%` } as React.CSSProperties} onChange={(event) => { if (videoRef.current) videoRef.current.currentTime = Number(event.target.value); }} />
              <div className="control-row">
                <div className="control-group">
                  <button className="control-button primary-control" onClick={togglePlayback} aria-label={playing ? "Pause" : "Play"}>{playing ? "Ⅱ" : "▶"}</button>
                  <button className="control-button skip-control" onClick={() => { if (videoRef.current) videoRef.current.currentTime = Math.max(0, currentTime - 10); }} aria-label="Back 10 seconds">↶<small>10</small></button>
                  <button className="control-button skip-control" onClick={() => { if (videoRef.current) videoRef.current.currentTime = Math.min(duration, currentTime + 10); }} aria-label="Forward 10 seconds">↷<small>10</small></button>
                  <span className="time-readout">{formatTime(currentTime)} <i>/</i> {formatTime(duration)}</span>
                </div>
                <div className="control-group">
                  <button className="control-button speed-control" onClick={() => { const next = speed >= 2 ? 0.75 : speed + 0.25; setSpeed(next); if (videoRef.current) videoRef.current.playbackRate = next; }} aria-label={`Playback speed ${speed} times`}>{speed}×</button>
                  <button className="control-button volume-control" onClick={() => { if (videoRef.current) videoRef.current.muted = !videoRef.current.muted; }} aria-label={muted ? "Unmute" : "Mute"}>{muted || volume === 0 ? "♩̸" : "◖"}</button>
                  <input aria-label="Volume" className="volume-slider" type="range" min="0" max="1" step="0.05" value={muted ? 0 : volume} onChange={(event) => { if (videoRef.current) { videoRef.current.volume = Number(event.target.value); videoRef.current.muted = false; } }} />
                  <button className="control-button fullscreen-control" onClick={() => { const frame = videoRef.current?.parentElement; if (!document.fullscreenElement) void frame?.requestFullscreen(); else void document.exitFullscreen(); }} aria-label="Toggle fullscreen">⛶</button>
                </div>
              </div>
            </div>
          </div>

          <div className="lesson-heading-row"><div><div className="lesson-kicker">MODULE {lesson.module + 1} <span>·</span> {lessonModules[lesson.module].toUpperCase()}</div><h2>Lesson {String(active + 1).padStart(2, "0")}: {lesson.title}</h2></div><span className="duration-pill"><span>◷</span> {lesson.duration}</span></div>
          <p className="lesson-description">{lesson.description}</p>
          <div className="lesson-actions">
            <button className="outline-button" onClick={() => goToLesson(active - 1)} disabled={active === 0}>← <span>Previous lesson</span></button>
            <button className="complete-button" onClick={() => { markCompleted(); goToLesson(Math.min(active + 1, lessons.length - 1)); }}>{completed.includes(active) ? "✓ Completed" : "✓ Mark as complete"}</button>
            <button className="next-button" onClick={() => { markCompleted(); goToLesson(active + 1); }} disabled={active === lessons.length - 1}><span>Next lesson</span> →</button>
          </div>
          <div className="lesson-tabs" role="tablist" aria-label="Lesson information"><button className="active" role="tab" aria-selected="true">Overview</button><button role="tab" aria-selected="false">Notes <span>(3)</span></button><button role="tab" aria-selected="false">Resources <span>(2)</span></button><button role="tab" aria-selected="false">Discussion <span>(18)</span></button></div>
          <div className="lesson-resources"><p>▪ PDF: {lesson.title} Cheat Sheet</p><p>▪ Code: exercise-04.html</p></div>
        </section>

        <aside className="course-sidebar">
          <div className="sidebar-header"><div><div className="sidebar-kicker">YOUR CURRICULUM</div><h2>Course content</h2></div><span className="completion-count">{completed.length}<i> / 5</i></span></div>
          <div className="course-progress"><div className="progress-label"><span>COURSE PROGRESS</span><strong>{Math.round((completed.length / lessons.length) * 100)}%</strong></div><div className="progress-track"><span style={{ width: `${(completed.length / lessons.length) * 100}%` }} /></div></div>
          <div className="module-list">
            {lessonModules.map((moduleName, moduleIndex) => {
              const moduleLessons = lessons.map((item, index) => ({ ...item, index })).filter((item) => item.module === moduleIndex);
              const moduleCompleted = moduleLessons.filter((item) => completed.includes(item.index)).length;
              return <div className="module" key={moduleName}>
                <button className="module-header" onClick={() => setExpanded((value) => value.map((isOpen, index) => index === moduleIndex ? !isOpen : isOpen))} aria-expanded={expanded[moduleIndex]}>
                  <span className={`module-icon module-icon-${moduleIndex}`}>{moduleIndex === 0 ? "‹›" : "#"}</span>
                  <span className="module-title-wrap"><strong>{moduleIndex + 1 < 10 ? `0${moduleIndex + 1}` : moduleIndex + 1} <i>·</i> {moduleName}</strong><small>{moduleLessons.length} lessons <i>·</i> {moduleCompleted}/{moduleLessons.length} complete</small></span>
                  <span className={`module-chevron ${expanded[moduleIndex] ? "open" : ""}`}>⌄</span>
                </button>
                {expanded[moduleIndex] && <div className="lesson-list">{moduleLessons.map((item, moduleLessonIndex) => {
                  const isActive = item.index === active;
                  const isCompleted = completed.includes(item.index);
                  return <button className={`sidebar-lesson ${isActive ? "active" : ""}`} key={item.title} onClick={() => goToLesson(item.index)}>
                    <span className={`lesson-status ${isCompleted ? "done" : ""}`}>{isCompleted ? "✓" : <span className="lesson-number">{String(moduleLessonIndex + 1).padStart(2, "0")}</span>}</span>
                    <span className="sidebar-lesson-copy"><strong>{item.title}</strong><small><span className="mini-play">{isActive ? "▶" : "◷"}</span> {item.duration}</small></span>
                    {isActive && <span className="now-playing"><i /> NOW PLAYING</span>}
                    {isCompleted && !isActive && <span className="completed-label">DONE</span>}
                  </button>;
                })}</div>}
              </div>;
            })}
          </div>
          <div className="sidebar-footer"><div className="footer-badge">✦</div><div><strong>Need a little help?</strong><span>We’re here to support your journey.</span></div><button aria-label="Get help">↗</button></div>
        </aside>
      </div>
      <footer className="home-footer learn-site-footer"><a className="home-brand" href="/"><span className="home-mark"><i /><b /></span><span>Selva Learn</span></a><span className="footer-credit">by Selva Infotech</span><nav aria-label="Footer navigation"><a href="/">Home</a><a href="/explore">Explore Courses</a><a href="/learning">My Learning</a><a href="/#about">About</a></nav><span>All rights reserved.</span></footer>
    </main>
  );
}

export default function HtmlCssLearnPage() {
  const course = getCourse("html-css");
  return course ? <LearnPage course={course} /> : null;
}
