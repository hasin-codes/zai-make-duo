import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Promo() {
  return (
    <div className="border-2 rounded-xl p-4 space-y-4">
      <div className="flex items-center gap-x-2">
        <Image src="/unlimited.svg" alt="Unlimited" width={26} height={26} />
        <h3 className="font-bold text-lg">Upgrade to Pro</h3>
      </div>
      <p className="text-muted-foreground text-sm">
        Get unlimited hearts and more!
      </p>
      <Link href="/shop" className="w-full">
        <Button variant="super" className="w-full">
          Upgrade today
        </Button>
      </Link>
    </div>
  );
}
