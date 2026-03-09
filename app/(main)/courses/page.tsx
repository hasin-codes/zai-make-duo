import { getCourses, getUserProgress } from "@/db/queries";
import { List } from "./list";

export default async function CoursesPage() {
  const [courses, userProgress] = await Promise.all([
    getCourses(),
    getUserProgress(),
  ]);

  return (
    <div className="max-w-[912px] mx-auto px-4">
      <h1 className="text-2xl font-bold text-slate-800 pt-6">Language Courses</h1>
      <List
        courses={courses}
        activeCourseId={userProgress?.activeCourseId ?? undefined}
      />
    </div>
  );
}
