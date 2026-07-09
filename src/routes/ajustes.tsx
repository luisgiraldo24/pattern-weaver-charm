import { createFileRoute } from "@tanstack/react-router";
import { Bell, Moon, Info, HelpCircle, ChevronRight, Ruler } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Wordmark } from "@/components/Wordmark";

export const Route = createFileRoute("/ajustes")({
  component: Ajustes,
});

const groups = [
  {
    title: "Preferencias",
    items: [
      { icon: Moon, label: "Tema oscuro", hint: "Activado" },
      { icon: Bell, label: "Notificaciones", hint: "Diarias" },
      { icon: Ruler, label: "Unidades", hint: "SI · BTU/h" },
    ],
  },
  {
    title: "Acerca de",
    items: [
      { icon: Info, label: "Sobre LogiLab", hint: "" },
      { icon: HelpCircle, label: "Ayuda y soporte", hint: "" },
    ],
  },
];

function Ajustes() {
  return (
    <AppShell>
      <header className="px-5 pt-6">
        <h1 className="font-display text-2xl font-bold">Ajustes</h1>
        <p className="text-sm text-muted-foreground">Personaliza tu experiencia</p>
      </header>

      <section className="mt-5 px-5">
        <div className="flex items-center gap-4 rounded-3xl border border-border/60 bg-gradient-surface p-5 shadow-card">
          <Wordmark />
          <span className="ml-auto rounded-full border border-border/60 bg-card/60 px-3 py-1 text-xs font-semibold text-muted-foreground">
            v1.0
          </span>
        </div>
      </section>

      {groups.map((g) => (
        <section key={g.title} className="mt-6 px-5">
          <h2 className="mb-3 font-display text-sm font-bold text-muted-foreground">{g.title}</h2>
          <div className="overflow-hidden rounded-2xl border border-border/60 bg-card/70">
            {g.items.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`flex items-center gap-3 p-3.5 ${i > 0 ? "border-t border-border/50" : ""}`}
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-primary">
                    <Icon className="h-4.5 w-4.5" strokeWidth={2.4} />
                  </span>
                  <span className="flex-1 text-sm font-semibold">{item.label}</span>
                  {item.hint && <span className="text-xs text-muted-foreground">{item.hint}</span>}
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </div>
              );
            })}
          </div>
        </section>
      ))}

      <p className="mt-8 px-6 text-center text-[11px] text-muted-foreground/70">
        LogiLab — Termodinámica Interactiva 🔥
      </p>
    </AppShell>
  );
}
