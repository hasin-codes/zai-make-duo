import { redirect } from "next/navigation";
import { getLesson, getUserProgress } from "@/db/queries";
import { Quiz } from "../quiz";

interface LessonIdPageProps {
  params: Promise<{
    lessonId: string;
  }>;
}

export default async function LessonIdPage({ params }: LessonIdPageProps) {
  const { lessonId } = await params;
  const id = parseInt(lessonId, 10);

  if (isNaN(id)) {
    redirect("/learn");
  }

  const userProgress = await getUserProgress();

  if (!userProgress || !userProgress.activeCourseId) {
    redirect("/courses");
  }

  const lessonData = getLesson(id);

  return (
    <Quiz
      initialLesson={lessonData}
      initialHearts={userProgress.hearts}
      initialPercentage={0}
    />
  );
}
