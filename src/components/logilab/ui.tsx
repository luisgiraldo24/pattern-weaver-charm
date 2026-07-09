import { Flame, ChevronLeft, Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { STEPS, useLogiLab } from "@/lib/logilab/store";

/** LogiLab wordmark: "Logi" white + "Lab" orange with a flame. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <div className={cn("inline-flex items-center gap-1.5 font-display font-bold", className)}>
      <Flame className="h-[1.1em] w-[1.1em] text-primary" fill="currentColor" />
      <span className="text-foreground">
        Logi<span className="text-primary">Lab</span>
      </span>
    </div>
  );
}

/** Top bar with back button and progress across the capture flow. */
export function ProgressHeader() {
  const { step, back } = useLogiLab();
  // Capture flow spans steps 1..8 (general → summary). Results/how are outside.
  const captureStart = 1;
  const captureEnd = 8;
  const inCapture = step >= captureStart && step <= captureEnd;
  const pct = inCapture
    ? Math.round(((step - captureStart + 1) / (captureEnd - captureStart + 1)) * 100)
    : 0;

  return (
    <header className="sticky top-0 z-20 border-b border-border/50 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-xl items-center gap-3 px-4 py-3">
        {step > 0 && (
          <button
            onClick={back}
            aria-label="Atrás"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border/60 bg-card text-foreground transition active:scale-95"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}
        <Wordmark className="text-lg" />
        {inCapture && (
          <span className="ml-auto text-xs font-semibold text-muted-foreground">
            {pct}%
          </span>
        )}
      </div>
      {inCapture && (
        <div className="h-1 w-full bg-secondary/60">
          <div
            className="h-full bg-gradient-flame transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      )}
    </header>
  );
}

interface WizardFooterProps {
  onContinue: () => void;
  disabled?: boolean;
  label?: string;
  hint?: string;
}

/** Sticky footer with the pill "Continuar" button. */
export function WizardFooter({ onContinue, disabled, label = "Continuar", hint }: WizardFooterProps) {
  return (
    <div className="sticky bottom-0 z-20 border-t border-border/50 bg-background/90 px-4 pb-5 pt-3 backdrop-blur-md">
      <div className="mx-auto max-w-xl">
        {hint && disabled && (
          <p className="mb-2 text-center text-xs font-semibold text-destructive">{hint}</p>
        )}
        <PillButton onClick={onContinue} disabled={disabled} className="w-full">
          {label}
        </PillButton>
      </div>
    </div>
  );
}

export function PillButton({
  children,
  className,
  variant = "primary",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
}) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-display text-base font-bold transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40",
        variant === "primary" &&
          "bg-gradient-flame text-primary-foreground shadow-[0_10px_26px_-10px_rgba(255,122,26,0.8)]",
        variant === "ghost" &&
          "border border-border/70 bg-card text-foreground",
        className,
      )}
    >
      {children}
    </button>
  );
}

/** Standard rounded content card. */
export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[20px] border border-border/50 bg-card/80 p-4 shadow-card",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function StepTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="space-y-1">
      <h1 className="font-display text-2xl font-bold text-foreground">{title}</h1>
      {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

interface SelectableProps {
  selected: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SelectableCard({ selected, onClick, icon, title, subtitle, className }: SelectableProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 rounded-2xl border p-3 text-left transition active:scale-[0.98]",
        selected
          ? "border-primary bg-primary/10 shadow-[0_0_0_1px_var(--primary)]"
          : "border-border/50 bg-card/70",
        className,
      )}
    >
      {icon && <span className="text-2xl">{icon}</span>}
      <span className="min-w-0 flex-1">
        <span className="block font-display font-semibold text-foreground">{title}</span>
        {subtitle && <span className="block text-xs text-muted-foreground">{subtitle}</span>}
      </span>
      <span
        className={cn(
          "grid h-5 w-5 shrink-0 place-items-center rounded-full border",
          selected ? "border-primary bg-primary text-primary-foreground" : "border-border",
        )}
      >
        {selected && <span className="h-2 w-2 rounded-full bg-current" />}
      </span>
    </button>
  );
}

interface NumberStepperProps {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  label?: string;
}

export function NumberStepper({ value, onChange, min = 0, max = 999, label }: NumberStepperProps) {
  const set = (v: number) => onChange(Math.max(min, Math.min(max, v)));
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => set(value - 1)}
        disabled={value <= min}
        aria-label={`Restar ${label ?? ""}`}
        className="grid h-9 w-9 place-items-center rounded-full border border-border/60 bg-secondary/60 text-foreground transition active:scale-90 disabled:opacity-30"
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className="w-9 text-center font-display text-lg font-bold text-foreground">{value}</span>
      <button
        onClick={() => set(value + 1)}
        aria-label={`Sumar ${label ?? ""}`}
        className="grid h-9 w-9 place-items-center rounded-full border border-border/60 bg-secondary/60 text-foreground transition active:scale-90"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

interface NumberFieldProps {
  label: string;
  unit: string;
  value: number;
  onChange: (v: number) => void;
  step?: number;
  min?: number;
  error?: string;
  placeholder?: string;
}

export function NumberField({ label, unit, value, onChange, step = 0.1, min = 0, error, placeholder }: NumberFieldProps) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-semibold text-muted-foreground">{label}</span>
      <div
        className={cn(
          "flex items-center rounded-xl border bg-secondary/50 focus-within:border-primary",
          error ? "border-destructive" : "border-input",
        )}
      >
        <input
          type="number"
          inputMode="decimal"
          value={Number.isFinite(value) && value !== 0 ? value : value === 0 ? "" : ""}
          min={min}
          step={step}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value === "" ? 0 : parseFloat(e.target.value))}
          className="w-full bg-transparent px-3 py-2.5 font-display font-semibold text-foreground outline-none"
        />
        <span className="px-3 text-xs font-semibold text-muted-foreground">{unit}</span>
      </div>
      {error && <span className="text-xs font-semibold text-destructive">{error}</span>}
    </label>
  );
}

/** Small step dots indicator (used on welcome). */
export function StepDots() {
  const { step } = useLogiLab();
  return (
    <div className="flex items-center justify-center gap-1.5">
      {STEPS.map((s, i) => (
        <span
          key={s.key}
          className={cn(
            "h-1.5 rounded-full transition-all",
            i === step ? "w-5 bg-primary" : "w-1.5 bg-border",
          )}
        />
      ))}
    </div>
  );
}
