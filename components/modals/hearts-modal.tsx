"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useHeartsModal } from "@/store/use-hearts-modal";

export default function HeartsModal() {
  const router = useRouter();
  const { isOpen, close } = useHeartsModal();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  return (
    <Dialog open={isOpen} onOpenChange={close}>
      <DialogContent className="max-w-md">
        <DialogHeader className="flex flex-col items-center">
          <Image
            src="/mascot_bad.svg"
            alt="Mascot"
            width={80}
            height={80}
            className="mb-4"
          />
          <DialogTitle className="text-center text-xl font-bold">
            You ran out of hearts!
          </DialogTitle>
          <DialogDescription className="text-center text-base">
            You can get unlimited hearts by visiting the store.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex flex-col gap-2 mt-4">
          <Button
            variant="primary"
            className="w-full"
            onClick={() => {
              close();
              router.push("/store");
            }}
          >
            Get Unlimited Hearts
          </Button>
          <Button
            variant="primaryOutline"
            className="w-full"
            onClick={close}
          >
            No thanks
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
