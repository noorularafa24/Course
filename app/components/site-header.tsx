"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const onExplore = pathname === "/explore" || pathname === "/checkout" || (pathname.startsWith("/courses/") && !pathname.endsWith("/learn"));
  const onLearning = pathname === "/learning" || pathname === "/account" || pathname.endsWith("/learn");

  return (
    <header className="home-header global-site-header">
      <Link className="home-brand" href="/" aria-label="Selva Learn home"><span className="home-mark"><i /><b /></span><span>Selva Learn</span></Link>
      <nav className="home-nav" aria-label="Main navigation">
        <Link className={onHome ? "selected" : ""} href="/">Home</Link>
        <Link className={onExplore ? "selected" : ""} href="/explore">Explore Courses</Link>
        <Link className={onLearning ? "selected" : ""} href="/learning">My Learning</Link>
        <Link href="/#about">About</Link>
      </nav>
      <div className="home-account"><Link className="login-link" href="/login">Login</Link><Link className="signup-link" href="/register">Sign Up</Link><Link className="profile-dot" href="/account" aria-label="My account">S</Link></div>
    </header>
  );
}
