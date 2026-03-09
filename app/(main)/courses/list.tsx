"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";
import { Card } from "./card";
import { upsertUserProgress } from "@/actions/user-progress";

interface ListProps {
  courses: { id: number; title: string; imageSrc: string }[];
  activeCourseId?: number;
}

export function List({ courses, activeCourseId }: ListProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const onClick = (id: number) => {
    if (pending) return;

    if (id === activeCourseId) {
      router.push("/learn");
      return;
    }

    startTransition(() => {
      upsertUserProgress(id).catch(() => {
        toast.error("Something went wrong. Please try again.");
      });
    });
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-4 pt-6">
      {courses.map((course) => (
        <Card
          key={course.id}
          id={course.id}
          title={course.title}
          imageSrc={course.imageSrc}
          onClick={onClick}
          disabled={pending}
          active={course.id === activeCourseId}
        />
      ))}
    </div>
  );
}
