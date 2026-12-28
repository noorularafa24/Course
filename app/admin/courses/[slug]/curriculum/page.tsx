import { notFound } from "next/navigation";
import { getCourse, courseCatalog } from "../../../../courses/course-data";
import { CurriculumEditor } from "./curriculum-editor";

export function generateStaticParams() {
  return courseCatalog.map((course) => ({ slug: course.slug }));
}

export default async function CourseCurriculumPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();
  return <CurriculumEditor course={course} />;
}
