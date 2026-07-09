import { Pencil, Calculator } from "lucide-react";
import { LogiTip } from "@/components/logilab/Logi";
import { Card, StepTitle, PillButton } from "@/components/logilab/ui";
import {
  ROOM_TYPES,
  CITIES,
  WALL_MATERIALS,
  ROOF_MATERIALS,
  GLASS_TYPES,
  EQUIPMENT_CATALOG,
  LIGHTING_CATALOG,
} from "@/lib/logilab/data";
import { geometry } from "@/lib/logilab/calc";
import { useLogiLab, type CustomItem } from "@/lib/logilab/store";

export function SummaryStep() {
  const { data, goTo, next } = useLogiLab();
  const g = data.general;
  const geo = geometry(data);

  const roomLabel = ROOM_TYPES.find((r) => r.key === g.roomType)?.label ?? "—";
  const cityLabel = CITIES.find((c) => c.key === g.city)?.label ?? "—";
  const wallLabel = WALL_MATERIALS.find((m) => m.key === data.materials.wall)?.label ?? "—";
  const roofLabel = ROOF_MATERIALS.find((m) => m.key === data.materials.roof)?.label ?? "—";

  const itemsCount = (arr: CustomItem[]) => arr.reduce((a, i) => a + i.count, 0);

  const missing: string[] = [];
  if (!g.roomType || !g.city) missing.push("Información general");
  if (!(data.dimensions.length > 0 && data.dimensions.width > 0 && data.dimensions.height > 0))
    missing.push("Dimensiones");
  if (!data.materials.wall || !data.materials.roof) missing.push("Materiales");
  if (data.occupancy.people < 1) missing.push("Ocupación");

  const ready = missing.length === 0;

  return (
    <div className="mx-auto flex max-w-xl flex-col">
      <div className="space-y-3 px-4 py-5">
        <StepTitle title="Resumen de datos" subtitle="Revisa y edita antes de calcular." />

        <Section title="Información general" onEdit={() => goTo(1)}>
          <Row label="Tipo de recinto" value={`${roomLabel} (ACH ${g.ach})`} />
          <Row label="Ciudad" value={cityLabel} />
          <Row label="Temp. exterior / interior" value={`${g.tempExterior}°C / ${g.tempInterior}°C`} />
          <Row label="ΔT" value={`${(g.tempExterior - g.tempInterior)}°C`} />
        </Section>

        <Section title="Dimensiones" onEdit={() => goTo(2)}>
          <Row label="Largo × Ancho × Alto" value={`${data.dimensions.length} × ${data.dimensions.width} × ${data.dimensions.height} m`} />
          <Row label="Volumen" value={`${geo.volume.toFixed(2)} m³`} />
          <Row label="Área paredes" value={`${geo.areaWalls.toFixed(2)} m²`} />
        </Section>

        <Section title="Materiales" onEdit={() => goTo(3)}>
          <Row label="Paredes" value={wallLabel} />
          <Row label="Techo" value={roofLabel} />
        </Section>

        <Section title="Ventanas" onEdit={() => goTo(4)}>
          {data.windows.length === 0 ? (
            <Row label="Ventanas" value="Ninguna" />
          ) : (
            data.windows.map((w, i) => (
              <Row
                key={w.id}
                label={`Ventana ${i + 1}`}
                value={`${w.width}×${w.height} m · ${GLASS_TYPES.find((g) => g.key === w.glass)?.label}`}
              />
            ))
          )}
        </Section>

        <Section title="Ocupación" onEdit={() => goTo(5)}>
          <Row label="Personas" value={`${data.occupancy.people}`} />
        </Section>

        <Section title="Equipos eléctricos" onEdit={() => goTo(6)}>
          <Row label="Unidades" value={`${itemsCount(data.equipment)}`} />
        </Section>

        <Section title="Iluminación" onEdit={() => goTo(7)}>
          <Row label="Luminarias" value={`${itemsCount(data.lighting)}`} />
        </Section>

        {!ready && (
          <Card className="border-destructive/60">
            <p className="text-sm font-semibold text-destructive">
              Faltan datos: {missing.join(", ")}.
            </p>
          </Card>
        )}

        <LogiTip title="¡Casi listo!" expression="motivando">
          Cuando presiones calcular, ejecutaré todo el motor termodinámico de una sola vez y te
          mostraré la capacidad recomendada.
        </LogiTip>
      </div>

      <div className="sticky bottom-0 z-20 border-t border-border/50 bg-background/90 px-4 pb-5 pt-3 backdrop-blur-md">
        <PillButton onClick={next} disabled={!ready} className="mx-auto w-full max-w-xl">
          <Calculator className="h-5 w-5" /> Calcular capacidad del aire acondicionado
        </PillButton>
      </div>
    </div>
  );
}

function Section({ title, onEdit, children }: { title: string; onEdit: () => void; children: React.ReactNode }) {
  return (
    <Card className="space-y-2">
      <div className="flex items-center justify-between">
        <p className="font-display font-semibold text-foreground">{title}</p>
        <button
          onClick={onEdit}
          className="inline-flex items-center gap-1 rounded-full border border-border/60 px-2.5 py-1 text-xs font-semibold text-muted-foreground transition active:scale-95"
        >
          <Pencil className="h-3 w-3" /> Editar
        </button>
      </div>
      <dl className="space-y-1">{children}</dl>
    </Card>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-semibold text-foreground">{value}</dd>
    </div>
  );
}
