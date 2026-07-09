import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { LogiTip, type LogiExpression } from "@/components/logilab/Logi";
import { Card, StepTitle, WizardFooter, NumberStepper, PillButton } from "@/components/logilab/ui";
import type { CatalogItem } from "@/lib/logilab/data";
import { useLogiLab, type CustomItem, type SessionData } from "@/lib/logilab/store";

interface CatalogStepProps {
  field: "equipment" | "lighting";
  title: string;
  subtitle: string;
  catalog: CatalogItem[];
  tipTitle: string;
  tip: string;
  tipExpression?: LogiExpression;
  otherLabel: string;
}

export function CatalogStep({
  field,
  title,
  subtitle,
  catalog,
  tipTitle,
  tip,
  tipExpression = "explicando",
  otherLabel,
}: CatalogStepProps) {
  const { data, setData, next } = useLogiLab();
  const items = data[field];

  const [otherName, setOtherName] = useState("");
  const [otherWatts, setOtherWatts] = useState("");

  const setItems = (updater: (prev: CustomItem[]) => CustomItem[]) =>
    setData((d: SessionData) => ({ ...d, [field]: updater(d[field]) }) as SessionData);

  const countOf = (key: string) => items.find((i) => i.key === key && !i.custom)?.count ?? 0;

  const setCatalogCount = (cat: CatalogItem, count: number) =>
    setItems((prev) => {
      const rest = prev.filter((i) => !(i.key === cat.key && !i.custom));
      if (count <= 0) return rest;
      return [...rest, { key: cat.key, count, watts: cat.watts }];
    });

  const addCustom = () => {
    const watts = parseFloat(otherWatts);
    if (!otherName.trim() || !(watts > 0)) return;
    setItems((prev) => [
      ...prev,
      { key: Math.random().toString(36).slice(2), custom: true, label: otherName.trim(), watts, count: 1 },
    ]);
    setOtherName("");
    setOtherWatts("");
  };

  const customItems = items.filter((i) => i.custom);

  const setCustomCount = (key: string, count: number) =>
    setItems((prev) =>
      count <= 0 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, count } : i)),
    );

  return (
    <div className="mx-auto flex max-w-xl flex-col">
      <div className="space-y-4 px-4 py-5">
        <StepTitle title={title} subtitle={subtitle} />

        <Card className="space-y-2">
          {catalog.map((c) => (
            <div key={c.key} className="flex items-center gap-3 rounded-2xl border border-border/40 bg-secondary/30 p-2.5">
              <span className="text-2xl">{c.icon}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-display font-semibold text-foreground">{c.label}</span>
                <span className="block text-xs text-muted-foreground">{c.watts} W</span>
              </span>
              <NumberStepper value={countOf(c.key)} onChange={(v) => setCatalogCount(c, v)} min={0} label={c.label} />
            </div>
          ))}
        </Card>

        <Card className="space-y-3">
          <p className="font-display font-semibold text-foreground">{otherLabel}</p>
          {customItems.map((it) => (
            <div key={it.key} className="flex items-center gap-3 rounded-2xl border border-border/40 bg-secondary/30 p-2.5">
              <span className="text-2xl">➕</span>
              <span className="min-w-0 flex-1">
                <span className="block font-display font-semibold text-foreground">{it.label}</span>
                <span className="block text-xs text-muted-foreground">{it.watts} W</span>
              </span>
              <NumberStepper value={it.count} onChange={(v) => setCustomCount(it.key, v)} min={0} />
              <button
                onClick={() => setCustomCount(it.key, 0)}
                aria-label="Eliminar"
                className="grid h-8 w-8 place-items-center rounded-full border border-border/60 text-muted-foreground transition active:scale-90"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
          <div className="grid grid-cols-[1fr_auto_auto] items-center gap-2">
            <input
              value={otherName}
              onChange={(e) => setOtherName(e.target.value)}
              placeholder="Nombre"
              className="rounded-xl border border-input bg-secondary/50 px-3 py-2.5 text-sm text-foreground outline-none focus:border-primary"
            />
            <div className="flex items-center rounded-xl border border-input bg-secondary/50">
              <input
                value={otherWatts}
                onChange={(e) => setOtherWatts(e.target.value)}
                type="number"
                inputMode="decimal"
                placeholder="0"
                className="w-20 bg-transparent px-3 py-2.5 text-sm font-semibold text-foreground outline-none"
              />
              <span className="px-2 text-xs font-semibold text-muted-foreground">W</span>
            </div>
            <button
              onClick={addCustom}
              aria-label="Agregar"
              className="grid h-10 w-10 place-items-center rounded-full bg-gradient-flame text-primary-foreground transition active:scale-90"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
        </Card>

        <LogiTip title={tipTitle} expression={tipExpression}>
          {tip}
        </LogiTip>
      </div>

      <WizardFooter onContinue={next} />
    </div>
  );
}
