import { createFileRoute, Link } from "@tanstack/react-router";
import { Flame, Trophy, Target, Zap } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { LogiBubble } from "@/components/LogiBubble";
import { modules } from "@/data/modules";

export const Route = createFileRoute("/progreso")({
  component: Progreso,
});

const completed = ["primera-ley", "segunda-ley"];

function Progreso() {
  const pct = Math.round((completed.length / modules.length) * 100);

  return (
    <AppShell>
      <header className="px-5 pt-6">
        <h1 className="font-display text-2xl font-bold">Tu progreso</h1>
        <p className="text-sm text-muted-foreground">Sigue avanzando con Logi</p>
      </header>

      <section className="mt-5 px-5">
        <div className="rounded-3xl border border-border/60 bg-gradient-surface p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Módulos completados</span>
            <span className="font-display text-lg font-bold text-primary">{pct}%</span>
          </div>
          <div className="mt-3 h-3 overflow-hidden rounded-full bg-secondary">
            <div className="h-full rounded-full bg-gradient-flame glow-flame" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <Metric icon={Trophy} label="Completados" value={`${completed.length}/${modules.length}`} />
            <Metric icon={Zap} label="Racha" value="4 días" />
            <Metric icon={Target} label="Precisión" value="92%" />
          </div>
        </div>
      </section>

      <section className="mt-6 px-5">
        <h2 className="mb-3 font-display text-lg font-bold">Módulos</h2>
        <div className="space-y-2.5">
          {modules.map((m) => {
            const done = completed.includes(m.slug);
            const Icon = m.icon;
            return (
              <Link
                key={m.slug}
                to="/modulo/$slug"
                params={{ slug: m.slug }}
                className="flex items-center gap-3 rounded-2xl border border-border/60 bg-card/70 p-3"
              >
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl bg-secondary ${m.tint}`}>
                  <Icon className="h-5 w-5" strokeWidth={2.4} />
                </span>
                <span className="flex-1 font-display font-semibold">{m.title}</span>
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    done ? "bg-primary/15 text-primary" : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {done ? "Completado" : "Pendiente"}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-6 px-5">
        <LogiBubble title="¡Vas genial!">
          Has comprendido muy bien la Primera y la Segunda Ley. Continúa con los ciclos termodinámicos para dominar el
          aire acondicionado. 🔥
        </LogiBubble>
      </section>
    </AppShell>
  );
}

function Metric({ icon: Icon, label, value }: { icon: typeof Flame; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border/50 bg-secondary/40 p-3 text-center">
      <Icon className="mx-auto h-5 w-5 text-accent" strokeWidth={2.4} />
      <p className="mt-1.5 font-display text-sm font-bold leading-none">{value}</p>
      <p className="mt-1 text-[10px] font-semibold text-muted-foreground">{label}</p>
    </div>
  );
}
