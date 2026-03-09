"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { LessonHeader } from "./header";
import { QuestionBubble } from "./question-bubble";
import { Challenge } from "./challenge";
import { LessonFooter } from "./footer";
import { ResultCard } from "./result-card";
import { upsertChallengeProgress } from "@/actions/challenge-progress";
import { reduceHearts } from "@/actions/reduce-hearts";
import { useHeartsModal } from "@/store/use-hearts-modal";
import { usePracticeModal } from "@/store/use-practice-modal";

interface ChallengeOption {
  id: number;
  text: string;
  imageSrc: string | null;
  audioSrc: string | null;
  correct: boolean;
}

interface ChallengeData {
  id: number;
  type: "SELECT" | "ASSIST";
  question: string;
  completed: boolean;
  challengeOptions: ChallengeOption[];
}

interface LessonData {
  id: number;
  title: string;
  challenges: ChallengeData[];
}

interface QuizProps {
  initialLesson: Promise<LessonData | null>;
  initialHearts: number;
  initialPercentage: number;
  isPractice?: boolean;
}

type Status = "none" | "correct" | "wrong" | "completed";

export function Quiz({
  initialLesson,
  initialHearts,
  initialPercentage,
  isPractice,
}: QuizProps) {
  const router = useRouter();
  const { open: openHeartsModal } = useHeartsModal();
  const { open: openPracticeModal } = usePracticeModal();
  
  const lesson = use(initialLesson);
  
  const [hearts, setHearts] = useState(initialHearts);
  const [percentage, setPercentage] = useState(initialPercentage);
  const [challenges, setChallenges] = useState<ChallengeData[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | undefined>();
  const [status, setStatus] = useState<Status>("none");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (lesson) {
      const incompleteIndex = lesson.challenges.findIndex((c) => !c.completed);
      setActiveIndex(incompleteIndex >= 0 ? incompleteIndex : 0);
      setChallenges(lesson.challenges);
      
      // If all challenges are completed, show practice modal
      if (initialPercentage === 100 && incompleteIndex < 0) {
        openPracticeModal();
      }
    }
  }, [lesson, initialPercentage, openPracticeModal]);

  if (!lesson || !isClient) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  const activeChallenge = challenges[activeIndex];
  const options = activeChallenge?.challengeOptions || [];

  if (!activeChallenge) {
    return <ResultCard points={Math.round(percentage / 10) * 10} isPractice={isPractice} />;
  }

  const handleSelect = (id: number) => {
    if (status !== "none") return;
    setSelectedOption(id);
  };

  const handleCheck = async () => {
    if (!selectedOption) return;

    const selected = options.find((o) => o.id === selectedOption);
    const isCorrect = selected?.correct;

    if (status === "none") {
      if (isCorrect) {
        setStatus("correct");
        await upsertChallengeProgress(activeChallenge.id);

        const completedCount = challenges.filter((c, i) => 
          i < activeIndex ? c.completed : i === activeIndex
        ).length + 1;
        const newPercentage = Math.round((completedCount / challenges.length) * 100);
        setPercentage(newPercentage);

        setChallenges((prev) =>
          prev.map((c) => (c.id === activeChallenge.id ? { ...c, completed: true } : c))
        );
      } else {
        setStatus("wrong");
        
        if (!isPractice) {
          const result = await reduceHearts(activeChallenge.id);
          if (result?.error === "hearts") {
            openHeartsModal();
            return;
          }
          setHearts((prev) => Math.max(0, prev - 1));
        }
      }
    } else if (status === "correct") {
      const nextIndex = activeIndex + 1;
      if (nextIndex >= challenges.length) {
        setStatus("completed");
      } else {
        setActiveIndex(nextIndex);
        setSelectedOption(undefined);
        setStatus("none");
      }
    } else if (status === "wrong") {
      setSelectedOption(undefined);
      setStatus("none");
    }
  };

  if (status === "completed") {
    return <ResultCard points={Math.round(percentage / 10) * 10} isPractice={isPractice} />;
  }

  return (
    <>
      <LessonHeader percentage={percentage} hearts={hearts} />
      <main className="max-w-4xl mx-auto pt-10 pb-32 px-4 lg:px-6">
        <QuestionBubble question={activeChallenge.question} />
        <Challenge
          type={activeChallenge.type}
          question={activeChallenge.question}
          options={options}
          selectedOption={selectedOption}
          onSelect={handleSelect}
          status={status}
          disabled={status !== "none"}
        />
      </main>
      <LessonFooter
        status={status}
        onCheck={handleCheck}
        disabled={!selectedOption}
      />
    </>
  );
}
