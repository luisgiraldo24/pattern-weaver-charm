// LogiLab — thermal load calculation engine.
import {
  CONSTANTS,
  COMMERCIAL_CAPACITIES,
  WALL_MATERIALS,
  ROOF_MATERIALS,
  GLASS_TYPES,
  SOLAR_EXPOSURES,
  EQUIPMENT_CATALOG,
  LIGHTING_CATALOG,
} from "./data";
import type { SessionData, CustomItem, WindowItem } from "./store";

export interface Geometry {
  areaFloor: number;
  areaRoof: number;
  areaWalls: number;
  volume: number;
  deltaT: number;
}

export function geometry(data: SessionData): Geometry {
  const { length: L, width: W, height: H } = data.dimensions;
  return {
    areaFloor: L * W,
    areaRoof: L * W,
    areaWalls: 2 * L * H + 2 * W * H,
    volume: L * W * H,
    deltaT: data.general.tempExterior - data.general.tempInterior,
  };
}

export interface LoadBreakdown {
  personas: number;
  equipos: number;
  iluminacion: number;
  paredes: number;
  ventanas: number;
  infiltracion: number;
}

export interface CalcResult {
  geometry: Geometry;
  breakdown: LoadBreakdown;
  /** Sensible / latent person split. */
  personSensible: number;
  personLatent: number;
  windowConduction: number;
  windowSolar: number;
  total: number;
  btu: number;
  tons: number;
  /** Immediately-superior commercial capacity (BTU/h). */
  recommended: number;
  dominant: { key: keyof LoadBreakdown; value: number; pct: number };
}

function sumCatalog(items: CustomItem[], catalog: { key: string; watts: number }[]): number {
  return items.reduce((acc, it) => {
    const watts = it.custom ? it.watts : catalog.find((c) => c.key === it.key)?.watts ?? 0;
    return acc + it.count * watts;
  }, 0);
}

function windowLoads(windows: WindowItem[], deltaT: number) {
  let conduction = 0;
  let solar = 0;
  for (const win of windows) {
    const glass = GLASS_TYPES.find((g) => g.key === win.glass);
    const exposure = SOLAR_EXPOSURES.find((e) => e.key === win.exposure);
    if (!glass || !exposure) continue;
    const area = win.width * win.height;
    conduction += glass.u * area * deltaT;
    solar += area * exposure.base * glass.solarFactor;
  }
  return { conduction: Math.max(0, conduction), solar };
}

export function calculate(data: SessionData): CalcResult {
  const geo = geometry(data);
  const { deltaT } = geo;

  const personSensible = data.occupancy.people * CONSTANTS.PERSON_SENSIBLE;
  const personLatent = data.occupancy.people * CONSTANTS.PERSON_LATENT;
  const personas = personSensible + personLatent;

  const equipos = sumCatalog(data.equipment, EQUIPMENT_CATALOG);
  const iluminacion = sumCatalog(data.lighting, LIGHTING_CATALOG);

  const wallU = WALL_MATERIALS.find((m) => m.key === data.materials.wall)?.u ?? 0;
  const roofU = ROOF_MATERIALS.find((m) => m.key === data.materials.roof)?.u ?? 0;
  const paredes = Math.max(0, wallU * geo.areaWalls * deltaT + roofU * geo.areaRoof * deltaT);

  const { conduction: windowConduction, solar: windowSolar } = windowLoads(data.windows, deltaT);
  const ventanas = windowConduction + windowSolar;

  const infiltracion = Math.max(
    0,
    geo.volume * data.general.ach * deltaT * CONSTANTS.C_AIR,
  );

  const breakdown: LoadBreakdown = {
    personas,
    equipos,
    iluminacion,
    paredes,
    ventanas,
    infiltracion,
  };

  const total =
    personas + equipos + iluminacion + paredes + ventanas + infiltracion;
  const btu = total * CONSTANTS.W_TO_BTU;
  const tons = btu / CONSTANTS.BTU_PER_TON;

  const recommended =
    COMMERCIAL_CAPACITIES.find((c) => c >= btu) ??
    COMMERCIAL_CAPACITIES[COMMERCIAL_CAPACITIES.length - 1];

  const entries = Object.entries(breakdown) as [keyof LoadBreakdown, number][];
  const [domKey, domVal] = entries.reduce((a, b) => (b[1] > a[1] ? b : a));
  const dominant = {
    key: domKey,
    value: domVal,
    pct: total > 0 ? (domVal / total) * 100 : 0,
  };

  return {
    geometry: geo,
    breakdown,
    personSensible,
    personLatent,
    windowConduction,
    windowSolar,
    total,
    btu,
    tons,
    recommended,
    dominant,
  };
}

export const COMPONENT_META: Record<
  keyof LoadBreakdown,
  { label: string; icon: string; color: string }
> = {
  personas: { label: "Personas", icon: "🧍", color: "var(--chart-1)" },
  equipos: { label: "Equipos", icon: "🖥️", color: "var(--chart-2)" },
  iluminacion: { label: "Iluminación", icon: "💡", color: "var(--chart-4)" },
  paredes: { label: "Paredes y techo", icon: "🧱", color: "var(--chart-3)" },
  ventanas: { label: "Ventanas", icon: "🪟", color: "var(--chart-5)" },
  infiltracion: { label: "Infiltración", icon: "💨", color: "var(--accent)" },
};

/** Dynamic interpretation based on the dominant component. */
export function interpretation(dominant: keyof LoadBreakdown): string {
  switch (dominant) {
    case "ventanas":
      return "Las ventanas dominan la carga térmica. Considera cortinas térmicas, películas de control solar o aleros para reducir la ganancia por radiación.";
    case "equipos":
      return "Los equipos eléctricos aportan la mayor parte del calor. Usar equipos más eficientes o apagarlos cuando no se usen reducirá la carga.";
    case "personas":
      return "La ocupación domina la carga. Una ventilación adicional y una buena distribución del aire mejorarán el confort.";
    case "paredes":
      return "La conducción por paredes y techo predomina. Mejorar el aislamiento de la envolvente reducirá notablemente la carga.";
    case "infiltracion":
      return "La infiltración de aire domina la carga. Sellar rendijas y mejorar la hermeticidad ayudará a mantener la temperatura.";
    case "iluminacion":
      return "La iluminación aporta la mayor parte del calor. Cambiar a luminarias LED de bajo consumo reducirá la carga térmica.";
  }
}
