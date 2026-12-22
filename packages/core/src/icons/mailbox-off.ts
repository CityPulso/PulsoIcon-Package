import { icon } from "../icon.js";

// Adapted from Tabler Icons "mailbox-off" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const MailboxOff = icon("MailboxOff", "mailbox-off", {
  nodes: [
    ["path", { d: "M10 21v-6.5a3.5 3.5 0 0 0 -7 0v6.5h18m0 -4v-2a4 4 0 0 0 -4 -4h-2m-4 0h-4.5" }],
    ["path", { d: "M12 8v-5h4l2 2l-2 2h-4" }, { r: "swing", a: -25, o: [12, 8] }],
    ["path", { d: "M6 15h1" }],
    ["path", { d: "M3 3l18 18" }, { r: "draw", d: 0.15 }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M13 4L15.63 4L16.63 5L15.63 6L13 6Z" }, { r: "swing", a: -25, o: [12, 8] }],
    ["path", { d: "M6.5 12L6.63 12.13L7.5 12.25L8.25 12.75L8.88 13.88L8.88 14.38L9 14.5L9 20L4 20L4 14.5L4.13 14.38L4.13 13.88L4.75 12.75L5.5 12.25L6.38 12.13Z" }],
    ["path", { d: "M10.25 12L10.63 12L18.63 20L11 20L11 14L10.88 13.88L10.75 12.88Z" }],
    ["path", { d: "M10 21v-6.5a3.5 3.5 0 0 0 -7 0v6.5h18m0 -4v-2a4 4 0 0 0 -4 -4h-2m-4 0h-4.5", fill: "none" }],
    ["path", { d: "M10 20.5L10 14.5L9.73 13.16L8.97 12.03L8.22 11.52" }, undefined, "cut"],
    ["path", { d: "M12 8v-5h4l2 2l-2 2h-4", fill: "none" }, { r: "swing", a: -25, o: [12, 8] }],
    ["path", { d: "M6 15h1" }, undefined, "cut"],
    ["path", { d: "M3 3l18 18", fill: "none" }, { r: "draw", d: 0.15 }],
  ],
});
