import { icon } from "../icon.js";

// Adapted from Tabler Icons "brand-campaignmonitor" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const BrandCampaignmonitor = icon("BrandCampaignmonitor", "brand-campaignmonitor", {
  nodes: [["path", { d: "M3 18l9 -6.462l-9 -5.538v12h18v-12l-9 5.538" }, { r: "draw" }]],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M4 7.75L5 8.5L7.5 9.88L7.88 10.25L9.5 11.13L10.13 11.63L6.25 14.5L5 15.25L4.13 16L4 16Z" }, { r: "draw" }],
    ["path", { d: "M20 7.75L20 17L6.13 17L8.13 15.5L8.5 15.38L11.25 13.25L11.63 13.13L12.5 12.38L16.13 10.25L17.13 9.5L19 8.5Z" }, { r: "draw" }],
    ["path", { d: "M3 18l9 -6.462l-9 -5.538v12h18v-12l-9 5.538", fill: "none" }, { r: "draw" }],
    ["path", { d: "M4 17.28L11.6 11.83" }, { r: "draw" }, "cut"],
  ],
});
