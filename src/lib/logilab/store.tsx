// LogiLab — in-memory session store for the linear calculation wizard.
import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ROOM_TYPES, CITIES } from "./data";

export interface CustomItem {
  /** Catalog key, or a generated id for custom items. */
  key: string;
  count: number;
  /** Present only for user-added custom items. */
  custom?: boolean;
  label?: string;
  watts: number;
}

export interface WindowItem {
  id: string;
  width: number;
  height: number;
  glass: string;
  exposure: string;
}

export interface SessionData {
  general: {
    roomType: string;
    ach: number;
    city: string;
    tempExterior: number;
    altitude: number;
    tempInterior: number;
  };
  dimensions: { length: number; width: number; height: number };
  materials: { wall: string; roof: string };
  windows: WindowItem[];
  occupancy: { people: number };
  equipment: CustomItem[];
  lighting: CustomItem[];
}

export const STEPS = [
  { key: "welcome", label: "Bienvenida" },
  { key: "general", label: "Información general" },
  { key: "dimensions", label: "Dimensiones" },
  { key: "materials", label: "Materiales" },
  { key: "windows", label: "Ventanas" },
  { key: "occupancy", label: "Ocupación" },
  { key: "equipment", label: "Equipos eléctricos" },
  { key: "lighting", label: "Iluminación" },
  { key: "summary", label: "Resumen" },
  { key: "results", label: "Resultados" },
  { key: "how", label: "¿Cómo funciona?" },
] as const;

export type StepKey = (typeof STEPS)[number]["key"];

function initialData(): SessionData {
  const room = ROOM_TYPES[0];
  const city = CITIES[0];
  return {
    general: {
      roomType: "",
      ach: room.ach,
      city: "",
      tempExterior: city.temp,
      altitude: city.altitude,
      tempInterior: 24,
    },
    dimensions: { length: 0, width: 0, height: 0 },
    materials: { wall: "", roof: "" },
    windows: [],
    occupancy: { people: 1 },
    equipment: [],
    lighting: [],
  };
}

interface StoreValue {
  data: SessionData;
  step: number;
  setData: React.Dispatch<React.SetStateAction<SessionData>>;
  goTo: (step: number) => void;
  next: () => void;
  back: () => void;
  reset: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

export function LogiLabProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SessionData>(initialData);
  const [step, setStep] = useState(0);

  const value = useMemo<StoreValue>(
    () => ({
      data,
      step,
      setData,
      goTo: (s) => {
        setStep(Math.max(0, Math.min(STEPS.length - 1, s)));
        if (typeof window !== "undefined") window.scrollTo({ top: 0 });
      },
      next: () => {
        setStep((s) => Math.min(STEPS.length - 1, s + 1));
        if (typeof window !== "undefined") window.scrollTo({ top: 0 });
      },
      back: () => {
        setStep((s) => Math.max(0, s - 1));
        if (typeof window !== "undefined") window.scrollTo({ top: 0 });
      },
      reset: () => {
        setData(initialData());
        setStep(0);
        if (typeof window !== "undefined") window.scrollTo({ top: 0 });
      },
    }),
    [data, step],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useLogiLab(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useLogiLab must be used within LogiLabProvider");
  return ctx;
}
