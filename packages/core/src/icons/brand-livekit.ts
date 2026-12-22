import { icon } from "../icon.js";

// Drawn after Simple Icons "livekit" (CC0-1.0). LiveKit is a trademark of its owner.

export const BrandLivekit = icon("BrandLivekit", "brand-livekit", {
  nodes: [
    ["path", { d: "M3 3v18h6" }, { r: "draw" }],
    ["rect", { x: "16", y: "3", width: "4", height: "4", rx: "0.5" }, { r: "pop", d: 0.1, o: [18, 5] }],
    ["rect", { x: "12", y: "7", width: "4", height: "4", rx: "0.5" }, { r: "pop", d: 0.18, o: [14, 9] }],
    ["rect", { x: "8", y: "11", width: "4", height: "4", rx: "0.5" }, { r: "pop", d: 0.26, o: [10, 13] }],
    ["rect", { x: "12", y: "15", width: "4", height: "4", rx: "0.5" }, { r: "pop", d: 0.34, o: [14, 17] }],
    ["rect", { x: "16", y: "17", width: "4", height: "4", rx: "0.5" }, { r: "pop", d: 0.42, o: [18, 19] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M17 4L19 4L19 6L17 6Z" }, { r: "pop", d: 0.1, o: [18, 5] }],
    ["path", { d: "M13 8L15 8L15 10L13 10Z" }, { r: "pop", d: 0.18, o: [14, 9] }],
    ["path", { d: "M9 12L11 12L11 14L9 14Z" }, { r: "pop", d: 0.26, o: [10, 13] }],
    ["path", { d: "M13 16L15 16L15 18L13 18Z" }, { r: "pop", d: 0.34, o: [14, 17] }],
    ["path", { d: "M17 18L19 18L19 20L17 20Z" }, { r: "pop", d: 0.42, o: [18, 19] }],
    ["path", { d: "M3 3v18h6", fill: "none" }, { r: "draw" }],
    ["rect", { x: "16", y: "3", width: "4", height: "4", rx: "0.5", fill: "none" }, { r: "pop", d: 0.1, o: [18, 5] }],
    ["rect", { x: "12", y: "7", width: "4", height: "4", rx: "0.5", fill: "none" }, { r: "pop", d: 0.18, o: [14, 9] }],
    ["rect", { x: "8", y: "11", width: "4", height: "4", rx: "0.5", fill: "none" }, { r: "pop", d: 0.26, o: [10, 13] }],
    ["rect", { x: "12", y: "15", width: "4", height: "4", rx: "0.5", fill: "none" }, { r: "pop", d: 0.34, o: [14, 17] }],
    ["path", { d: "M16 17L16 19" }, { r: "pop", d: 0.34, o: [14, 17] }, "cut"],
    ["rect", { x: "16", y: "17", width: "4", height: "4", rx: "0.5", fill: "none" }, { r: "pop", d: 0.42, o: [18, 19] }],
    ["path", { d: "M16 19L16 17" }, { r: "pop", d: 0.42, o: [18, 19] }, "cut"],
  ],
});
