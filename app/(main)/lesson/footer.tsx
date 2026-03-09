"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface LessonFooterProps {
  status: "correct" | "wrong" | "none" | "completed";
  onCheck: () => void;
  disabled?: boolean;
}

export function LessonFooter({ status, onCheck, disabled }: LessonFooterProps) {
  return (
    <footer className="fixed bottom-0 left-0 right-0 lg:left-64 bg-white border-t p-4 lg:p-6 z-30">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex-1">
          {status === "correct" && (
            <div className="bg-green-100 border border-green-300 rounded-lg p-3">
              <p className="text-green-700 font-bold">Great job!</p>
              <p className="text-green-600 text-sm">You got it right!</p>
            </div>
          )}
          {status === "wrong" && (
            <div className="bg-rose-100 border border-rose-300 rounded-lg p-3">
              <p className="text-rose-700 font-bold">Incorrect</p>
              <p className="text-rose-600 text-sm">Try to remember this one!</p>
            </div>
          )}
        </div>
        <Button
          variant={status === "wrong" ? "danger" : "primary"}
          onClick={onCheck}
          disabled={disabled}
          className="min-w-[120px]"
        >
          {status === "none" && "Check"}
          {status === "correct" && "Continue"}
          {status === "wrong" && "Retry"}
          {status === "completed" && "Finish"}
        </Button>
      </div>
    </footer>
  );
}
