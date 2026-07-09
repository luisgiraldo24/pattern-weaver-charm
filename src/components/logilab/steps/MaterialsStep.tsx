import { LogiTip } from "@/components/logilab/Logi";
import { Card, StepTitle, WizardFooter } from "@/components/logilab/ui";
import { WALL_MATERIALS, ROOF_MATERIALS, insulationRating, type Material } from "@/lib/logilab/data";
import { useLogiLab } from "@/lib/logilab/store";
import { cn } from "@/lib/utils";

const toneClass: Record<string, string> = {
  alta: "text-chart-2",
  media: "text-accent",
  baja: "text-ember",
};

export function MaterialsStep() {
  const { data, setData, next } = useLogiLab();
  const m = data.materials;

  const set = (patch: Partial<typeof m>) =>
    setData((d) => ({ ...d, materials: { ...d.materials, ...patch } }));

  const valid = m.wall !== "" && m.roof !== "";

  return (
    <div className="mx-auto flex max-w-xl flex-col">
      <div className="space-y-4 px-4 py-5">
        <StepTitle title="Materiales de la envolvente" subtitle="Elige cómo están construidos paredes y techo." />

        <MaterialGroup
          title="🧱 Material de paredes"
          items={WALL_MATERIALS}
          selected={m.wall}
          onSelect={(k) => set({ wall: k })}
        />
        <MaterialGroup
          title="🏠 Material del techo"
          items={ROOF_MATERIALS}
          selected={m.roof}
          onSelect={(k) => set({ roof: k })}
        />

        <LogiTip title="Logi explica" expression="pensativo">
          Los materiales de construcción no transmiten el calor de la misma manera. Algunos ofrecen
          mayor aislamiento térmico que otros.
        </LogiTip>
      </div>

      <WizardFooter
        onContinue={next}
        disabled={!valid}
        hint="Selecciona un material para paredes y techo."
      />
    </div>
  );
}

function MaterialGroup({
  title,
  items,
  selected,
  onSelect,
}: {
  title: string;
  items: Material[];
  selected: string;
  onSelect: (key: string) => void;
}) {
  return (
    <Card className="space-y-2">
      <p className="font-display font-semibold text-foreground">{title}</p>
      <div className="grid gap-2">
        {items.map((it) => {
          const rating = insulationRating(it.u);
          const isSel = selected === it.key;
          return (
            <button
              key={it.key}
              onClick={() => onSelect(it.key)}
              className={cn(
                "flex items-center justify-between rounded-2xl border p-3 text-left transition active:scale-[0.98]",
                isSel ? "border-primary bg-primary/10" : "border-border/50 bg-card/70",
              )}
            >
              <span className="font-display font-semibold text-foreground">{it.label}</span>
              <span className={cn("text-xs font-semibold", toneClass[rating.tone])}>
                {rating.label}
              </span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
