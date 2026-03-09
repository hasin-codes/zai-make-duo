export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center gap-1">
      <span className="size-2 rounded-full bg-current animate-pulse" />
      <span className="size-2 rounded-full bg-current animate-pulse [animation-delay:0.15s]" />
      <span className="size-2 rounded-full bg-current animate-pulse [animation-delay:0.3s]" />
    </div>
  );
}
