"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navItems = [
  { label: "Learn", href: "/learn", iconSrc: "/learn.svg" },
  { label: "Leaderboard", href: "/leaderboard", iconSrc: "/leaderboard.svg" },
  { label: "Quests", href: "/quests", iconSrc: "/quests.svg" },
  { label: "Shop", href: "/shop", iconSrc: "/shop.svg" },
];

function SidebarItem({
  label,
  href,
  iconSrc,
}: {
  label: string;
  href: string;
  iconSrc: string;
}) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link href={href} className="w-full">
      <Button
        variant="default"
        className={cn(
          "w-full justify-start gap-3 h-14 px-4 py-3",
          isActive && "bg-slate-100 border-slate-300"
        )}
      >
        <Image src={iconSrc} alt={label} width={32} height={32} />
        <span className="text-lg">{label}</span>
      </Button>
    </Link>
  );
}

function SidebarContent() {
  return (
    <>
      {/* Logo */}
      <Link
        href="/learn"
        className="flex items-center gap-3 py-6 px-2"
      >
        <Image src="/mascot.svg" alt="Mascot" width={40} height={40} />
        <h1 className="text-2xl font-extrabold tracking-wide text-primary">
          Duolingo
        </h1>
      </Link>

      {/* Nav */}
      <nav className="flex flex-1 flex-col gap-2">
        {navItems.map((item) => (
          <SidebarItem key={item.href} {...item} />
        ))}
      </nav>
    </>
  );
}

export function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile sidebar on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Mobile header with hamburger */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-12 border-b border-slate-200 bg-white z-40 flex items-center px-4">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger className="p-2 hover:bg-slate-100 rounded-lg">
            <Menu className="h-5 w-5" />
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-4" showCloseButton={false}>
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </header>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed top-0 left-0 h-full w-64 flex-col border-r border-slate-200 bg-white px-4">
        <SidebarContent />
      </aside>
    </>
  );
}
