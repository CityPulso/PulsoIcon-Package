// Solid sheet page: a grid of icons, each drawn as outline and as solid side by side with its name, from pulsoicon-core's frame.
import { ICONS as DATA } from "pulsoicon-core/all";
import { frameMarkup, iconFrame } from "pulsoicon-core/frame";

declare global {
  interface Window {
    sheet: (keys: string[], columns: number, size: number) => void;
  }
}

window.sheet = (keys, columns, size) => {
  document.body.innerHTML = "";
  const grid = document.createElement("div");
  grid.style.cssText = `display:grid;grid-template-columns:repeat(${columns},max-content);background:#fff;color:#111;width:max-content`;
  keys.forEach((key, i) => {
    const cell = document.createElement("div");
    cell.style.cssText = "padding:6px 6px 3px;border:1px solid #ddd;font:10px/14px monospace;text-align:center";
    const row = [false, true]
      .map((solid) => {
        const frame = iconFrame(DATA[key], { solid, size, maskId: `m${i}${solid ? "s" : "o"}` });
        return `<span style="display:inline-block;padding:4px;line-height:0">${frameMarkup(frame)}</span>`;
      })
      .join("");
    cell.innerHTML = `<div>${row}</div><div style="max-width:${2 * size + 16}px;overflow:hidden;white-space:nowrap">${key}</div>`;
    grid.append(cell);
  });
  document.body.append(grid);
};
