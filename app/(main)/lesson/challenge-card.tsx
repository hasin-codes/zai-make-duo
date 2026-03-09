"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface ChallengeCardProps {
  text: string;
  imageSrc?: string | null;
  audioSrc?: string | null;
  selected?: boolean;
  onClick: () => void;
  status?: "correct" | "wrong" | "none";
  disabled?: boolean;
}

export function ChallengeCard({
  text,
  imageSrc,
  audioSrc,
  selected,
  onClick,
  status = "none",
  disabled,
}: ChallengeCardProps) {
  return (
    <Button
      variant="default"
      size="lg"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "w-full h-auto min-h-[80px] p-4 flex flex-col items-center gap-2 justify-center transition-all",
        selected && "border-primary border-2 bg-primary/10",
        status === "correct" && "border-green-500 border-2 bg-green-50",
        status === "wrong" && "border-rose-500 border-2 bg-rose-50",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      {imageSrc && (
        <Image
          src={imageSrc}
          alt={text}
          width={80}
          height={80}
          className="rounded-lg"
        />
      )}
      <span className="text-base font-medium">{text}</span>
    </Button>
  );
}
