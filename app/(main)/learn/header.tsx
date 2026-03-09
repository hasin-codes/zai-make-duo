import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  return (
    <header className="sticky top-0 bg-white border-b border-slate-200 pb-4 lg:pt-4 lg:-mt-4 lg:z-50">
      <div className="flex items-center justify-between">
        <Link href="/courses">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-5 w-5 stroke-[2.5] text-slate-500" />
          </Button>
        </Link>

        <h1 className="font-bold text-lg">{title}</h1>

        <div />
      </div>
    </header>
  );
}
