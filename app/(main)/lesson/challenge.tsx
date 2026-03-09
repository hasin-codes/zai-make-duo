"use client";

import { ChallengeCard } from "./challenge-card";
import { cn } from "@/lib/utils";

interface ChallengeOption {
  id: number;
  text: string;
  imageSrc?: string | null;
  audioSrc?: string | null;
  correct: boolean;
}

interface ChallengeProps {
  type: "SELECT" | "ASSIST";
  question: string;
  options: ChallengeOption[];
  selectedOption?: number;
  onSelect: (id: number) => void;
  status: "correct" | "wrong" | "none";
  disabled?: boolean;
}

export function Challenge({
  type,
  question,
  options,
  selectedOption,
  onSelect,
  status,
  disabled,
}: ChallengeProps) {
  return (
    <div className={cn(
      "grid gap-3",
      type === "SELECT" ? "grid-cols-2" : "grid-cols-1"
    )}>
      {options.map((option) => {
        const isSelected = selectedOption === option.id;
        const optionStatus = status !== "none" && isSelected
          ? option.correct ? "correct" : "wrong"
          : status !== "none" && option.correct && status === "correct"
          ? "correct"
          : "none";

        return (
          <ChallengeCard
            key={option.id}
            text={option.text}
            imageSrc={option.imageSrc}
            audioSrc={option.audioSrc}
            selected={isSelected}
            onClick={() => onSelect(option.id)}
            status={optionStatus}
            disabled={disabled}
          />
        );
      })}
    </div>
  );
}
