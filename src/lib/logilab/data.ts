// LogiLab — data libraries and thermodynamic constants.
// All coefficients are fixed for v1 (editable here for future versions).

export const CONSTANTS = {
  /** Specific heat term for infiltration W·h/(m³·°C). */
  C_AIR: 0.335,
  /** W → BTU/h. */
  W_TO_BTU: 3.412,
  /** BTU/h per ton of refrigeration. */
  BTU_PER_TON: 12000,
  /** Sensible heat per person (W). */
  PERSON_SENSIBLE: 70,
  /** Latent heat per person (W). */
  PERSON_LATENT: 45,
} as const;

/** Commercial AC capacities in BTU/h. */
export const COMMERCIAL_CAPACITIES = [
  9000, 12000, 18000, 24000, 30000, 36000, 48000, 60000,
];

export interface RoomType {
  key: string;
  label: string;
  icon: string;
  /** Air changes per hour. */
  ach: number;
}

export const ROOM_TYPES: RoomType[] = [
  { key: "dormitorio", label: "Dormitorio", icon: "🛏️", ach: 0.5 },
  { key: "sala", label: "Sala de estar", icon: "🛋️", ach: 0.75 },
  { key: "oficina", label: "Oficina", icon: "💼", ach: 1 },
  { key: "aula", label: "Aula", icon: "🎓", ach: 3 },
  { key: "laboratorio", label: "Laboratorio", icon: "🧪", ach: 4 },
  { key: "comercial", label: "Local comercial", icon: "🏪", ach: 2 },
  { key: "otro", label: "Otro", icon: "🏠", ach: 1 },
];

export interface City {
  key: string;
  label: string;
  /** Average outdoor temperature (°C). */
  temp: number;
  /** Reference altitude (m). */
  altitude: number;
}

export const CITIES: City[] = [
  { key: "barranquilla", label: "Barranquilla", temp: 32, altitude: 18 },
  { key: "bogota", label: "Bogotá", temp: 19, altitude: 2640 },
  { key: "medellin", label: "Medellín", temp: 24, altitude: 1495 },
  { key: "cali", label: "Cali", temp: 26, altitude: 1018 },
  { key: "cartagena", label: "Cartagena", temp: 32, altitude: 2 },
  { key: "santamarta", label: "Santa Marta", temp: 30, altitude: 15 },
  { key: "bucaramanga", label: "Bucaramanga", temp: 26, altitude: 959 },
  { key: "otra", label: "Otra (manual)", temp: 28, altitude: 0 },
];

export interface Material {
  key: string;
  label: string;
  /** Thermal transmittance W/m²·K. */
  u: number;
}

export const WALL_MATERIALS: Material[] = [
  { key: "ladrillo", label: "Ladrillo macizo", u: 2.0 },
  { key: "bloque", label: "Bloque de concreto", u: 1.7 },
  { key: "drywall", label: "Drywall", u: 1.4 },
  { key: "madera", label: "Madera", u: 2.5 },
  { key: "concreto", label: "Concreto reforzado", u: 3.0 },
];

export const ROOF_MATERIALS: Material[] = [
  { key: "losa", label: "Losa de concreto", u: 3.0 },
  { key: "teja", label: "Teja metálica", u: 5.0 },
  { key: "fibrocemento", label: "Fibrocemento", u: 4.0 },
  { key: "aislada", label: "Cubierta aislada", u: 0.8 },
  { key: "madera", label: "Madera", u: 2.5 },
];

/** Qualitative insulation rating from a U value. */
export function insulationRating(u: number): { label: string; tone: "alta" | "media" | "baja" } {
  if (u <= 1.5) return { label: "Aislamiento alto", tone: "alta" };
  if (u <= 3.0) return { label: "Aislamiento medio", tone: "media" };
  return { label: "Aislamiento bajo", tone: "baja" };
}

export interface GlassType {
  key: string;
  label: string;
  /** Thermal transmittance W/m²·K. */
  u: number;
  /** Relative solar gain factor. */
  solarFactor: number;
}

export const GLASS_TYPES: GlassType[] = [
  { key: "simple", label: "Vidrio simple", u: 5.7, solarFactor: 1.0 },
  { key: "doble", label: "Vidrio doble", u: 2.8, solarFactor: 0.85 },
  { key: "camara", label: "Doble con cámara de aire", u: 1.8, solarFactor: 0.7 },
  { key: "lowe", label: "Vidrio Low-E", u: 1.4, solarFactor: 0.5 },
];

export interface SolarExposure {
  key: string;
  label: string;
  icon: string;
  /** Base solar load W/m². */
  base: number;
}

export const SOLAR_EXPOSURES: SolarExposure[] = [
  { key: "sombra", label: "Sombra", icon: "🌥️", base: 50 },
  { key: "parcial", label: "Exposición parcial", icon: "⛅", base: 150 },
  { key: "directo", label: "Sol directo", icon: "☀️", base: 300 },
];

export interface CatalogItem {
  key: string;
  label: string;
  icon: string;
  /** Equivalent thermal power (W). */
  watts: number;
}

export const EQUIPMENT_CATALOG: CatalogItem[] = [
  { key: "desktop", label: "Computador de escritorio", icon: "🖥️", watts: 200 },
  { key: "laptop", label: "Laptop", icon: "💻", watts: 65 },
  { key: "monitor", label: "Monitor adicional", icon: "🖳", watts: 40 },
  { key: "tv", label: "Televisor", icon: "📺", watts: 120 },
  { key: "impresora", label: "Impresora", icon: "🖨️", watts: 100 },
  { key: "router", label: "Router / Módem", icon: "📡", watts: 15 },
  { key: "nevera", label: "Refrigerador pequeño", icon: "🧊", watts: 150 },
];

export const LIGHTING_CATALOG: CatalogItem[] = [
  { key: "incandescente", label: "Bombillo incandescente", icon: "💡", watts: 60 },
  { key: "led", label: "Bombillo LED", icon: "🔆", watts: 9 },
  { key: "fluorescente", label: "Tubo fluorescente", icon: "🌫️", watts: 36 },
  { key: "panel", label: "Panel LED empotrado", icon: "🔲", watts: 18 },
  { key: "halogena", label: "Lámpara halógena", icon: "🔦", watts: 50 },
];
