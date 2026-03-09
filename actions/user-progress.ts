"use server";

import { prisma } from "@/db/client";
import { getCourseById, getUserProgress } from "@/db/queries";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export const upsertUserProgress = async (courseId: number) => {
  try {
    const course = await getCourseById(courseId);
    if (!course) {
      throw new Error("Course not found");
    }

    const existingUserProgress = await getUserProgress();

    if (existingUserProgress) {
      await prisma.userProgress.update({
        where: { id: existingUserProgress.id },
        data: { activeCourseId: courseId },
      });
    } else {
      await prisma.userProgress.create({
        data: { activeCourseId: courseId },
      });
    }

    revalidatePath("/courses");
    revalidatePath("/learn");
    redirect("/learn");
  } catch (error) {
    throw error;
  }
};
