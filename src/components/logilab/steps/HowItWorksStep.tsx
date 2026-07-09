import { useMemo } from "react";
import { RotateCcw, Home } from "lucide-react";
import { LogiTip } from "@/components/logilab/Logi";
import { Card, StepTitle, PillButton } from "@/components/logilab/ui";
import { calculate } from "@/lib/logilab/calc";
import { useLogiLab } from "@/lib/logilab/store";

const STAGES = [
  {
    icon: "❄️",
    title: "1. Evaporador",
    text: "Absorbe el calor del aire interior. El refrigerante se evapora a baja presión.",
  },
  {
    icon: "⚙️",
    title: "2. Compresor",
    text: "Añade trabajo y sube la presión y la temperatura del refrigerante.",
  },
  {
    icon: "🔥",
    title: "3. Condensador",
    text: "Libera el calor hacia el exterior. El refrigerante se condensa a alta presión.",
  },
  {
    icon: "💧",
    title: "4. Válvula de expansión",
    text: "Baja la presión y la temperatura para reiniciar el ciclo.",
  },
];

export function HowItWorksStep() {
  const { data, reset, goTo } = useLogiLab();
  const result = useMemo(() => calculate(data), [data]);
  const kw = (result.total / 1000).toFixed(2);

  return (
    <div className="mx-auto flex max-w-xl flex-col">
      <div className="space-y-4 px-4 py-5">
        <StepTitle
          title="¿Cómo funciona tu equipo?"
          subtitle="Ciclo de refrigeración por compresión de vapor."
        />

        {/* Card 1 — recap */}
        <Card className="grid grid-cols-2 gap-3 bg-gradient-surface">
          <div>
            <p className="text-xs text-muted-foreground">Carga térmica total</p>
            <p className="font-display text-xl font-bold text-gradient-flame">{Math.round(result.total)} W</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Equipo recomendado</p>
            <p className="font-display text-xl font-bold text-foreground">{result.recommended.toLocaleString()} BTU/h</p>
          </div>
        </Card>

        {/* Card 2 — animated cycle diagram */}
        <Card>
          <CycleDiagram />
        </Card>

        {/* Card 3 — stages */}
        <div className="grid gap-2">
          {STAGES.map((s) => (
            <Card key={s.title} className="flex items-start gap-3">
              <span className="text-2xl">{s.icon}</span>
              <div>
                <p className="font-display font-semibold text-foreground">{s.title}</p>
                <p className="text-sm text-muted-foreground">{s.text}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Card 4 — principle */}
        <LogiTip title="Logi explica" expression="explicando">
          El aire acondicionado no produce frío. Transfiere calor desde el interior hacia el
          exterior mediante un ciclo de refrigeración por compresión de vapor, con aporte de trabajo
          en el compresor, cumpliendo la Primera y la Segunda Ley de la Termodinámica.
        </LogiTip>

        {/* Card 5 — applied to user */}
        <Card className="space-y-1 border-primary/40">
          <p className="font-display font-semibold text-foreground">Aplicado a tu recinto</p>
          <p className="text-sm text-muted-foreground">
            La carga térmica estimada para este recinto es de{" "}
            <span className="font-semibold text-foreground">{kw} kW</span>. El evaporador del equipo
            seleccionado deberá extraer aproximadamente esta cantidad de calor del ambiente.
          </p>
        </Card>

        <div className="grid grid-cols-2 gap-2">
          <PillButton variant="ghost" onClick={() => goTo(1)}>
            <RotateCcw className="h-4 w-4" /> Nuevo cálculo
          </PillButton>
          <PillButton variant="ghost" onClick={reset}>
            <Home className="h-4 w-4" /> Finalizar
          </PillButton>
        </div>
      </div>
    </div>
  );
}

function CycleDiagram() {
  // Rectangle loop path for the refrigerant to travel.
  const path = "M40,30 L200,30 L200,130 L40,130 Z";
  const nodes = [
    { x: 40, y: 30, label: "Evaporador", icon: "❄️", anchor: "start" },
    { x: 200, y: 30, label: "Compresor", icon: "⚙️", anchor: "end" },
    { x: 200, y: 130, label: "Condensador", icon: "🔥", anchor: "end" },
    { x: 40, y: 130, label: "Válvula", icon: "💧", anchor: "start" },
  ];
  return (
    <svg viewBox="0 0 240 170" className="w-full">
      <path d={path} fill="none" stroke="var(--border)" strokeWidth="3" strokeLinejoin="round" />
      <path d={path} fill="none" stroke="var(--primary)" strokeWidth="3" strokeLinejoin="round" strokeDasharray="6 10" opacity="0.5">
        <animate attributeName="stroke-dashoffset" from="0" to="-160" dur="3s" repeatCount="indefinite" />
      </path>
      {/* travelling refrigerant indicator */}
      <circle r="6" fill="var(--spark)">
        <animateMotion dur="4s" repeatCount="indefinite" path={path} rotate="auto" />
      </circle>
      {nodes.map((n) => (
        <g key={n.label}>
          <circle cx={n.x} cy={n.y} r="16" fill="var(--card)" stroke="var(--primary)" strokeWidth="1.5" />
          <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="14">
            {n.icon}
          </text>
          <text
            x={n.x}
            y={n.y < 80 ? n.y - 22 : n.y + 32}
            textAnchor="middle"
            fontSize="8"
            fontWeight="700"
            fill="var(--muted-foreground)"
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
