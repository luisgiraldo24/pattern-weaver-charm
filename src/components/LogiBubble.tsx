import mascot from "@/assets/logi-mascot.png";
import { cn } from "@/lib/utils";

interface LogiBubbleProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
  size?: "sm" | "md";
}

/** Logi the flame mascot delivering a didactic tip. */
export function LogiBubble({ children, title, className, size = "md" }: LogiBubbleProps) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-2xl border border-border/60 bg-card/70 p-3 backdrop-blur-sm",
        className,
      )}
    >
      <img
        src={mascot}
        alt="Logi, el asistente"
        width={1024}
        height={1024}
        loading="lazy"
        className={cn("shrink-0 drop-shadow-[0_4px_12px_rgba(255,122,26,0.35)]", size === "sm" ? "h-10 w-10" : "h-12 w-12")}
      />
      <div className="pt-0.5 text-sm leading-snug text-muted-foreground">
        {title && <p className="mb-0.5 font-display font-semibold text-foreground">{title}</p>}
        {children}
      </div>
    </div>
  );
}
