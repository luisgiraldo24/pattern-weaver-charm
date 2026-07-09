import { useMemo, useState } from "react";
import { LogiTip } from "@/components/logilab/Logi";
import { Card, StepTitle, SelectableCard, WizardFooter, NumberField } from "@/components/logilab/ui";
import { ROOM_TYPES, CITIES } from "@/lib/logilab/data";
import { useLogiLab } from "@/lib/logilab/store";

function comfortEmoji(t: number) {
  if (t <= 20) return { emoji: "🥶", label: "Muy frío" };
  if (t <= 25) return { emoji: "🙂", label: "Confortable" };
  return { emoji: "🥵", label: "Poco confortable" };
}

export function GeneralStep() {
  const { data, setData, next } = useLogiLab();
  const g = data.general;
  const [query, setQuery] = useState(
    g.city ? CITIES.find((c) => c.key === g.city)?.label ?? "" : "",
  );

  const filtered = useMemo(
    () => CITIES.filter((c) => c.label.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  const setGeneral = (patch: Partial<typeof g>) =>
    setData((d) => ({ ...d, general: { ...d.general, ...patch } }));

  const comfort = comfortEmoji(g.tempInterior);
  const deltaT = g.tempExterior - g.tempInterior;
  const valid = g.roomType !== "" && g.city !== "";

  return (
    <div className="mx-auto flex max-w-xl flex-col">
      <div className="space-y-4 px-4 py-5">
        <StepTitle title="Información general" subtitle="Describe tu recinto y sus condiciones." />

        <Card className="space-y-3">
          <p className="font-display font-semibold text-foreground">Tipo de recinto</p>
          <div className="grid grid-cols-2 gap-2">
            {ROOM_TYPES.map((r) => (
              <SelectableCard
                key={r.key}
                icon={r.icon}
                title={r.label}
                subtitle={`ACH ${r.ach}`}
                selected={g.roomType === r.key}
                onClick={() => setGeneral({ roomType: r.key, ach: r.ach })}
              />
            ))}
          </div>
        </Card>

        <Card className="space-y-3">
          <p className="font-display font-semibold text-foreground">Ciudad</p>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca tu ciudad…"
            className="w-full rounded-xl border border-input bg-secondary/50 px-3 py-2.5 text-foreground outline-none focus:border-primary"
          />
          <div className="grid gap-2">
            {filtered.map((c) => (
              <SelectableCard
                key={c.key}
                title={c.label}
                subtitle={c.key === "otra" ? "Ingresa los valores manualmente" : `${c.temp}°C · ${c.altitude} m`}
                selected={g.city === c.key}
                onClick={() => {
                  setGeneral({ city: c.key, tempExterior: c.temp, altitude: c.altitude });
                  setQuery(c.label);
                }}
              />
            ))}
          </div>
          {g.city && (
            <div className="grid grid-cols-2 gap-2">
              <NumberField
                label="Temp. exterior"
                unit="°C"
                value={g.tempExterior}
                step={1}
                onChange={(v) => setGeneral({ tempExterior: v })}
              />
              <NumberField
                label="Altitud ref."
                unit="m"
                value={g.altitude}
                step={1}
                onChange={(v) => setGeneral({ altitude: v })}
              />
            </div>
          )}
        </Card>

        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="font-display font-semibold text-foreground">Temperatura interior deseada</p>
            <span className="text-2xl">{comfort.emoji}</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-gradient-flame">{g.tempInterior}°C</span>
            <span className="text-xs font-semibold text-muted-foreground">{comfort.label}</span>
          </div>
          <input
            type="range"
            min={18}
            max={28}
            step={1}
            value={g.tempInterior}
            onChange={(e) => setGeneral({ tempInterior: parseInt(e.target.value) })}
            className="w-full accent-[var(--primary)]"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>18°C</span>
            <span>Recomendado 24°C</span>
            <span>28°C</span>
          </div>
          <p className="text-sm text-muted-foreground">
            ΔT = T<sub>exterior</sub> − T<sub>interior</sub> ={" "}
            <span className="font-semibold text-foreground">{deltaT}°C</span>
          </p>
        </Card>

        <LogiTip title="¿Sabías que…?" expression="curioso">
          La temperatura interior influye directamente en la cantidad de calor que el aire
          acondicionado debe extraer del recinto.
        </LogiTip>
      </div>

      <WizardFooter
        onContinue={next}
        disabled={!valid}
        hint="Selecciona un tipo de recinto y una ciudad."
      />
    </div>
  );
}
