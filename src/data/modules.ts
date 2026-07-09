import { Flame, Snowflake, Sigma, RotateCw, Beaker, Thermometer } from "lucide-react";

export type ModuleSlug =
  | "primera-ley"
  | "segunda-ley"
  | "gibbs"
  | "ciclos"
  | "ley-hess";

export interface ThermoModule {
  slug: ModuleSlug;
  title: string;
  subtitle: string;
  icon: typeof Flame;
  tint: string; // tailwind text color token class
  summary: string;
  points: string[];
}

export const modules: ThermoModule[] = [
  {
    slug: "primera-ley",
    title: "Primera Ley",
    subtitle: "de la Termodinámica",
    icon: Flame,
    tint: "text-primary",
    summary:
      "La energía no se crea ni se destruye. En estado estacionario, el calor que entra a un recinto debe ser extraído por el equipo de refrigeración.",
    points: [
      "Balance de energía: Qentrada − Qextraída = 0",
      "El recinto se modela como un volumen de control",
      "Fundamento del dimensionamiento de la carga térmica",
    ],
  },
  {
    slug: "segunda-ley",
    title: "Segunda Ley",
    subtitle: "de la Termodinámica",
    icon: Snowflake,
    tint: "text-accent",
    summary:
      "El calor fluye de forma natural de lo caliente a lo frío. Un aire acondicionado invierte ese flujo aportando trabajo al compresor.",
    points: [
      "El calor se mueve de menor a mayor temperatura con trabajo",
      "Base del ciclo de refrigeración por compresión de vapor",
      "Relaciona entropía y eficiencia del equipo",
    ],
  },
  {
    slug: "gibbs",
    title: "Energía Libre",
    subtitle: "de Gibbs",
    icon: Sigma,
    tint: "text-spark",
    summary:
      "Combina entalpía y entropía para predecir la espontaneidad de un proceso a temperatura y presión constantes.",
    points: ["ΔG = ΔH − TΔS", "ΔG < 0 → proceso espontáneo", "Conecta energía y dirección del cambio"],
  },
  {
    slug: "ciclos",
    title: "Ciclos",
    subtitle: "Termodinámicos",
    icon: RotateCw,
    tint: "text-ember",
    summary:
      "Secuencias de procesos que devuelven el sistema a su estado inicial. El ciclo de refrigeración es el corazón del aire acondicionado.",
    points: ["Compresión, condensación, expansión y evaporación", "Diagramas P–V y T–S", "Cálculo del COP del equipo"],
  },
  {
    slug: "ley-hess",
    title: "Ley de Hess",
    subtitle: "Termoquímica",
    icon: Beaker,
    tint: "text-accent",
    summary:
      "El cambio de entalpía de una reacción es independiente del camino seguido; solo depende de estados inicial y final.",
    points: ["Suma de entalpías por etapas", "Uso de entalpías de formación", "Aplicación a balances energéticos"],
  },
];

export const featureNav = [
  { label: "Visualiza", icon: Thermometer },
  { label: "Explora", icon: Beaker },
  { label: "Calcula", icon: Sigma },
  { label: "Comprende", icon: Flame },
];

export function getModule(slug: string) {
  return modules.find((m) => m.slug === slug);
}
