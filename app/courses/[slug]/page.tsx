import { notFound } from "next/navigation";
import { CourseDetail } from "./course-detail";
import { courseCatalog, getCourse } from "../course-data";

export function generateStaticParams() {
  return courseCatalog.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = getCourse(slug);
  return course
    ? { title: `${course.title} | Selva Learn`, description: course.description }
    : { title: "Course Not Found | Selva Learn" };
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();
  return <CourseDetail course={course} />;
}
