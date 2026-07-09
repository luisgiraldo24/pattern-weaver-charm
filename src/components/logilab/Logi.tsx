import mascot from "@/assets/logi-mascot.png";
import explain from "@/assets/logi-explain.png";
import { cn } from "@/lib/utils";

export type LogiExpression =
  | "feliz"
  | "curioso"
  | "pensativo"
  | "sorprendido"
  | "explicando"
  | "motivando"
  | "recordando"
  | "celebrando";

const EXPRESSION: Record<
  LogiExpression,
  { img: string; badge: string; ring: string }
> = {
  feliz: { img: mascot, badge: "😄", ring: "shadow-[0_8px_30px_-8px_rgba(255,122,26,0.55)]" },
  curioso: { img: mascot, badge: "🤔", ring: "shadow-[0_8px_30px_-8px_rgba(255,179,71,0.55)]" },
  pensativo: { img: explain, badge: "💭", ring: "shadow-[0_8px_30px_-8px_rgba(255,179,71,0.5)]" },
  sorprendido: { img: mascot, badge: "😲", ring: "shadow-[0_8px_30px_-8px_rgba(255,236,122,0.6)]" },
  explicando: { img: explain, badge: "☝️", ring: "shadow-[0_8px_30px_-8px_rgba(255,122,26,0.55)]" },
  motivando: { img: mascot, badge: "👏", ring: "shadow-[0_8px_30px_-8px_rgba(255,122,26,0.6)]" },
  recordando: { img: explain, badge: "🫧", ring: "shadow-[0_8px_30px_-8px_rgba(255,179,71,0.5)]" },
  celebrando: { img: mascot, badge: "✨", ring: "shadow-[0_10px_36px_-6px_rgba(255,236,122,0.65)]" },
};

interface LogiProps {
  expression?: LogiExpression;
  size?: number;
  float?: boolean;
  showBadge?: boolean;
  className?: string;
}

export function Logi({
  expression = "feliz",
  size = 96,
  float = false,
  showBadge = true,
  className,
}: LogiProps) {
  const e = EXPRESSION[expression];
  return (
    <div className={cn("relative inline-block", float && "animate-float", className)}>
      <img
        src={e.img}
        alt={`Logi (${expression})`}
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className={cn("select-none rounded-full", e.ring)}
        draggable={false}
      />
      {showBadge && (
        <span
          className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full border border-border/70 bg-card text-sm shadow-md"
          aria-hidden
        >
          {e.badge}
        </span>
      )}
    </div>
  );
}

interface LogiTipProps {
  children: React.ReactNode;
  title?: string;
  expression?: LogiExpression;
  className?: string;
}

/** Chat-style bubble anchored to Logi on the left. */
export function LogiTip({ children, title, expression = "explicando", className }: LogiTipProps) {
  return (
    <div className={cn("flex items-start gap-3", className)}>
      <Logi expression={expression} size={52} showBadge={false} float />
      <div className="relative flex-1 rounded-2xl rounded-tl-sm border border-border/60 bg-card/80 p-3 text-sm leading-snug text-muted-foreground backdrop-blur-sm">
        {title && <p className="mb-0.5 font-display font-semibold text-foreground">{title}</p>}
        {children}
      </div>
    </div>
  );
}
