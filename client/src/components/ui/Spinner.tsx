export function Spinner({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <div
      className={`inline-block animate-spin rounded-full border-[3px] border-primary-200 border-t-primary-600 dark:border-primary-900 dark:border-t-primary-400 ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
}
