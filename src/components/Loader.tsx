export function Loading() {
  return (
    <div className="flex h-[calc(100vh-64px)] w-full items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 dark:border-gray-700" />
          <div className="absolute inset-0 h-12 w-12 animate-spin rounded-full border-4 border-transparent border-t-primary" style={{ animationDuration: '1.5s' }} />
        </div>
        <p className="text-sm font-medium text-muted-foreground animate-pulse">
          Loading, please wait...
        </p>
      </div>
    </div>
  );
}