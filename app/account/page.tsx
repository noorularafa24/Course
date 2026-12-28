"use client";

import { useState } from "react";

const initialProfile = {
  fullName: "Rahul Verma",
  email: "rahul.verma@example.com",
  phone: "+91 98765 43210",
  location: "Bengaluru, India",
  bio: "Frontend enthusiast and aspiring Full Stack Developer. Passionate about modern web technologies and building scalable applications.",
  interests: "React, Node.js, Python, JavaScript, CSS Grid, UI Design, APIs",
};

export default function AccountPage() {
  const [profile, setProfile] = useState(initialProfile);
  const [editing, setEditing] = useState(false);
  const [notice, setNotice] = useState("");

  const update = (field: keyof typeof initialProfile, value: string) => {
    setProfile((current) => ({ ...current, [field]: value }));
    setNotice("");
  };

  const saveProfile = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setEditing(false);
    setNotice("Profile information saved.");
  };

  return (
    <main className="home-page account-page">
      <div className="site-shell">
<div className="account-wrap">
          <div className="account-breadcrumb"><a href="/">Home</a><span>›</span><a href="/account">Profile</a><span>›</span><strong>My Account</strong></div>
          <section className="account-profile-card">
            <div className="account-avatar" aria-hidden="true"><span>R</span></div>
            <div className="account-profile-copy"><h1>{profile.fullName}</h1><p>{profile.email}</p><span>Member since Jan 2025</span></div>
            <button className="edit-profile-button" type="button" onClick={() => { setEditing((value) => !value); setNotice(""); }}>{editing ? "Cancel" : "✎ Edit Profile"}</button>
          </section>

          <div className="account-stat-row" aria-label="Account learning summary">
            <article><span>Enrolled Courses</span><strong>4</strong></article>
            <article><span>Completed Courses</span><strong>2</strong></article>
            <article><span>Learning Hours</span><strong>48.5 hrs</strong></article>
            <article><span>Certificates</span><strong>2</strong></article>
          </div>

          <div className="account-layout">
            <aside className="account-sidebar" aria-label="Account navigation">
              <a className="current" href="#personal-info"><span>♙</span>Personal Information</a>
              <a href="/learning"><span>▤</span>My Learning</a>
              <a href="#certificates"><span>♧</span>Certificates</a>
              <a href="#achievements"><span>♕</span>Achievements</a>
              <a href="#account-settings"><span>⚙</span>Account Settings</a>
            </aside>

            <div className="account-content">
              <form className="account-info-card" id="personal-info" onSubmit={saveProfile}>
                <div className="account-card-heading"><h2>Personal Information</h2>{editing && <button type="submit">Save Changes</button>}</div>
                <div className="account-field-grid">
                  <label>Full Name<input value={profile.fullName} readOnly={!editing} onChange={(event) => update("fullName", event.target.value)} /></label>
                  <label>Email<input type="email" value={profile.email} readOnly={!editing} onChange={(event) => update("email", event.target.value)} /></label>
                  <label>Phone Number<input value={profile.phone} readOnly={!editing} onChange={(event) => update("phone", event.target.value)} /></label>
                  <label>Location<input value={profile.location} readOnly={!editing} onChange={(event) => update("location", event.target.value)} /></label>
                  <label className="account-field-wide">Bio<textarea value={profile.bio} readOnly={!editing} rows={2} onChange={(event) => update("bio", event.target.value)} /></label>
                  <label className="account-field-wide">Skills of Interest<input value={profile.interests} readOnly={!editing} onChange={(event) => update("interests", event.target.value)} /></label>
                </div>
                {notice && <p className="account-save-notice" role="status">{notice}</p>}
              </form>

              <section className="account-settings-card" id="account-settings">
                <h2>Account Settings</h2>
                <button type="button"><span>♧</span>Change Password<i>›</i></button>
                <button type="button"><span>♧</span>Notification Preferences<i>›</i></button>
                <button type="button"><span>♧</span>Privacy Settings<i>›</i></button>
                <a href="/"><span>↪</span>Logout</a>
              </section>
            </div>
          </div>
        </div>

        <footer className="home-footer"><a className="home-brand" href="/"><span className="home-mark"><i /><b /></span><span>Selva Learn</span></a><span className="footer-credit">by Selva Infotech</span><nav aria-label="Footer navigation"><a href="/">Home</a><a href="/explore">Explore Courses</a><a href="/learning">My Learning</a><a href="/#about">About</a></nav><span>All rights reserved.</span></footer>
      </div>
    </main>
  );
}
