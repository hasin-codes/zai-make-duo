"use client";

import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { useExitModal } from "@/store/use-exit-modal";

interface LessonHeaderProps {
  percentage: number;
  hearts: number;
}

export function LessonHeader({ percentage, hearts }: LessonHeaderProps) {
  const router = useRouter();
  const { open } = useExitModal();

  const validPercentage = Number.isFinite(percentage) ? Math.min(100, Math.max(0, percentage)) : 0;

  return (
    <header className="flex items-center justify-between p-4 lg:p-6 border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <Button
        variant="ghost"
        onClick={open}
        className="text-slate-500 hover:text-slate-700"
      >
        <X className="h-6 w-6" />
      </Button>
      <div className="flex-1 mx-6">
        <Progress value={validPercentage} className="h-3" />
      </div>
      <div className="flex items-center gap-1 text-rose-500">
        <img
          src="/heart.svg"
          alt="Hearts"
          className="h-6 w-6"
        />
        <span className="text-lg font-bold">{hearts}</span>
      </div>
    </header>
  );
}
