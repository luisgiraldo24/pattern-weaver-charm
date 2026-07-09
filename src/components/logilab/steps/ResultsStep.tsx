import { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Cell,
  ResponsiveContainer,
  PieChart,
  Pie,
  Tooltip,
} from "recharts";
import { RotateCcw, Home, ArrowRight, AlertTriangle } from "lucide-react";
import { LogiTip } from "@/components/logilab/Logi";
import { Card, StepTitle, PillButton } from "@/components/logilab/ui";
import {
  calculate,
  interpretation,
  COMPONENT_META,
  type LoadBreakdown,
} from "@/lib/logilab/calc";
import { useLogiLab } from "@/lib/logilab/store";

export function ResultsStep() {
  const { data, reset, goTo } = useLogiLab();
  const result = useMemo(() => calculate(data), [data]);

  const chartData = (Object.keys(result.breakdown) as (keyof LoadBreakdown)[]).map((k) => ({
    key: k,
    name: COMPONENT_META[k].label,
    icon: COMPONENT_META[k].icon,
    value: Math.round(result.breakdown[k]),
    pct: result.total > 0 ? (result.breakdown[k] / result.total) * 100 : 0,
    color: COMPONENT_META[k].color,
  }));

  return (
    <div className="mx-auto flex max-w-xl flex-col">
      <div className="space-y-4 px-4 py-5">
        <StepTitle title="Resultados" subtitle="Estimación de la carga térmica del recinto." />

        {/* Block 1 — general summary */}
        <Card className="space-y-3 bg-gradient-surface">
          <div className="grid grid-cols-2 gap-3">
            <BigStat label="Carga térmica total" value={`${Math.round(result.total)} W`} accent />
            <BigStat label="Capacidad requerida" value={`${Math.round(result.btu).toLocaleString()} BTU/h`} />
            <BigStat label="Toneladas de refrig." value={`${result.tons.toFixed(2)} TR`} />
            <BigStat label="Capacidad comercial" value={`${result.recommended.toLocaleString()} BTU/h`} accent />
          </div>
        </Card>

        {/* Block 2 — breakdown table */}
        <Card className="space-y-2">
          <p className="font-display font-semibold text-foreground">Desglose por componente</p>
          <div className="space-y-1">
            {chartData.map((d) => (
              <div key={d.key} className="flex items-center justify-between gap-2 text-sm">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <span>{d.icon}</span> {d.name}
                </span>
                <span className="font-semibold text-foreground">
                  {d.value} W <span className="text-muted-foreground">({d.pct.toFixed(1)}%)</span>
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Block 3 — charts */}
        <Card className="space-y-4">
          <p className="font-display font-semibold text-foreground">Aporte por componente</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ left: 4, right: 12 }}>
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="icon"
                  width={28}
                  tick={{ fontSize: 16 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "var(--secondary)" }}
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 12,
                    color: "var(--foreground)",
                  }}
                  formatter={(v: number, _n, p) => [`${v} W`, (p.payload as { name: string }).name]}
                />
                <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                  {chartData.map((d) => (
                    <Cell key={d.key} fill={d.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData.filter((d) => d.value > 0)}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={45}
                  outerRadius={78}
                  paddingAngle={2}
                >
                  {chartData.filter((d) => d.value > 0).map((d) => (
                    <Cell key={d.key} fill={d.color} stroke="var(--background)" />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 12,
                    color: "var(--foreground)",
                  }}
                  formatter={(v: number, n) => [`${v} W`, n]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Block 4 — interpretation */}
        <LogiTip title="Interpretación automática" expression="explicando">
          {interpretation(result.dominant.key)}{" "}
          <span className="font-semibold text-foreground">
            ({COMPONENT_META[result.dominant.key].label}: {result.dominant.pct.toFixed(0)}%)
          </span>
        </LogiTip>

        {/* Block 5 — deviation + legal notice */}
        <Card className="space-y-2 border-accent/40">
          <p className="flex items-center gap-2 font-display font-semibold text-accent">
            <AlertTriangle className="h-4 w-4" /> Rango de desviación esperado
          </p>
          <p className="text-sm text-muted-foreground">
            Por las simplificaciones del modelo, se estima una desviación del{" "}
            <span className="font-semibold text-foreground">5%–15%</span> frente al comportamiento
            real. Los resultados no sustituyen un estudio profesional de climatización (ASHRAE u
            otras metodologías especializadas).
          </p>
        </Card>

        <PillButton onClick={() => goTo(10)} className="w-full">
          Ver cómo funciona el equipo recomendado <ArrowRight className="h-4 w-4" />
        </PillButton>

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

function BigStat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="rounded-2xl border border-border/40 bg-card/60 p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={accent ? "font-display text-xl font-bold text-gradient-flame" : "font-display text-xl font-bold text-foreground"}>
        {value}
      </p>
    </div>
  );
}
