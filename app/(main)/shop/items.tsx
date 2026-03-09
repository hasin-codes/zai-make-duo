"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { refillHearts } from "@/actions/refill-hearts";
import { POINTS_TO_REFILL } from "@/constants";

interface ItemsProps {
  hearts: number;
  points: number;
}

export function Items({ hearts, points }: ItemsProps) {
  const [pending, startTransition] = useTransition();

  const isFull = hearts >= 5;
  const canAfford = points >= POINTS_TO_REFILL;
  const isDisabled = isFull || !canAfford || pending;

  const onClick = () => {
    startTransition(() => {
      refillHearts()
        .then((res) => {
          if (res?.error === "hearts") {
            toast.error("Hearts are already full");
          } else if (res?.error === "points") {
            toast.error("Not enough points");
          }
        })
        .catch(() => toast.error("Something went wrong"));
    });
  };

  return (
    <ul className="w-full">
      <li className="flex items-center border-t-2 border-slate-200 py-4 gap-x-4">
        <div className="flex-shrink-0">
          <Image src="/heart.svg" alt="Hearts" width={60} height={60} />
        </div>
        <div className="flex-1">
          <h2 className="text-lg lg:text-xl font-bold">Refill hearts</h2>
        </div>
        <Button
          variant="primary"
          disabled={isDisabled}
          onClick={onClick}
          className="min-w-[100px]"
        >
          {isFull ? (
            "Full"
          ) : (
            <span className="flex items-center gap-x-1">
              <Image src="/points.svg" alt="Points" width={20} height={20} />
              <span>{POINTS_TO_REFILL}</span>
            </span>
          )}
        </Button>
      </li>
    </ul>
  );
}
