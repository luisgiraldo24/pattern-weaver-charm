import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Calculator, TrendingUp, Settings } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", label: "Inicio", icon: Home },
  { to: "/calculadora", label: "Calcula", icon: Calculator },
  { to: "/progreso", label: "Progreso", icon: TrendingUp },
  { to: "/ajustes", label: "Ajustes", icon: Settings },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen bg-background">
      {/* Ambient glow */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 opacity-70"
        style={{ background: "var(--gradient-glow)" }}
        aria-hidden
      />
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col">
        <main className="flex-1 pb-28">{children}</main>

        <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-md">
          <div className="mx-3 mb-3 rounded-3xl border border-border/70 bg-card/85 px-2 py-2 shadow-card backdrop-blur-xl">
            <ul className="flex items-center justify-between">
              {navItems.map(({ to, label, icon: Icon }) => {
                const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
                return (
                  <li key={to} className="flex-1">
                    <Link
                      to={to}
                      className={cn(
                        "flex flex-col items-center gap-1 rounded-2xl py-2 text-[11px] font-semibold transition-colors",
                        active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-9 w-9 items-center justify-center rounded-xl transition-all",
                          active && "bg-primary/15 glow-flame",
                        )}
                      >
                        <Icon className="h-5 w-5" strokeWidth={2.4} />
                      </span>
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </div>
    </div>
  );
}
