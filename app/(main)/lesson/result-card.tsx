"use client";

import Confetti from "react-confetti";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

interface ResultCardProps {
  points: number;
  isPractice?: boolean;
}

export function ResultCard({ points, isPractice }: ResultCardProps) {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setIsClient(true);
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      {isClient && points > 0 && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
        />
      )}
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">
        <Image
          src="/mascot_badge.svg"
          alt="Mascot"
          width={120}
          height={120}
          className="mx-auto mb-4"
        />
        <h1 className="text-2xl font-bold text-primary mb-2">
          {isPractice ? "Practice Complete!" : "Lesson Complete!"}
        </h1>
        <p className="text-muted-foreground mb-6">
          You earned <span className="font-bold text-primary">{points} XP</span>
        </p>
        <Button
          variant="primary"
          className="w-full"
          onClick={() => router.push("/learn")}
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
