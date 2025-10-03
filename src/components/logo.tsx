import { Layers } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 font-bold text-lg text-primary", className)}>
      <Layers className="h-6 w-6" />
      <span>SHIGLOBAL</span>
    </div>
  );
}
