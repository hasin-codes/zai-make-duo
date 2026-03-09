"use server";

import { prisma } from "@/db/client";
import { getUserProgress } from "@/db/queries";
import { POINTS_TO_REFILL } from "@/constants";
import { revalidatePath } from "next/cache";

export const refillHearts = async () => {
  const userProgress = await getUserProgress();

  if (!userProgress) {
    throw new Error("User progress not found");
  }

  if (userProgress.hearts >= 5) {
    return { error: "hearts" };
  }

  if (userProgress.points < POINTS_TO_REFILL) {
    return { error: "points" };
  }

  await prisma.userProgress.update({
    where: { id: userProgress.id },
    data: {
      hearts: userProgress.hearts + 1,
      points: userProgress.points - POINTS_TO_REFILL,
    },
  });

  const pathsToRevalidate = [
    "/shop",
    "/learn",
    "/quests",
    "/leaderboard",
  ];

  pathsToRevalidate.forEach((path) => revalidatePath(path));
};
