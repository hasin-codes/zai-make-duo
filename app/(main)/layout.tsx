import { Sidebar } from "@/components/sidebar";
import HeartsModal from "@/components/modals/hearts-modal";
import PracticeModal from "@/components/modals/practice-modal";
import ExitModal from "@/components/modals/exit-modal";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Sidebar />
      <main className="min-h-screen lg:pl-64 pt-12">
        <div className="h-full">{children}</div>
      </main>
      <HeartsModal />
      <PracticeModal />
      <ExitModal />
    </>
  );
}
