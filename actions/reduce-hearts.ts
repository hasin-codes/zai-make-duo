"use server";

import { prisma } from "@/db/client";
import { getUserProgress } from "@/db/queries";
import { revalidatePath } from "next/cache";

export const reduceHearts = async (challengeId: number) => {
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

  const existingProgress = await prisma.challengeProgress.findFirst({
    where: { challengeId },
  });

  if (existingProgress) {
    return { error: "practice" };
  }

  if (currentUserProgress.hearts === 0) {
    return { error: "hearts" };
  }

  await prisma.userProgress.update({
    where: { id: currentUserProgress.id },
    data: {
      hearts: Math.max(currentUserProgress.hearts - 1, 0),
    },
  });

  const pathsToRevalidate = [
    "/learn",
    "/lesson",
    "/quests",
    "/leaderboard",
  ];

  pathsToRevalidate.forEach((path) => revalidatePath(path));
};
