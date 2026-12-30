import { themeConfig } from "@config/theme.config";
import type { Palette } from "@config/types";

const toVariables = (palette: Palette) =>
  Object.entries(palette)
    .map(([key, value]) => `--${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}:${value}`)
    .join(";");

export function themeStyles(): string {
  const preset = themeConfig.presets[themeConfig.activePreset] ?? Object.values(themeConfig.presets)[0];
  const { radius, pillRadius, hairline } = themeConfig.geometry;
  return [
    `:root{--radius:${radius};--pill-radius:${pillRadius};--hairline:${hairline};${toVariables(preset.light)};color-scheme:light}`,
    `:root[data-theme="dark"]{${toVariables(preset.dark)};color-scheme:dark}`,
  ].join("");
}

export function themeBootScript(): string {
  const { defaultMode, allowModeSwitch } = themeConfig;
  const saved = allowModeSwitch ? 'localStorage.getItem("atelier-mode")' : "null";
  return `try{document.documentElement.dataset.theme=${saved}||"${defaultMode}"}catch(e){document.documentElement.dataset.theme="${defaultMode}"}`;
}
