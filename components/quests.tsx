import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { quests } from "@/constants";

interface QuestsProps {
  points: number;
}

export function Quests({ points }: QuestsProps) {
  return (
    <div className="border-2 rounded-xl p-4 space-y-4">
      <div className="flex items-center justify-between w-full">
        <h3 className="font-bold text-lg">Quests</h3>
        <Link href="/quests">
          <Button variant="primaryOutline" size="sm">
            View all
          </Button>
        </Link>
      </div>
      <ul className="space-y-4">
        {quests.map((quest) => {
          const progress = Math.min((points / quest.value) * 100, 100);
          return (
            <li key={quest.title} className="flex items-center gap-x-3">
              <Image src="/points.svg" alt="Points" width={40} height={40} />
              <div className="flex-1 flex flex-col gap-y-1">
                <span className="text-sm font-medium">{quest.title}</span>
                <Progress value={progress} className="h-2" />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
