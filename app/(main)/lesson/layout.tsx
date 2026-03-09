import ExitModal from "@/components/modals/exit-modal";

export default function LessonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-white">
      {children}
      <ExitModal />
    </div>
  );
}
