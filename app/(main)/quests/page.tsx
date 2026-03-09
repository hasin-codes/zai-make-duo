import { redirect } from "next/navigation";
import { getUserProgress } from "@/db/queries";
import { StickyWrapper } from "@/components/sticky-wrapper";
import { FeedWrapper } from "@/components/feed-wrapper";
import { UserProgress } from "@/components/user-progress";
import { Promo } from "@/components/promo";
import { Quests } from "@/components/quests";
import Image from "next/image";
import { Progress } from "@/components/ui/progress";
import { quests } from "@/constants";

export default async function QuestsPage() {
  const userProgress = await getUserProgress();

  if (!userProgress || !userProgress.activeCourseId) {
    redirect("/courses");
  }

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
        <div className="flex flex-col items-center w-full">
          <Image src="/quests.svg" alt="Quests" width={90} height={90} />
          <h1 className="text-2xl font-bold text-slate-800 mt-4">Quests</h1>
          <p className="text-muted-foreground text-center mt-2">
            Complete quests by earning points
          </p>
          <ul className="w-full mt-6">
            {quests.map((quest) => {
              const progress = Math.min((userProgress.points / quest.value) * 100, 100);
              return (
                <li
                  key={quest.title}
                  className="flex items-center border-t-2 border-slate-200 py-4 gap-x-4"
                >
                  <div className="flex-shrink-0">
                    <Image src="/points.svg" alt="Points" width={60} height={60} />
                  </div>
                  <div className="flex-1 flex flex-col gap-y-2">
                    <span className="text-lg lg:text-xl font-bold">{quest.title}</span>
                    <Progress value={progress} className="h-3" />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </FeedWrapper>
    </div>
  );
}
