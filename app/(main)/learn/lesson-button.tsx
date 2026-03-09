"use client";

import Link from "next/link";
import { Check, Crown, Star } from "lucide-react";
import { CircularProgressbarWithChildren } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface LessonButtonProps {
  id: number;
  index: number;
  totalCount: number;
  locked?: boolean;
  current?: boolean;
  percentage: number;
}

export function LessonButton({
  id,
  index,
  totalCount,
  locked,
  current,
  percentage,
}: LessonButtonProps) {
  const cycleIndex = index % 8;
  const indentationLevelMap: Record<number, number> = {
    0: 0, 1: 1, 2: 2, 3: 1, 4: 0, 5: -1, 6: -2, 7: -1,
  };
  const indentationLevel = indentationLevelMap[cycleIndex];
  const rightPosition = indentationLevel * 40;

  const isFirst = index === 0;
  const isLast = index === totalCount;
  const isCompleted = !current && !locked;

  const Icon = isCompleted ? Check : isLast ? Crown : Star;
  const href = isCompleted ? `/lesson/${id}` : "/lesson";

  const topMargin = isFirst && !isCompleted ? 60 : 24;

  const validPercentage = Number.isFinite(percentage) ? percentage : 0;

  if (current) {
    return (
      <div
        className="relative h-[102px] w-[102px]"
        style={{
          marginTop: topMargin,
          right: `${rightPosition}px`,
        }}
      >
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <div className="flex flex-col items-center">
            <div className="bg-white rounded-lg px-3 py-1 text-sm font-bold text-primary uppercase shadow-sm border">
              Start
            </div>
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-white" />
          </div>
        </div>
        <CircularProgressbarWithChildren
          value={validPercentage}
          styles={{
            path: { stroke: "oklch(0.7 0.15 145)" },
            trail: { stroke: "#e5e7eb" },
          }}
        >
          <Link href={href} style={locked ? { pointerEvents: "none" } : {}} aria-disabled={locked}>
            <Button
              size="rounded"
              variant={locked ? "locked" : "secondary"}
              className="h-[70px] w-[70px] border-b-8"
            >
              <Icon
                className={cn(
                  "h-8 w-8",
                  locked
                    ? "fill-neutral-400 text-neutral-400 stroke-neutral-400"
                    : isCompleted
                    ? "fill-none stroke-[4] text-primary-foreground"
                    : "fill-primary-foreground text-primary-foreground"
                )}
              />
            </Button>
          </Link>
        </CircularProgressbarWithChildren>
      </div>
    );
  }

  return (
    <Link
      href={href}
      className="block"
      style={{
        marginTop: topMargin,
        right: `${rightPosition}px`,
        position: "relative",
        ...(locked ? { pointerEvents: "none" } : {}),
      }}
      aria-disabled={locked}
    >
      <Button
        size="rounded"
        variant={locked ? "locked" : "secondary"}
        className="h-[70px] w-[70px] border-b-8"
      >
        <Icon
          className={cn(
            "h-8 w-8",
            locked
              ? "fill-neutral-400 text-neutral-400 stroke-neutral-400"
              : isCompleted
              ? "fill-none stroke-[4] text-primary-foreground"
              : "fill-primary-foreground text-primary-foreground"
          )}
        />
      </Button>
    </Link>
  );
}
