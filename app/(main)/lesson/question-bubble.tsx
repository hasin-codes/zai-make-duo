import Image from "next/image";
import { cn } from "@/lib/utils";

interface QuestionBubbleProps {
  question: string;
}

export function QuestionBubble({ question }: QuestionBubbleProps) {
  return (
    <div className="flex items-start gap-x-4 mb-6">
      <Image
        src="/mascot.svg"
        alt="Mascot"
        width={60}
        height={60}
        className="hidden lg:block"
      />
      <div className="relative flex-1">
        <div className="min-h-[80px] bg-white border-2 rounded-xl p-4 lg:p-6 text-lg lg:text-xl font-medium shadow-sm">
          {question}
        </div>
        <div className="absolute -left-3 top-4 w-0 h-0 border-t-[8px] border-t-transparent border-r-[12px] border-r-white border-b-[8px] border-b-transparent hidden lg:block" />
      </div>
    </div>
  );
}
