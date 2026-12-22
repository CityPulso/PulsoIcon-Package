import { icon } from "../icon.js";

// Drawn after Simple Icons "googlecalendar" (CC0-1.0). Google Calendar is a trademark of its owner.
export const BrandGoogleCalendar = icon("BrandGoogleCalendar", "brand-google-calendar", {
  nodes: [
    ["path", { d: "M16 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v11z" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M16 21v-5h5" }, { r: "draw", d: 0.05, o: [18.5, 18.5] }],
    ["path", { d: "M7.5 8.5h3.5l-2 2.5a2 2 0 1 1-1.8 3" }, { r: "pop", d: 0.15, o: [9, 11.5] }],
    ["path", { d: "M13.5 9.5l2-1v7" }, { r: "pop", d: 0.25, o: [14.5, 12] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      {
        d: "M4.88 4L19.13 4L19.5 4.13L19.88 4.5L20 4.88L20 15L16.5 15L16.5 8.25L16 7.63L15.13 7.5L14.38 8L14.13 8L13 8.63L12.5 9.25L12.63 10L13.25 10.5L13.88 10.5L14.5 10.13L14.5 15.75L15 16.38L15 20L4.88 20L4.5 19.88L4.13 19.5L4 19.13L4 4.88L4.13 4.5L4.5 4.13Z",
      },
      { r: "press", a: 0.04, o: [12, 12] },
    ],
    ["path", { d: "M16 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v11z", fill: "none" }, { r: "press", a: 0.04, o: [12, 12] }],
    ["path", { d: "M16 21v-5h5", fill: "none" }, { r: "draw", d: 0.05, o: [18.5, 18.5] }],
    ["path", { d: "M7.5 8.5h3.5l-2 2.5a2 2 0 1 1-1.8 3" }, { r: "pop", d: 0.15, o: [9, 11.5] }, "cut"],
    ["path", { d: "M13.5 9.5l2-1v7" }, { r: "pop", d: 0.25, o: [14.5, 12] }, "cut"],
  ],
});
