import { Suspense } from "react";
import { courseCatalog, getCourse } from "../courses/course-data";
import { Checkout } from "./checkout";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ course?: string }> }) {
  const { course: slug } = await searchParams;
  const course = slug ? getCourse(slug) : undefined;
  return { title: `Complete Your Enrollment${course ? ` | ${course.title}` : ""} | Selva Learn` };
}

async function CheckoutContent({ searchParams }: { searchParams: Promise<{ course?: string }> }) {
  const { course: slug } = await searchParams;
  const course = (slug && getCourse(slug)) || courseCatalog[0];
  return <Checkout course={course} />;
}

export default function CheckoutPage({ searchParams }: { searchParams: Promise<{ course?: string }> }) {
  return <Suspense fallback={<main className="home-page"><div className="checkout-wrap"><h1 className="checkout-title">Complete Your Enrollment</h1></div></main>}><CheckoutContent searchParams={searchParams} /></Suspense>;
}
