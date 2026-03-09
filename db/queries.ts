import { prisma } from "./client";

export async function getCourses() {
  return prisma.course.findMany();
}

export async function getUserProgress() {
  return prisma.userProgress.findFirst({
    include: {
      activeCourse: true,
    },
  });
}

export async function getUnits(courseId: number) {
  const units = await prisma.unit.findMany({
    where: {
      courseId,
    },
    orderBy: {
      order: "asc",
    },
    include: {
      lessons: {
        orderBy: {
          order: "asc",
        },
        include: {
          challenges: {
            orderBy: {
              order: "asc",
            },
            include: {
              challengeOptions: true,
              challengeProgress: true,
            },
          },
        },
      },
    },
  });

  return units.map((unit) => ({
    ...unit,
    lessons: unit.lessons.map((lesson) => ({
      ...lesson,
      completed: lesson.challenges.every(
        (challenge) => challenge.challengeProgress.length > 0
      ),
    })),
  }));
}

export async function getCourseById(courseId: number) {
  return prisma.course.findUnique({
    where: {
      id: courseId,
    },
  });
}

export async function getCourseProgress(courseId: number) {
  const units = await prisma.unit.findMany({
    where: {
      courseId,
    },
    orderBy: {
      order: "asc",
    },
    include: {
      lessons: {
        orderBy: {
          order: "asc",
        },
        include: {
          unit: true,
          challenges: {
            include: {
              challengeProgress: true,
            },
          },
        },
      },
    },
  });

  const lessons = units.flatMap((unit) => unit.lessons);
  const activeLesson = lessons.find((lesson) =>
    lesson.challenges.some((challenge) => challenge.challengeProgress.length === 0)
  );

  return {
    activeLesson: activeLesson || null,
    activeLessonId: activeLesson?.id || null,
  };
}

export async function getLesson(lessonId?: number) {
  if (!lessonId) {
    const userProgress = await getUserProgress();
    if (!userProgress?.activeCourseId) return null;

    const courseProgress = await getCourseProgress(userProgress.activeCourseId);
    lessonId = courseProgress.activeLessonId || undefined;
    
    if (!lessonId) return null;
  }

  const lesson = await prisma.lesson.findUnique({
    where: {
      id: lessonId,
    },
    include: {
      challenges: {
        orderBy: {
          order: "asc",
        },
        include: {
          challengeOptions: true,
          challengeProgress: true,
        },
      },
    },
  });

  if (!lesson) return null;

  return {
    ...lesson,
    challenges: lesson.challenges.map((challenge) => ({
      ...challenge,
      completed: challenge.challengeProgress.length > 0,
    })),
  };
}

export async function getLessonPercentage(lessonId?: number) {
  const lesson = await getLesson(lessonId);
  if (!lesson) return 0;

  const completedChallenges = lesson.challenges.filter(
    (challenge) => challenge.completed
  ).length;
  const totalChallenges = lesson.challenges.length;

  return Math.round((completedChallenges / totalChallenges) * 100);
}

export async function upsertUserProgress(activeCourseId: number) {
  const userProgress = await getUserProgress();

  if (userProgress) {
    return prisma.userProgress.update({
      where: {
        id: userProgress.id,
      },
      data: {
        activeCourseId,
      },
    });
  }

  return prisma.userProgress.create({
    data: {
      activeCourseId,
    },
  });
}

export async function upsertChallengeProgress(challengeId: number, completed: boolean) {
  const existingProgress = await prisma.challengeProgress.findFirst({
    where: {
      challengeId,
    },
  });

  if (existingProgress) {
    return prisma.challengeProgress.update({
      where: {
        id: existingProgress.id,
      },
      data: {
        completed,
      },
    });
  }

  return prisma.challengeProgress.create({
    data: {
      challengeId,
      completed,
    },
  });
}

export async function getTopTenUsers() {
  return prisma.userProgress.findMany({
    orderBy: {
      points: "desc",
    },
    take: 10,
  });
}
