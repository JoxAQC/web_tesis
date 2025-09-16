import { BarChart3 } from 'lucide-react';

export default function Loading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-background z-50">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-16 w-16">
          <BarChart3 className="h-16 w-16 text-primary animate-pulse" />
        </div>
        <p className="text-lg font-medium text-muted-foreground animate-pulse">
          Analyzing Reviews...
        </p>
      </div>
    </div>
  );
}
