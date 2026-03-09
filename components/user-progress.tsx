import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface UserProgressProps {
  activeCourse?: {
    title: string;
    imageSrc: string;
  } | null;
  hearts: number;
  points: number;
}

export function UserProgress({
  activeCourse,
  hearts,
  points,
}: UserProgressProps) {
  return (
    <div className="flex w-full items-center justify-between gap-x-2">
      <Link href="/courses">
        <Button variant="ghost" className="p-2">
          {activeCourse ? (
            <Image
              src={activeCourse.imageSrc}
              alt={activeCourse.title}
              width={32}
              height={32}
              className="rounded-md border border-slate-200"
            />
          ) : (
            <span className="text-sm text-muted-foreground">Select Course</span>
          )}
        </Button>
      </Link>

      <Link href="/shop">
        <Button variant="ghost" className="gap-x-2 p-2">
          <Image
            src="/heart.svg"
            alt="Hearts"
            width={28}
            height={28}
          />
          <span className="font-bold text-rose-500">{hearts}</span>
        </Button>
      </Link>

      <Link href="/shop">
        <Button variant="ghost" className="gap-x-2 p-2">
          <Image
            src="/points.svg"
            alt="Points"
            width={28}
            height={28}
          />
          <span className="font-bold text-orange-500">{points}</span>
        </Button>
      </Link>
    </div>
  );
}
