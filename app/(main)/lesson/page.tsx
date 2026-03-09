import { redirect } from "next/navigation";
import { getLesson, getUserProgress } from "@/db/queries";
import { Quiz } from "./quiz";

export default async function LessonPage() {
  const userProgress = await getUserProgress();

  if (!userProgress || !userProgress.activeCourseId) {
    redirect("/courses");
  }

  const lessonData = getLesson();

  return (
    <Quiz
      initialLesson={lessonData}
      initialHearts={userProgress.hearts}
      initialPercentage={0}
    />
  );
}
