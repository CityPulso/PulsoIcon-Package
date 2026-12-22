// Filmstrip page: renders icons in a column with pulsoicon-core's frame and plays them together through pulsoicon-core/dom.
import type { IconPlayer } from "pulsoicon-core/dom";

import { ICONS as DATA } from "pulsoicon-core/all";
import { playIcon } from "pulsoicon-core/dom";
import { frameMarkup, iconFrame } from "pulsoicon-core/frame";

declare global {
  interface Window {
    show: (keys: string[], solid: boolean) => void;
    play: () => void;
    players: IconPlayer[];
  }
}

let players: IconPlayer[] = [];

window.show = (keys, solid) => {
  document.body.innerHTML = "";
  players = keys.map((key, i) => {
    const cell = document.createElement("div");
    cell.style.cssText = "width:72px;height:72px;display:flex;align-items:center;justify-content:center;color:#111";
    const frame = iconFrame(DATA[key], { solid, maskId: `m${i}` });
    cell.innerHTML = frameMarkup(frame);
    const svg = cell.querySelector("svg")!;
    svg.setAttribute("width", "56");
    svg.setAttribute("height", "56");
    document.body.append(cell);
    return playIcon(svg, frame, { autoAnimated: false });
  });
  window.players = players;
};

window.play = () => {
  for (const p of players) void p.startAnimation();
};
