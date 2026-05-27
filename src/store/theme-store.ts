"use client";

import { create } from "zustand";
import { colorThemes, designStyles, applyThemeToDocument, type ColorTheme, type DesignStyle } from "@/lib/themes";

interface ThemeState {
  colorTheme: string;
  designStyle: string;
  designConfig: DesignStyle;
  themeData: ColorTheme;
  setColorTheme: (theme: string) => void;
  setDesignStyle: (style: string) => void;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  colorTheme: "classic",
  designStyle: "classic",
  designConfig: designStyles.classic,
  themeData: colorThemes.classic,
  setColorTheme: (theme: string) => {
    const ct = colorThemes[theme];
    if (ct) {
      applyThemeToDocument(ct);
      if (typeof window !== "undefined") {
        localStorage.setItem("tostem-color-theme", theme);
      }
      set({ colorTheme: theme, themeData: ct });
    }
  },
  setDesignStyle: (style: string) => {
    const ds = designStyles[style];
    if (ds) {
      if (typeof window !== "undefined") {
        localStorage.setItem("tostem-design-style", style);
      }
      set({ designStyle: style, designConfig: ds });
    }
  },
}));

export function hydrateTheme(): void {
  if (typeof window === "undefined") return;
  const savedColor = localStorage.getItem("tostem-color-theme");
  const savedDesign = localStorage.getItem("tostem-design-style");
  const store = useThemeStore.getState();
  if (savedColor && colorThemes[savedColor]) {
    applyThemeToDocument(colorThemes[savedColor]);
    store.setColorTheme(savedColor);
  } else {
    applyThemeToDocument(colorThemes.classic);
  }
  if (savedDesign && designStyles[savedDesign]) {
    store.setDesignStyle(savedDesign);
  }
}
