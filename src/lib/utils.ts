import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { idbStorage } from "./idbStorage";

type Theme = "light" | "dark" | "system";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export async function loadStoredTheme(defaultTheme: Theme): Promise<Theme> {
  try {
    const storedTheme = await idbStorage.getTheme();
    if (storedTheme && ["light", "dark", "system"].includes(storedTheme)) {
      return storedTheme as Theme;
    }
  } catch (error) {
    console.error("Erreur chargement thème depuis idbStorage:", error);
  }
  return defaultTheme;
}
