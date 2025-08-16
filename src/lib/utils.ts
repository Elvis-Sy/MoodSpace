import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Storage } from "./storage"; // Import de ta classe Storage

type Theme = "light" | "dark" | "system";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export async function loadStoredTheme(defaultTheme: Theme): Promise<Theme> {
  try {
    const storedTheme = await Storage.getValue<Theme>("theme"); // Utilisation de Storage
    if (storedTheme && ["light", "dark", "system"].includes(storedTheme)) {
      return storedTheme as Theme;
    }
  } catch (error) {
    console.error("Erreur chargement thème depuis storage:", error);
  }
  return defaultTheme;
}
