interface FeedWrapperProps {
  children: React.ReactNode;
}

export function FeedWrapper({ children }: FeedWrapperProps) {
  return (
    <div className="flex-1 flex flex-col items-start pt-6 pb-20">
      {children}
    </div>
  );
}
