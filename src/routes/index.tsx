import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, Sparkles } from "lucide-react";
import mascot from "@/assets/logi-mascot.png";
import { AppShell } from "@/components/AppShell";
import { Wordmark } from "@/components/Wordmark";
import { LogiBubble } from "@/components/LogiBubble";
import { modules, featureNav } from "@/data/modules";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <AppShell>
      {/* Header */}
      <header className="flex items-center justify-between px-5 pt-6">
        <Wordmark />
        <span className="rounded-full border border-border/60 bg-card/60 px-3 py-1 text-xs font-semibold text-muted-foreground">
          Termodinámica
        </span>
      </header>

      {/* Hero */}
      <section className="relative px-5 pt-4">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-surface p-6 shadow-card">
          <div
            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/25 blur-3xl animate-ember"
            aria-hidden
          />
          <div className="relative flex flex-col items-center text-center">
            <img
              src={mascot}
              alt="Logi, la mascota de LogiLab"
              width={1024}
              height={1024}
              className="h-36 w-36 animate-float drop-shadow-[0_10px_30px_rgba(255,122,26,0.45)]"
            />
            <h1 className="mt-2 font-display text-3xl font-bold leading-tight">
              Descubre la Termodinámica
            </h1>
            <p className="mt-1 text-base">
              <span className="text-gradient-flame font-display text-xl font-semibold">paso a paso.</span>
            </p>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Soy <span className="font-semibold text-foreground">Logi</span> 🔥 y te acompaño a entender la teoría
              mientras dimensionas equipos de aire acondicionado reales.
            </p>
            <Link
              to="/calculadora"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-flame py-3.5 font-display text-lg font-semibold text-primary-foreground glow-flame transition-transform active:scale-[0.98]"
            >
              Comenzar
              <ChevronRight className="h-5 w-5" strokeWidth={2.6} />
            </Link>
          </div>
        </div>
      </section>

      {/* Quick actions */}
      <section className="mt-6 px-5">
        <div className="grid grid-cols-4 gap-2">
          {featureNav.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-2 rounded-2xl border border-border/50 bg-card/60 py-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/12 text-primary">
                <Icon className="h-5 w-5" strokeWidth={2.4} />
              </span>
              <span className="text-[11px] font-semibold text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Modules */}
      <section className="mt-7 px-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold">Módulos</h2>
          <span className="flex items-center gap-1 text-xs font-semibold text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-spark" /> {modules.length} temas
          </span>
        </div>
        <div className="space-y-2.5">
          {modules.map(({ slug, title, subtitle, icon: Icon, tint }) => (
            <Link
              key={slug}
              to="/modulo/$slug"
              params={{ slug }}
              className="group flex items-center gap-3 rounded-2xl border border-border/60 bg-card/70 p-3 transition-all hover:border-primary/50 active:scale-[0.99]"
            >
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl bg-secondary ${tint}`}>
                <Icon className="h-5 w-5" strokeWidth={2.4} />
              </span>
              <div className="flex-1">
                <p className="font-display font-semibold leading-tight">{title}</p>
                <p className="text-xs text-muted-foreground">{subtitle}</p>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </section>

      {/* Logi tip */}
      <section className="mt-7 px-5">
        <LogiBubble title="¿Sabías que...?">
          El calor que <span className="font-semibold text-foreground">entra</span> a un sistema se considera positivo
          (+). Ese es el punto de partida para calcular la carga térmica de un recinto.
        </LogiBubble>
      </section>
    </AppShell>
  );
}
