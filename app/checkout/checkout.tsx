"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { CourseDetails } from "../courses/course-data";

type Payment = "upi" | "card" | "bank";
const money = (amount: number) => `₹${Math.max(0, amount).toLocaleString("en-IN")}`;
const amountOf = (value: string) => Number(value.replace(/[^\d]/g, "")) || 0;

export function Checkout({ course }: { course: CourseDetails }) {
  const router = useRouter();
  const original = amountOf(course.oldPrice);
  const price = amountOf(course.price);
  const [payment, setPayment] = useState<Payment>("upi");
  const [reference, setReference] = useState("");
  const [terms, setTerms] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [error, setError] = useState("");
  const couponDiscount = couponApplied ? Math.min(1000, price) : 0;
  const total = price - couponDiscount;

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "SELVA30") {
      setCoupon("SELVA30");
      setCouponApplied(true);
      setError("");
    } else {
      setCouponApplied(false);
      setError("Enter a valid coupon code.");
    }
  };

  const submit = () => {
    setError("");
    router.push(`/courses/${course.slug}/learn`);
  };

  return (
    <main className="home-page checkout-page">
      <div className="site-shell">
<div className="checkout-wrap">
          <div className="explore-breadcrumb"><a href={`/courses/${course.slug}`}>Cart</a><span>›</span><strong>Checkout</strong></div>
          <h1 className="checkout-title">Complete Your Enrollment</h1>
          <div className="checkout-layout"><div className="checkout-main">
            <section className="checkout-box order-summary"><h2>Order Summary</h2><div className="order-course"><img src={course.image} alt={`${course.title} cover`} /><div><strong>{course.title}</strong><span>Instructor: {course.instructor} <i>·</i> {course.hours} Hours <i>·</i> Lifetime Access</span></div></div></section>
            <section className="checkout-box payment-box" id="checkout-payment"><h2>Payment Method</h2><div className="payment-methods"><button type="button" className={payment === "upi" ? "chosen" : ""} onClick={() => { setPayment("upi"); setReference(""); setError(""); }}><b className="pay-icon">UPI</b><strong>UPI</strong><span>Google Pay, PhonePe,<br />Paytm, BHIM</span></button><button type="button" className={payment === "card" ? "chosen" : ""} onClick={() => { setPayment("card"); setReference(""); setError(""); }}><b className="pay-icon">▤</b><strong>Debit / Credit Card</strong><span>Visa, Mastercard, RuPay</span></button><button type="button" className={payment === "bank" ? "chosen" : ""} onClick={() => { setPayment("bank"); setReference(""); setError(""); }}><b className="pay-icon">♜</b><strong>Net Banking</strong><span>SBI, HDFC, ICICI, Axis</span></button></div>
              <div className="secure-payment"><strong>Secure Payment Interface</strong>{payment === "upi" && <div className="secure-entry"><input value={reference} onChange={(event) => setReference(event.target.value)} placeholder="Enter UPI ID (e.g., user@upi)" aria-label="UPI ID" /><button type="button" onClick={() => reference.includes("@") ? setError("") : setError("Enter a valid UPI ID.")}>Verify</button></div>}{payment === "card" && <div className="card-fields"><input value={reference} onChange={(event) => setReference(event.target.value)} placeholder="Card number ···· ···· ···· ····" aria-label="Card number" /><input placeholder="MM / YY" aria-label="Card expiry" /><input placeholder="CVV" aria-label="CVV" /></div>}{payment === "bank" && <select value={reference} onChange={(event) => setReference(event.target.value)} aria-label="Select your bank"><option value="">Select your bank</option><option>SBI</option><option>HDFC Bank</option><option>ICICI Bank</option><option>Axis Bank</option></select>}<small>♧ &nbsp;100% Secure 256-bit encrypted checkout</small></div>
              <label className="checkout-terms"><input type="checkbox" checked={terms} onChange={(event) => setTerms(event.target.checked)} /><span>I agree to the <a href="#terms">Terms of Service</a> and <a href="#refund">Refund Policy</a>.</span></label>
              {error && <p className="checkout-error" role="alert">{error}</p>}
              <button className="pay-now" type="button" onClick={submit}>Pay Now — {money(total)} <span>➜</span></button>
              <p className="checkout-demo-note">Secure checkout preview. Payment processing will be completed through the connected payment provider.</p>
            </section>
          </div><aside className="checkout-box price-details"><h2>Price Details</h2><div><span>Original Price</span><s>{course.oldPrice}</s></div><div><span>Discount ({Math.round((1 - price / (original || 1)) * 100)}% off)</span><strong className="saving">− {money(original - price)}</strong></div><div className="coupon-row"><label htmlFor="coupon-code">Coupon Code</label><span className={couponApplied ? "saving" : "coupon-hint"}>{couponApplied ? `− ${money(couponDiscount)}` : ""}</span></div><div className="coupon-entry"><input id="coupon-code" value={coupon} onChange={(event) => { setCoupon(event.target.value); setCouponApplied(false); }} placeholder="Enter code" /><button type="button" onClick={applyCoupon}>{couponApplied ? "Applied" : "Apply"}</button></div>{couponApplied && <span className="coupon-success">✓ SELVA30 applied</span>}<div className="price-total"><strong>Total Amount</strong><strong>{money(total)} INR</strong></div></aside></div>

        </div>
        <footer className="home-footer"><a className="home-brand" href="/"><span className="home-mark"><i /><b /></span><span>Selva Learn</span></a><span className="footer-credit">by Selva Infotech</span><nav aria-label="Footer navigation"><a href="/">Home</a><a href="/explore">Explore Courses</a><a href="/learning">My Learning</a><a href="/#about">About</a></nav><span>All rights reserved.</span></footer>
      </div>
    </main>
  );
}
