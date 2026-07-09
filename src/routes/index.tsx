import { createFileRoute } from "@tanstack/react-router";
import { LogiLabProvider, useLogiLab } from "@/lib/logilab/store";
import { ProgressHeader } from "@/components/logilab/ui";
import { EQUIPMENT_CATALOG, LIGHTING_CATALOG } from "@/lib/logilab/data";
import { WelcomeStep } from "@/components/logilab/steps/WelcomeStep";
import { GeneralStep } from "@/components/logilab/steps/GeneralStep";
import { DimensionsStep } from "@/components/logilab/steps/DimensionsStep";
import { MaterialsStep } from "@/components/logilab/steps/MaterialsStep";
import { WindowsStep } from "@/components/logilab/steps/WindowsStep";
import { OccupancyStep } from "@/components/logilab/steps/OccupancyStep";
import { CatalogStep } from "@/components/logilab/steps/CatalogStep";
import { SummaryStep } from "@/components/logilab/steps/SummaryStep";
import { ResultsStep } from "@/components/logilab/steps/ResultsStep";
import { HowItWorksStep } from "@/components/logilab/steps/HowItWorksStep";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LogiLab — Calcula tu aire acondicionado con termodinámica" },
      {
        name: "description",
        content:
          "LogiLab estima la carga térmica de un recinto y recomienda la capacidad de aire acondicionado, explicando cada paso con la mascota Logi.",
      },
      { property: "og:title", content: "LogiLab — Calcula tu aire acondicionado con termodinámica" },
      {
        property: "og:description",
        content:
          "LogiLab estima la carga térmica de un recinto y recomienda la capacidad de aire acondicionado, explicando cada paso con la mascota Logi.",
      },
    ],
  }),
  component: () => (
    <LogiLabProvider>
      <WizardApp />
    </LogiLabProvider>
  ),
});

function WizardApp() {
  const { step } = useLogiLab();

  return (
    <div className="min-h-screen bg-background">
      <ProgressHeader />
      <main>
        <StepRenderer step={step} />
      </main>
    </div>
  );
}

function StepRenderer({ step }: { step: number }) {
  switch (step) {
    case 0:
      return <WelcomeStep />;
    case 1:
      return <GeneralStep />;
    case 2:
      return <DimensionsStep />;
    case 3:
      return <MaterialsStep />;
    case 4:
      return <WindowsStep />;
    case 5:
      return <OccupancyStep />;
    case 6:
      return (
        <CatalogStep
          field="equipment"
          title="Equipos eléctricos"
          subtitle="Indica los equipos presentes en el recinto."
          catalog={EQUIPMENT_CATALOG}
          otherLabel="Otro equipo"
          tipTitle="Logi explica"
          tip="Los equipos eléctricos convierten energía en calor que también debe ser removido por el aire acondicionado."
        />
      );
    case 7:
      return (
        <CatalogStep
          field="lighting"
          title="Iluminación"
          subtitle="Indica el sistema de iluminación del recinto."
          catalog={LIGHTING_CATALOG}
          otherLabel="Otra luminaria"
          tipTitle="Logi explica"
          tipExpression="curioso"
          tip="Las luminarias, especialmente las incandescentes y halógenas, liberan buena parte de su energía como calor."
        />
      );
    case 8:
      return <SummaryStep />;
    case 9:
      return <ResultsStep />;
    case 10:
      return <HowItWorksStep />;
    default:
      return <WelcomeStep />;
  }
}
