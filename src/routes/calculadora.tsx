import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Wind, Flame, RotateCcw } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { LogiBubble } from "@/components/LogiBubble";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/calculadora")({
  component: Calculadora,
});

const AC_SIZES = [9000, 12000, 18000, 24000, 30000, 36000, 48000, 60000];

interface FieldProps {
  label: string;
  unit: string;
  value: number;
  onChange: (v: number) => void;
  step?: number;
  min?: number;
}

function Field({ label, unit, value, onChange, step = 1, min = 0 }: FieldProps) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-semibold text-muted-foreground">{label}</span>
      <div className="flex items-center rounded-xl border border-input bg-secondary/60 focus-within:border-primary">
        <input
          type="number"
          inputMode="decimal"
          value={Number.isFinite(value) ? value : ""}
          min={min}
          step={step}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          className="w-full bg-transparent px-3 py-2.5 font-display font-semibold text-foreground outline-none"
        />
        <span className="px-3 text-xs font-semibold text-muted-foreground">{unit}</span>
      </div>
    </label>
  );
}

function Calculadora() {
  const [largo, setLargo] = useState(4);
  const [ancho, setAncho] = useState(3.6);
  const [alto, setAlto] = useState(2.5);
  const [te, setTe] = useState(32);
  const [ti, setTi] = useState(24);
  const [personas, setPersonas] = useState(3);
  const [ventanas, setVentanas] = useState(2);
  const [equipos, setEquipos] = useState(300);

  const r = useMemo(() => {
    const areaPiso = largo * ancho;
    const areaParedes = 2 * (largo + ancho) * alto;
    const volumen = areaPiso * alto;
    const dT = Math.max(te - ti, 0);

    const qPersonas = personas * 130; // 75 sensible + 55 latente
    const qEquipos = equipos;
    const qIluminacion = areaPiso * 12; // ~12 W/m²
    const qParedes = 1.8 * areaParedes * dT; // U·A·ΔT
    const qVentanas = ventanas * 1.5 * (180 + 5.8 * dT); // solar + conducción
    const qInfiltracion = 0.33 * volumen * 0.5 * dT; // C·V·ACH·ΔT

    const partes = [
      { key: "Personas", value: qPersonas, color: "var(--flame)" },
      { key: "Equipos", value: qEquipos, color: "var(--accent)" },
      { key: "Iluminación", value: qIluminacion, color: "var(--spark)" },
      { key: "Paredes", value: qParedes, color: "var(--ember)" },
      { key: "Ventanas", value: qVentanas, color: "oklch(0.68 0.16 55)" },
      { key: "Infiltración", value: qInfiltracion, color: "oklch(0.6 0.05 285)" },
    ];
    const totalW = partes.reduce((s, p) => s + p.value, 0);
    const btu = totalW * 3.412;
    const tr = btu / 12000;
    const recomendado = AC_SIZES.find((s) => s >= btu) ?? AC_SIZES[AC_SIZES.length - 1];

    return { areaPiso, volumen, dT, partes, totalW, btu, tr, recomendado };
  }, [largo, ancho, alto, te, ti, personas, ventanas, equipos]);

  const reset = () => {
    setLargo(4);
    setAncho(3.6);
    setAlto(2.5);
    setTe(32);
    setTi(24);
    setPersonas(3);
    setVentanas(2);
    setEquipos(300);
  };

  const maxPart = Math.max(...r.partes.map((p) => p.value), 1);

  return (
    <AppShell>
      <header className="flex items-center justify-between px-5 pt-6">
        <div>
          <h1 className="font-display text-2xl font-bold">Carga Térmica</h1>
          <p className="text-sm text-muted-foreground">Dimensiona tu aire acondicionado</p>
        </div>
        <button
          onClick={reset}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/60 bg-card/60 text-muted-foreground transition-colors hover:text-foreground"
          aria-label="Reiniciar"
        >
          <RotateCcw className="h-5 w-5" />
        </button>
      </header>

      {/* Inputs */}
      <section className="mt-5 px-5">
        <div className="rounded-3xl border border-border/60 bg-card/70 p-4 shadow-card">
          <p className="mb-3 font-display font-semibold">Dimensiones del recinto</p>
          <div className="grid grid-cols-3 gap-2.5">
            <Field label="Largo" unit="m" value={largo} step={0.1} onChange={setLargo} />
            <Field label="Ancho" unit="m" value={ancho} step={0.1} onChange={setAncho} />
            <Field label="Altura" unit="m" value={alto} step={0.1} onChange={setAlto} />
          </div>

          <p className="mb-3 mt-5 font-display font-semibold">Condiciones y cargas</p>
          <div className="grid grid-cols-2 gap-2.5">
            <Field label="Temp. exterior" unit="°C" value={te} onChange={setTe} />
            <Field label="Temp. interior" unit="°C" value={ti} onChange={setTi} />
            <Field label="Personas" unit="pers" value={personas} onChange={setPersonas} />
            <Field label="Ventanas" unit="vent" value={ventanas} onChange={setVentanas} />
            <Field label="Equipos eléctr." unit="W" value={equipos} step={10} onChange={setEquipos} />
            <div className="flex flex-col justify-end gap-1.5">
              <span className="text-xs font-semibold text-muted-foreground">Volumen</span>
              <div className="rounded-xl border border-border/50 bg-secondary/40 px-3 py-2.5 font-display font-semibold">
                {r.volumen.toFixed(1)} m³
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Result */}
      <section className="mt-5 px-5">
        <div className="relative overflow-hidden rounded-3xl border border-primary/40 bg-gradient-surface p-5 shadow-card">
          <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/25 blur-3xl" aria-hidden />
          <div className="relative">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Flame className="h-4 w-4 text-primary" fill="currentColor" /> Carga térmica total
            </div>
            <div className="mt-1 flex items-end gap-3">
              <span className="text-gradient-flame font-display text-4xl font-bold">
                {Math.round(r.totalW).toLocaleString("es")}
              </span>
              <span className="pb-1 font-display text-lg text-muted-foreground">W</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <Stat label="BTU/h" value={Math.round(r.btu).toLocaleString("es")} />
              <Stat label="Toneladas" value={r.tr.toFixed(2)} />
              <Stat label="ΔT" value={`${r.dT}°C`} />
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-accent/40 bg-accent/10 p-3">
              <Wind className="h-6 w-6 shrink-0 text-accent" strokeWidth={2.4} />
              <p className="text-sm">
                Equipo recomendado:{" "}
                <span className="font-display font-bold text-foreground">
                  {r.recomendado.toLocaleString("es")} BTU/h
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Breakdown */}
      <section className="mt-5 px-5">
        <div className="rounded-3xl border border-border/60 bg-card/70 p-4">
          <p className="mb-3 font-display font-semibold">Desglose de la carga</p>
          <div className="space-y-2.5">
            {r.partes.map((p) => (
              <div key={p.key}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-semibold text-muted-foreground">{p.key}</span>
                  <span className="font-display font-semibold text-foreground">{Math.round(p.value)} W</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-secondary">
                  <div
                    className={cn("h-full rounded-full transition-all")}
                    style={{ width: `${(p.value / maxPart) * 100}%`, background: p.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logi explanation */}
      <section className="mt-5 px-5">
        <LogiBubble title="Fundamento físico">
          En estado estacionario, la Primera Ley exige que{" "}
          <span className="font-semibold text-foreground">Qextraída = Qentrada</span>. Sumo todas las fuentes de calor
          del recinto para saber cuánta energía debe retirar tu equipo cada segundo.
        </LogiBubble>
      </section>

      <p className="mt-4 px-6 text-center text-[11px] leading-relaxed text-muted-foreground/80">
        Estimación educativa con un modelo simplificado. No sustituye un estudio profesional de climatización (ASHRAE).
      </p>
    </AppShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border/50 bg-secondary/40 px-2 py-2 text-center">
      <p className="font-display text-base font-bold leading-none text-foreground">{value}</p>
      <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
    </div>
  );
}
