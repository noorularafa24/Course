import { notFound } from "next/navigation";
import { getCourse, courseCatalog } from "../../course-data";
import { LearnPage } from "../../html-css/learn/page";

export function generateStaticParams() {
  return courseCatalog.map((course) => ({ slug: course.slug }));
}

export default async function CourseLearnPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();
  return <LearnPage course={course} />;
}
