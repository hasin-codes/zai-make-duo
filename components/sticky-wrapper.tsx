interface StickyWrapperProps {
  children: React.ReactNode;
}

export function StickyWrapper({ children }: StickyWrapperProps) {
  return (
    <div className="hidden lg:block w-[368px] sticky bottom-6 mb-6">
      <div className="sticky top-20 h-[calc(100vh-120px)] flex flex-col gap-6">
        {children}
      </div>
    </div>
  );
}
