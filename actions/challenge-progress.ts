"use server";

import { prisma } from "@/db/client";
import { getUserProgress } from "@/db/queries";
import { revalidatePath } from "next/cache";

export const upsertChallengeProgress = async (challengeId: number) => {
  const currentUserProgress = await getUserProgress();

  if (!currentUserProgress) {
    throw new Error("User progress not found");
  }

  const challenge = await prisma.challenge.findFirst({
    where: { id: challengeId },
  });

  if (!challenge) {
    throw new Error("Challenge not found");
  }

  const lessonId = challenge.lessonId;

  const existingProgress = await prisma.challengeProgress.findFirst({
    where: { challengeId },
  });

  const isPractice = !!existingProgress;

  if (currentUserProgress.hearts === 0 && !isPractice) {
    return { error: "hearts" };
  }

  const pathsToRevalidate = [
    "/learn",
    "/lesson",
    "/quests",
    "/leaderboard",
    `/lesson/${lessonId}`,
  ];

  if (isPractice) {
    await prisma.challengeProgress.update({
      where: { id: existingProgress.id },
      data: { completed: true },
    });

    await prisma.userProgress.update({
      where: { id: currentUserProgress.id },
      data: {
        hearts: Math.min(currentUserProgress.hearts + 1, 5),
        points: currentUserProgress.points + 10,
      },
    });
  } else {
    await prisma.challengeProgress.create({
      data: {
        challengeId,
        completed: true,
      },
    });

    await prisma.userProgress.update({
      where: { id: currentUserProgress.id },
      data: {
        points: currentUserProgress.points + 10,
      },
    });
  }

  pathsToRevalidate.forEach((path) => revalidatePath(path));
};
