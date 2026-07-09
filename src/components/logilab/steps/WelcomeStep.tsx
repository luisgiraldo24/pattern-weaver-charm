import { useState } from "react";
import { HelpCircle, Flame } from "lucide-react";
import { Logi } from "@/components/logilab/Logi";
import { Wordmark, PillButton, Card, StepDots } from "@/components/logilab/ui";
import { useLogiLab } from "@/lib/logilab/store";

export function WelcomeStep() {
  const { next } = useLogiLab();
  const [help, setHelp] = useState(false);

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col px-5 pb-10">
      <div className="flex flex-1 flex-col items-center justify-center gap-6 py-6 text-center">
        <div className="space-y-1">
          <Wordmark className="text-4xl" />
          <p className="text-sm font-semibold text-accent">
            La termodinámica aplicada al confort.
          </p>
        </div>

        <Logi expression="motivando" size={180} float showBadge={false} />

        <Card className="max-w-md text-left">
          <p className="text-sm leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">¡Bienvenido a LogiLab!</span> Soy tu
            asistente virtual y te acompañaré durante el proceso de cálculo de la capacidad de
            aire acondicionado para tu recinto. Solo deberás responder algunas preguntas sencillas
            y la aplicación realizará automáticamente todos los cálculos termodinámicos necesarios.
          </p>
        </Card>

        <div className="w-full max-w-md space-y-3">
          <PillButton onClick={next} className="w-full text-lg">
            <Flame className="h-5 w-5" fill="currentColor" /> Comenzar cálculo
          </PillButton>
          <button
            onClick={() => setHelp((h) => !h)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground"
          >
            <HelpCircle className="h-4 w-4" /> ¿Cómo funciona?
          </button>
          {help && (
            <Card className="text-left">
              <p className="text-xs leading-relaxed text-muted-foreground">
                LogiLab utiliza principios de Termodinámica y Transferencia de Calor para estimar la
                capacidad de un sistema de aire acondicionado. Los resultados corresponden a un
                dimensionamiento preliminar y no sustituyen un diseño profesional.
              </p>
            </Card>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <StepDots />
        <p className="text-center text-xs text-muted-foreground">LogiLab v1.0</p>
      </div>
    </div>
  );
}
