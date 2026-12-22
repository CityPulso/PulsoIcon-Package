import { icon } from "../icon.js";

// Drawn after Simple Icons "gotomeeting" (CC0-1.0). GoToMeeting is a trademark of its owner.

export const BrandGotomeeting = icon("BrandGotomeeting", "brand-gotomeeting", {
  svg: { r: "spin", a: 60 },
  nodes: [
    ["path", { d: "M12 12L12 6.5M12 12L16.76 9.25M12 12L16.76 14.75M12 12L12 17.5M12 12L7.24 14.75M12 12L7.24 9.25" }],
    ["circle", { cx: "12", cy: "4.5", r: "2" }],
    ["circle", { cx: "18.5", cy: "8.25", r: "2" }],
    ["circle", { cx: "18.5", cy: "15.75", r: "2" }],
    ["circle", { cx: "12", cy: "19.5", r: "2" }],
    ["circle", { cx: "5.5", cy: "15.75", r: "2" }],
    ["circle", { cx: "5.5", cy: "8.25", r: "2" }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 3.5L12.63 3.75L13 4.5L12.75 5.13L12 5.5L11.38 5.25L11 4.5L11.25 3.88Z" }],
    ["path", { d: "M5.5 7.25L6.13 7.5L6.5 8.25L6.25 8.88L5.5 9.25L4.88 9L4.5 8.25L4.75 7.63Z" }],
    ["path", { d: "M18.5 7.25L19.13 7.5L19.5 8.25L19.25 8.88L18.5 9.25L17.88 9L17.5 8.25L17.75 7.63Z" }],
    ["path", { d: "M5.5 14.75L6.13 15L6.5 15.75L6.25 16.38L5.5 16.75L4.88 16.5L4.5 15.75L4.75 15.13Z" }],
    ["path", { d: "M18.5 14.75L19.13 15L19.5 15.75L19.25 16.38L18.5 16.75L17.88 16.5L17.5 15.75L17.75 15.13Z" }],
    ["path", { d: "M12 18.5L12.63 18.75L13 19.5L12.75 20.13L12 20.5L11.38 20.25L11 19.5L11.25 18.88Z" }],
    ["path", { d: "M12 12L12 6.5M12 12L16.76 9.25M12 12L16.76 14.75M12 12L12 17.5M12 12L7.24 14.75M12 12L7.24 9.25", fill: "none" }],
    ["circle", { cx: "12", cy: "4.5", r: "2", fill: "none" }],
    ["circle", { cx: "18.5", cy: "8.25", r: "2", fill: "none" }],
    ["circle", { cx: "18.5", cy: "15.75", r: "2", fill: "none" }],
    ["circle", { cx: "12", cy: "19.5", r: "2", fill: "none" }],
    ["circle", { cx: "5.5", cy: "15.75", r: "2", fill: "none" }],
    ["circle", { cx: "5.5", cy: "8.25", r: "2", fill: "none" }],
  ],
});
