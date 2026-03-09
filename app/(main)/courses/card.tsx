import { Check } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface CardProps {
  title: string;
  id: number;
  imageSrc: string;
  onClick: (id: number) => void;
  disabled?: boolean;
  active?: boolean;
}

export function Card({
  title,
  id,
  imageSrc,
  onClick,
  disabled,
  active,
}: CardProps) {
  return (
    <div
      onClick={() => onClick(id)}
      className={cn(
        "h-full min-h-[217px] min-w-[200px] cursor-pointer rounded-xl border-2 border-slate-200 border-b-4 p-4 hover:bg-slate-50 transition flex flex-col items-center justify-center gap-4",
        disabled && "pointer-events-none opacity-50"
      )}
    >
      <div className="relative">
        {active && (
          <div className="absolute -top-2 -right-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-green-500">
            <Check className="h-4 w-4 font-bold text-white stroke-[3]" />
          </div>
        )}
        <Image
          src={imageSrc}
          alt={title}
          width={80}
          height={80}
          className="rounded-lg drop-shadow-md border border-slate-100"
        />
      </div>
      <h3 className="text-center font-bold text-slate-800">{title}</h3>
    </div>
  );
}
