import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { ArrowLeft, Check, Heart } from "lucide-react";
import mascotExplain from "@/assets/logi-explain.png";
import { AppShell } from "@/components/AppShell";
import { getModule, modules } from "@/data/modules";

export const Route = createFileRoute("/modulo/$slug")({
  component: ModuloDetalle,
  notFoundComponent: NotFound,
  errorComponent: ErrorView,
});

function ModuloDetalle() {
  const { slug } = Route.useParams();
  const mod = getModule(slug);

  if (!mod) return <NotFound />;
  const Icon = mod.icon;

  return (
    <AppShell>
      <header className="flex items-center justify-between px-5 pt-6">
        <Link
          to="/"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/60 bg-card/60 text-muted-foreground"
          aria-label="Volver"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/60 bg-card/60 text-muted-foreground">
          <Heart className="h-5 w-5" />
        </span>
      </header>

      <section className="px-5 pt-4">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-surface p-6 shadow-card">
          <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-primary/25 blur-3xl animate-ember" aria-hidden />
          <span className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary ${mod.tint}`}>
            <Icon className="h-7 w-7" strokeWidth={2.4} />
          </span>
          <h1 className="mt-4 font-display text-2xl font-bold leading-tight">{mod.title}</h1>
          <p className="text-sm text-muted-foreground">{mod.subtitle}</p>
          <p className="mt-3 text-sm leading-relaxed text-foreground/90">{mod.summary}</p>
        </div>
      </section>

      <section className="mt-5 px-5">
        <h2 className="mb-3 font-display text-lg font-bold">Puntos clave</h2>
        <div className="space-y-2.5">
          {mod.points.map((p) => (
            <div key={p} className="flex items-start gap-3 rounded-2xl border border-border/60 bg-card/70 p-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Check className="h-4 w-4" strokeWidth={3} />
              </span>
              <p className="text-sm leading-snug">{p}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 px-5">
        <div className="flex items-start gap-3 rounded-3xl border border-border/60 bg-card/70 p-4">
          <img
            src={mascotExplain}
            alt="Logi explicando"
            width={1024}
            height={1024}
            loading="lazy"
            className="h-16 w-16 shrink-0 drop-shadow-[0_6px_16px_rgba(255,122,26,0.4)]"
          />
          <p className="pt-1 text-sm leading-snug text-muted-foreground">
            <span className="font-display font-semibold text-foreground">¡Excelente!</span> Cuando domines este concepto,
            pruébalo en la calculadora para ver cómo influye en la carga térmica real.
          </p>
        </div>
      </section>

      <section className="mt-6 px-5">
        <Link
          to="/calculadora"
          className="flex w-full items-center justify-center rounded-2xl bg-gradient-flame py-3.5 font-display text-lg font-semibold text-primary-foreground glow-flame transition-transform active:scale-[0.98]"
        >
          Aplicar en la calculadora
        </Link>
      </section>

      <section className="mt-6 px-5">
        <p className="mb-2 text-xs font-semibold text-muted-foreground">Otros módulos</p>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {modules
            .filter((m) => m.slug !== mod.slug)
            .map((m) => (
              <Link
                key={m.slug}
                to="/modulo/$slug"
                params={{ slug: m.slug }}
                className="shrink-0 rounded-xl border border-border/60 bg-card/60 px-3 py-2 text-xs font-semibold text-muted-foreground"
              >
                {m.title}
              </Link>
            ))}
        </div>
      </section>
    </AppShell>
  );
}

function NotFound() {
  return (
    <AppShell>
      <div className="flex flex-col items-center px-6 pt-24 text-center">
        <h1 className="font-display text-2xl font-bold">Módulo no encontrado</h1>
        <p className="mt-2 text-sm text-muted-foreground">Ese tema aún no existe en LogiLab.</p>
        <Link to="/" className="mt-6 rounded-2xl bg-gradient-flame px-6 py-3 font-display font-semibold text-primary-foreground glow-flame">
          Volver al inicio
        </Link>
      </div>
    </AppShell>
  );
}

function ErrorView({ reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  return (
    <AppShell>
      <div className="flex flex-col items-center px-6 pt-24 text-center">
        <h1 className="font-display text-xl font-bold">No se pudo cargar el módulo</h1>
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="mt-6 rounded-2xl bg-gradient-flame px-6 py-3 font-display font-semibold text-primary-foreground glow-flame"
        >
          Reintentar
        </button>
      </div>
    </AppShell>
  );
}
