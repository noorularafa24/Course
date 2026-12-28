"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const isRegister = mode === "register";
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!isRegister && new URLSearchParams(window.location.search).get("registered") === "1") {
      setMessage("Registration complete. Please sign in to continue.");
    }
  }, [isRegister]);

  return (
    <main className={`auth-page ${isRegister ? "register-mode" : "login-mode"}`}>
      <section className="auth-art-panel" aria-label="Selva Learn">
        <div className="auth-art-copy"><span>SELVA LEARN</span><h1>Build skills.<br />Open new doors.</h1><p>Learn at your pace with practical courses built for your next step.</p></div>
        <img src="/hero-Photoroom.png" alt="Learning and coding illustration" />
        <div className="auth-art-footer">Learn today. Build tomorrow.</div>
      </section>

      <section className="auth-form-panel">
        <div className="auth-form-wrap">
          <div className="auth-kicker">{isRegister ? "START LEARNING TODAY" : "WELCOME BACK"}</div>
          <h2>{isRegister ? "Create your account" : "Sign in to Selva Learn"}</h2>
          <p className="auth-subtitle">{isRegister ? "Join learners building real skills for the future." : "Continue where you left off and keep making progress."}</p>

          <form className="auth-form" onSubmit={(event) => { event.preventDefault(); router.push(isRegister ? "/login?registered=1" : "/"); }}>
            {isRegister && <label>Full name<input type="text" name="name" autoComplete="name" placeholder="Enter your full name" required /></label>}
            <label>Email address<input type="email" name="email" autoComplete="email" placeholder="you@example.com" required /></label>
            <label>Password<input type="password" name="password" autoComplete={isRegister ? "new-password" : "current-password"} placeholder={isRegister ? "Create a password" : "Enter your password"} minLength={8} required /></label>
            {isRegister ? <label>Confirm password<input type="password" name="confirmPassword" autoComplete="new-password" placeholder="Enter your password again" minLength={8} required /></label> : <div className="auth-options"><label className="remember-option"><input type="checkbox" />Remember me</label><a href="#forgot-password">Forgot password?</a></div>}
            <button className="auth-submit" type="submit">{isRegister ? "Create Account" : "Sign In"}<span>→</span></button>
            {message && <p className="auth-message" role="status">{message}</p>}
          </form>

          <div className="auth-switch">{isRegister ? "Already have an account?" : "New to Selva Learn?"} <Link href={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create an account"}</Link></div>
          <p className="auth-terms">By continuing, you agree to our <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>.</p>
        </div>
      </section>
    </main>
  );
}
