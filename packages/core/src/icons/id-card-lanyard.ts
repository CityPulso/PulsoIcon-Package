import { icon } from "../icon.js";

export const IdCardLanyard = icon("IdCardLanyard", "id-card-lanyard", {
  nodes: [
    ["path", { d: "M13.5 8h-3" }, { r: "swing", a: 8, o: [12, 0] }],
    ["path", { d: "m15 2-1 2h3a2 2 0 012 2v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6a2 2 0 012-2h3" }, { r: "swing", a: 8, o: [12, 0] }],
    ["path", { d: "M16 22a4 4 0 00-8 0" }, { r: "swing", a: 8, o: [12, 0] }],
    ["path", { d: "m9 2 3 6" }, { r: "fade", o: [10.5, 5] }],
    ["circle", { cx: "12", cy: "15", r: "3" }, { r: "swing", a: 8, o: [12, 0] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    ["path", { d: "M12 13L13.13 13.38L13.63 13.88L14 15L13.63 16.13L13.13 16.63L12 17L10.88 16.63L10.38 16.13L10 15L10.38 13.88L10.88 13.38Z" }, { r: "swing", a: 8, o: [12, 0] }],
    ["path", { d: "M12 19L12.13 19.13L13.13 19.25L14.13 19.88L14.75 21L9.25 21L9.88 19.88L10.88 19.25L11.88 19.13Z" }, { r: "swing", a: 8, o: [12, 0] }],
    ["path", { d: "M13.5 8h-3", fill: "none" }, { r: "swing", a: 8, o: [12, 0] }],
    ["path", { d: "m15 2-1 2h3a2 2 0 012 2v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6a2 2 0 012-2h3", fill: "none" }, { r: "swing", a: 8, o: [12, 0] }],
    ["path", { d: "M16 22a4 4 0 00-8 0", fill: "none" }, { r: "swing", a: 8, o: [12, 0] }],
    ["path", { d: "M13.53 18.3L12 18L10.47 18.3" }, { r: "swing", a: 8, o: [12, 0] }, "cut"],
    ["path", { d: "m9 2 3 6", fill: "none" }, { r: "fade", o: [10.5, 5] }],
    ["circle", { cx: "12", cy: "15", r: "3", fill: "none" }, { r: "swing", a: 8, o: [12, 0] }],
    ["path", { d: "M13.54 17.51L13.15 17.77L12 18L10.85 17.77L10.46 17.51" }, { r: "swing", a: 8, o: [12, 0] }, "cut"],
  ],
});
