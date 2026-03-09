import { redirect } from "next/navigation";
import { getUserProgress, getUnits, getCourseProgress, getLessonPercentage } from "@/db/queries";
import { FeedWrapper } from "@/components/feed-wrapper";
import { StickyWrapper } from "@/components/sticky-wrapper";
import { UserProgress } from "@/components/user-progress";
import { Promo } from "@/components/promo";
import { Quests } from "@/components/quests";
import { Header } from "./header";
import { Unit } from "./unit";

export default async function LearnPage() {
  const userProgress = await getUserProgress();

  if (!userProgress || !userProgress.activeCourseId) {
    redirect("/courses");
  }

  const [units, courseProgress] = await Promise.all([
    getUnits(userProgress.activeCourseId),
    getCourseProgress(userProgress.activeCourseId),
  ]);

  if (!courseProgress) {
    redirect("/courses");
  }

  const lessonPercentage = await getLessonPercentage(
    courseProgress.activeLessonId ?? undefined
  );

  return (
    <div className="flex flex-row-reverse gap-12 px-6">
      <StickyWrapper>
        <UserProgress
          activeCourse={userProgress.activeCourse}
          hearts={userProgress.hearts}
          points={userProgress.points}
        />
        <Promo />
        <Quests points={userProgress.points} />
      </StickyWrapper>
      <FeedWrapper>
        <Header title={userProgress.activeCourse?.title ?? "Learn"} />
        {units.map((unit) => (
          <div key={unit.id} className="mb-10">
            <Unit
              id={unit.id}
              order={unit.order}
              title={unit.title}
              description={unit.description}
              lessons={unit.lessons}
              activeLesson={courseProgress.activeLesson as { id: number; title: string; unit: { id: number; title: string } } | undefined}
              activeLessonPercentage={lessonPercentage}
            />
          </div>
        ))}
      </FeedWrapper>
    </div>
  );
}
