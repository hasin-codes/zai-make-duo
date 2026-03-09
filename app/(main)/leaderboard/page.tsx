import { redirect } from "next/navigation";
import { getUserProgress, getTopTenUsers } from "@/db/queries";
import { StickyWrapper } from "@/components/sticky-wrapper";
import { FeedWrapper } from "@/components/feed-wrapper";
import { UserProgress } from "@/components/user-progress";
import { Promo } from "@/components/promo";
import { Quests } from "@/components/quests";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default async function LeaderboardPage() {
  const [userProgress, topTenUsers] = await Promise.all([
    getUserProgress(),
    getTopTenUsers(),
  ]);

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
          <Image src="/leaderboard.svg" alt="Leaderboard" width={90} height={90} />
          <h1 className="text-2xl font-bold text-slate-800 mt-4">Leaderboard</h1>
          <p className="text-muted-foreground text-center mt-2">
            See where you stand among other learners
          </p>
          <ul className="w-full mt-6">
            {topTenUsers.map((user, index) => {
              const isCurrentUser = user.id === userProgress.id;
              return (
                <li
                  key={user.id}
                  className={cn(
                    "flex items-center border-t-2 border-slate-200 py-4 gap-x-4",
                    isCurrentUser && "bg-primary/10 -mx-4 px-4 rounded-lg"
                  )}
                >
                  <span className="text-lg font-bold text-slate-500 w-8">
                    {index + 1}
                  </span>
                  <span className="flex-1 font-medium">
                    User {user.id}
                  </span>
                  <span className="flex items-center gap-x-1 text-lg font-bold text-orange-500">
                    <Image src="/points.svg" alt="Points" width={24} height={24} />
                    {user.points}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </FeedWrapper>
    </div>
  );
}
