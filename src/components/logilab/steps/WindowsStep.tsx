import { Plus, Trash2 } from "lucide-react";
import { LogiTip } from "@/components/logilab/Logi";
import { Card, StepTitle, WizardFooter, NumberField, PillButton } from "@/components/logilab/ui";
import { GLASS_TYPES, SOLAR_EXPOSURES } from "@/lib/logilab/data";
import { useLogiLab, type WindowItem } from "@/lib/logilab/store";
import { cn } from "@/lib/utils";

function newWindow(): WindowItem {
  return {
    id: Math.random().toString(36).slice(2),
    width: 1,
    height: 1,
    glass: "simple",
    exposure: "sombra",
  };
}

export function WindowsStep() {
  const { data, setData, next } = useLogiLab();
  const windows = data.windows;

  const update = (id: string, patch: Partial<WindowItem>) =>
    setData((d) => ({
      ...d,
      windows: d.windows.map((w) => (w.id === id ? { ...w, ...patch } : w)),
    }));

  const add = () => setData((d) => ({ ...d, windows: [...d.windows, newWindow()] }));
  const remove = (id: string) =>
    setData((d) => ({ ...d, windows: d.windows.filter((w) => w.id !== id) }));

  const totalArea = windows.reduce((a, w) => a + w.width * w.height, 0);
  const valid = windows.every((w) => w.width > 0 && w.height > 0);

  return (
    <div className="mx-auto flex max-w-xl flex-col">
      <div className="space-y-4 px-4 py-5">
        <StepTitle
          title="Ventanas"
          subtitle="Agrega las ventanas del recinto. Puedes continuar sin ninguna."
        />

        {windows.map((w, i) => (
          <Card key={w.id} className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="font-display font-semibold text-foreground">🪟 Ventana {i + 1}</p>
              <button
                onClick={() => remove(w.id)}
                aria-label="Eliminar ventana"
                className="grid h-8 w-8 place-items-center rounded-full border border-border/60 text-muted-foreground transition active:scale-90"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <NumberField label="Ancho" unit="m" value={w.width} onChange={(v) => update(w.id, { width: v })} error={w.width <= 0 ? "> 0" : undefined} />
              <NumberField label="Alto" unit="m" value={w.height} onChange={(v) => update(w.id, { height: v })} error={w.height <= 0 ? "> 0" : undefined} />
            </div>
            <div>
              <p className="mb-1.5 text-xs font-semibold text-muted-foreground">Tipo de vidrio</p>
              <div className="grid grid-cols-2 gap-2">
                {GLASS_TYPES.map((gt) => (
                  <Chip key={gt.key} active={w.glass === gt.key} onClick={() => update(w.id, { glass: gt.key })}>
                    {gt.label}
                  </Chip>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-1.5 text-xs font-semibold text-muted-foreground">Exposición solar</p>
              <div className="grid grid-cols-3 gap-2">
                {SOLAR_EXPOSURES.map((se) => (
                  <Chip key={se.key} active={w.exposure === se.key} onClick={() => update(w.id, { exposure: se.key })}>
                    {se.icon} {se.label}
                  </Chip>
                ))}
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Área: <span className="font-semibold text-foreground">{(w.width * w.height).toFixed(2)} m²</span>
            </p>
          </Card>
        ))}

        <PillButton variant="ghost" onClick={add} className="w-full">
          <Plus className="h-4 w-4" /> Agregar ventana
        </PillButton>

        {windows.length > 0 && (
          <p className="text-center text-sm text-muted-foreground">
            Área total de ventanas:{" "}
            <span className="font-display font-bold text-foreground">{totalArea.toFixed(2)} m²</span>
          </p>
        )}

        <LogiTip title="Logi explica" expression="curioso">
          Las ventanas son una de las principales vías de ingreso de calor. Además de la conducción
          a través del vidrio, la radiación solar incrementa mucho la carga cuando hay exposición
          directa al Sol.
        </LogiTip>
      </div>

      <WizardFooter onContinue={next} disabled={!valid} hint="Revisa las dimensiones de las ventanas." />
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-xl border px-2.5 py-2 text-center text-xs font-semibold transition active:scale-95",
        active ? "border-primary bg-primary/10 text-foreground" : "border-border/50 bg-card/70 text-muted-foreground",
      )}
    >
      {children}
    </button>
  );
}
