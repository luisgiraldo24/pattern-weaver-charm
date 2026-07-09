import { Flame } from "lucide-react";
import { cn } from "@/lib/utils";

export function Wordmark({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-flame glow-flame">
        <Flame className="h-5 w-5 text-primary-foreground" strokeWidth={2.6} fill="currentColor" />
      </span>
      <span className="font-display text-2xl font-bold leading-none">
        <span className="text-foreground">Logi</span>
        <span className="text-primary">Lab</span>
      </span>
    </div>
  );
}
