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
import { useExitModal } from "@/store/use-exit-modal";

export default function ExitModal() {
  const router = useRouter();
  const { isOpen, close } = useExitModal();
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
            src="/mascot_sad.svg"
            alt="Mascot"
            width={80}
            height={80}
            className="mb-4"
          />
          <DialogTitle className="text-center text-xl font-bold">
            Wait, don't go!
          </DialogTitle>
          <DialogDescription className="text-center text-base">
            You're about to leave the lesson. Are you sure?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex flex-col gap-2 mt-4">
          <Button
            variant="primary"
            className="w-full"
            onClick={close}
          >
            Keep learning
          </Button>
          <Button
            variant="dangerOutline"
            className="w-full"
            onClick={() => {
              close();
              router.push("/learn");
            }}
          >
            End session
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
