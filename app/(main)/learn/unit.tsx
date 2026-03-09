import { UnitBanner } from "./unit-banner";
import { LessonButton } from "./lesson-button";

interface Lesson {
  id: number;
  title: string;
  completed: boolean;
}

interface ActiveLesson {
  id: number;
  title: string;
  unit: {
    id: number;
    title: string;
  };
}

interface UnitProps {
  id: number;
  order: number;
  title: string;
  description: string;
  lessons: Lesson[];
  activeLesson?: ActiveLesson;
  activeLessonPercentage: number;
}

export function Unit({
  id,
  order,
  title,
  description,
  lessons,
  activeLesson,
  activeLessonPercentage,
}: UnitProps) {
  return (
    <>
      <UnitBanner title={title} description={description} />
      <div className="relative flex flex-col items-center">
        {lessons.map((lesson, index) => {
          const isCurrent = lesson.id === activeLesson?.id;
          const isLocked = !lesson.completed && !isCurrent;

          return (
            <LessonButton
              key={lesson.id}
              id={lesson.id}
              index={index}
              totalCount={lessons.length - 1}
              locked={isLocked}
              current={isCurrent}
              percentage={activeLessonPercentage}
            />
          );
        })}
      </div>
    </>
  );
}
