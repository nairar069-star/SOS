import { useEffect } from "react";
import { useLocalStorage } from "./useLocalStorage";;
import { palettes } from "../theme/palette.js"

const KEYS = ["light", "silver", "dark", "orange", "teal", "white"];

export function useTheme() {
  const [themeName, setThemeName] = useLocalStorage("sos-theme", "default");

  useEffect(() => {
    const root = document.documentElement;
    const palette = palettes[themeName] ?? palettes.default;  

    KEYS.forEach((k) => {
      if (palette.colors) root.style.setProperty(`--color-primary-${k}`, palette.colors[k]);
      else root.style.removeProperty(`--color-primary-${k}`);
    });
  }, [themeName]);

  return { themeName, setThemeName};
}