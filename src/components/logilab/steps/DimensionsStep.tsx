import { LogiTip } from "@/components/logilab/Logi";
import { Card, StepTitle, WizardFooter, NumberField } from "@/components/logilab/ui";
import { geometry } from "@/lib/logilab/calc";
import { useLogiLab } from "@/lib/logilab/store";

const MIN = 1;
const MAX = 20;

export function DimensionsStep() {
  const { data, setData, next } = useLogiLab();
  const dim = data.dimensions;

  const set = (patch: Partial<typeof dim>) =>
    setData((d) => ({ ...d, dimensions: { ...d.dimensions, ...patch } }));

  const err = (v: number) =>
    v <= 0 ? "Debe ser mayor a 0" : v < MIN || v > MAX ? `Entre ${MIN} y ${MAX} m` : undefined;

  const valid = [dim.length, dim.width, dim.height].every(
    (v) => v >= MIN && v <= MAX,
  );

  const geo = geometry(data);
  const filled = dim.length > 0 && dim.width > 0 && dim.height > 0;

  return (
    <div className="mx-auto flex max-w-xl flex-col">
      <div className="space-y-4 px-4 py-5">
        <StepTitle title="Dimensiones del recinto" subtitle="Ingresa las medidas en metros." />

        <Card>
          {/* Isometric room illustration */}
          <div className="relative mx-auto grid h-44 place-items-center">
            <svg viewBox="0 0 220 180" className="h-full w-full max-w-xs">
              <defs>
                <linearGradient id="vol" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.05" />
                </linearGradient>
              </defs>
              {/* volume fill scales subtly with completeness */}
              <polygon
                points="40,60 120,40 180,70 100,90"
                fill="url(#vol)"
                stroke="var(--primary)"
                strokeWidth="1.5"
                opacity={filled ? 1 : 0.4}
              />
              <polygon points="40,60 100,90 100,150 40,120" fill="url(#vol)" stroke="var(--border)" strokeWidth="1.5" opacity={filled ? 1 : 0.4} />
              <polygon points="100,90 180,70 180,130 100,150" fill="url(#vol)" stroke="var(--border)" strokeWidth="1.5" opacity={filled ? 1 : 0.4} />
              {/* labels */}
              <text x="60" y="45" fill="var(--accent)" fontSize="10" fontWeight="700">L</text>
              <text x="150" y="52" fill="var(--accent)" fontSize="10" fontWeight="700">W</text>
              <text x="30" y="95" fill="var(--accent)" fontSize="10" fontWeight="700">H</text>
            </svg>
          </div>

          <div className="mt-2 grid grid-cols-3 gap-2">
            <NumberField label="Largo (L)" unit="m" value={dim.length} onChange={(v) => set({ length: v })} error={err(dim.length)} placeholder="0" />
            <NumberField label="Ancho (W)" unit="m" value={dim.width} onChange={(v) => set({ width: v })} error={err(dim.width)} placeholder="0" />
            <NumberField label="Altura (H)" unit="m" value={dim.height} onChange={(v) => set({ height: v })} error={err(dim.height)} placeholder="0" />
          </div>
        </Card>

        <Card className="space-y-2">
          <p className="font-display font-semibold text-foreground">Cálculo automático</p>
          <dl className="grid grid-cols-2 gap-2 text-sm">
            <Metric label="Área de piso" value={`${geo.areaFloor.toFixed(2)} m²`} />
            <Metric label="Área de techo" value={`${geo.areaRoof.toFixed(2)} m²`} />
            <Metric label="Área de paredes" value={`${geo.areaWalls.toFixed(2)} m²`} />
            <Metric label="Volumen" value={`${geo.volume.toFixed(2)} m³`} />
          </dl>
        </Card>

        <LogiTip title="Logi explica" expression="explicando">
          El volumen del recinto determina la cantidad de aire que debe enfriarse, mientras que las
          áreas de paredes y techo influyen en la transferencia de calor con el exterior.
        </LogiTip>
      </div>

      <WizardFooter
        onContinue={next}
        disabled={!valid}
        hint="Cada dimensión debe estar entre 1 y 20 m."
      />
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border/40 bg-secondary/40 p-2.5">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="font-display font-bold text-foreground">{value}</dd>
    </div>
  );
}
