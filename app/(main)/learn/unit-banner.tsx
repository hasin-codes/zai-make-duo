import Link from "next/link";
import { Notebook } from "lucide-react";
import { Button } from "@/components/ui/button";

interface UnitBannerProps {
  title: string;
  description: string;
}

export function UnitBanner({ title, description }: UnitBannerProps) {
  return (
    <div className="w-full rounded-xl bg-primary p-5 text-white flex items-center justify-between">
      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="text-lg">{description}</p>
      </div>
      <Link href="/lesson" className="hidden lg:flex">
        <Button variant="secondary" className="border-b-4 gap-x-2">
          <Notebook className="h-5 w-5" />
          Continue
        </Button>
      </Link>
    </div>
  );
}
