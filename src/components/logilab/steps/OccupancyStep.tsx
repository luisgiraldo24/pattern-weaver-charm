import { LogiTip } from "@/components/logilab/Logi";
import { Card, StepTitle, WizardFooter, NumberStepper } from "@/components/logilab/ui";
import { CONSTANTS } from "@/lib/logilab/data";
import { useLogiLab } from "@/lib/logilab/store";

export function OccupancyStep() {
  const { data, setData, next } = useLogiLab();
  const people = data.occupancy.people;

  const setPeople = (v: number) =>
    setData((d) => ({ ...d, occupancy: { people: v } }));

  const perPerson = CONSTANTS.PERSON_SENSIBLE + CONSTANTS.PERSON_LATENT;

  return (
    <div className="mx-auto flex max-w-xl flex-col">
      <div className="space-y-4 px-4 py-5">
        <StepTitle title="Ocupación" subtitle="¿Cuántas personas hay habitualmente?" />

        <Card className="space-y-4">
          <div className="flex items-center justify-center gap-2 text-5xl">
            {Array.from({ length: Math.min(people, 8) }).map((_, i) => (
              <span key={i}>🧍</span>
            ))}
            {people > 8 && <span className="text-lg font-semibold text-muted-foreground">+{people - 8}</span>}
          </div>
          <div className="flex items-center justify-between">
            <span className="font-display font-semibold text-foreground">Número de personas</span>
            <NumberStepper value={people} onChange={setPeople} min={1} max={200} label="personas" />
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-sm">
            <Stat label="Sensible" value={`${people * CONSTANTS.PERSON_SENSIBLE} W`} />
            <Stat label="Latente" value={`${people * CONSTANTS.PERSON_LATENT} W`} />
            <Stat label="Total" value={`${people * perPerson} W`} highlight />
          </div>
          <p className="text-xs text-muted-foreground">
            Cada persona aporta {CONSTANTS.PERSON_SENSIBLE} W sensibles + {CONSTANTS.PERSON_LATENT} W
            latentes = {perPerson} W (referencia ASHRAE, actividad sedentaria).
          </p>
        </Card>

        <LogiTip title="Logi explica" expression="explicando">
          El cuerpo humano transforma la energía química de los alimentos en trabajo y calor. Ese
          calor se transfiere al ambiente por convección, radiación y evaporación.
        </LogiTip>
      </div>

      <WizardFooter onContinue={next} disabled={people < 1} hint="Debe haber al menos 1 persona." />
    </div>
  );
}

function Stat({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="rounded-xl border border-border/40 bg-secondary/40 p-2.5">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={highlight ? "font-display font-bold text-gradient-flame" : "font-display font-bold text-foreground"}>
        {value}
      </p>
    </div>
  );
}
