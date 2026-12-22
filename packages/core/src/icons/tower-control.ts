import { icon } from "../icon.js";

export const TowerControl = icon("TowerControl", "tower-control", {
  nodes: [
    ["path", { d: "M18.2 12.27 20 6H4l1.8 6.27a1 1 0 0 0 .95.73h10.5a1 1 0 0 0 .96-.73Z" }, { r: "float", a: 1, o: [12, 7.5] }],
    ["path", { d: "M8 13v9" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
    ["path", { d: "M16 22v-9" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
    ["path", { d: "m9 6 1 7" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
    ["path", { d: "m15 6-1 7" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }],
    ["path", { d: "M12 6V2" }, { r: "float", a: 1, o: [12, 7.5] }],
    ["path", { d: "M13 2h-2" }, { r: "float", a: 1, o: [12, 7.5] }],
  ],
  // Solid drawn from the regions the outline encloses (scripts/solid-regions.ts): fills first, then the strokes.
  solid: [
    [
      "path",
      { d: "M5.38 7L8.13 7L8.5 10.13L8.63 10.25L8.63 11L8.75 11.13L8.75 11.88L8.88 12L6.75 12L6.75 11.63L6.38 10.75L6.25 9.88L6 9.38L6 9L5.63 8.13Z" },
      { r: "float", a: 1, o: [12, 7.5] },
    ],
    [
      "path",
      { d: "M10.13 7L13.88 7L13.75 7.13L13.75 7.88L13.63 8L13.63 8.75L13.5 8.88L13.13 12L10.88 12L10.5 8.88L10.38 8.75L10.38 8L10.25 7.88L10.25 7.13Z" },
      { r: "float", a: 1, o: [12, 7.5] },
    ],
    [
      "path",
      { d: "M15.88 7L18.63 7L18.38 8.13L18 9L18 9.38L17.75 9.88L17.63 10.75L17.25 11.63L17.25 12L15.13 12L15.25 11.88L15.25 11.13L15.38 11L15.38 10.25L15.5 10.13Z" },
      { r: "float", a: 1, o: [12, 7.5] },
    ],
    ["path", { d: "M18.2 12.27 20 6H4l1.8 6.27a1 1 0 0 0 .95.73h10.5a1 1 0 0 0 .96-.73Z", fill: "none" }, { r: "float", a: 1, o: [12, 7.5] }],
    ["path", { d: "M8 13v9" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }, "line"],
    ["path", { d: "M16 22v-9" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }, "line"],
    ["path", { d: "m9 6 1 7" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }, "line"],
    ["path", { d: "m15 6-1 7" }, { r: "press", d: 0.05, a: 0.04, o: [12, 22] }, "line"],
    ["path", { d: "M12 6V2" }, { r: "float", a: 1, o: [12, 7.5] }, "line"],
    ["path", { d: "M13 2h-2", fill: "none" }, { r: "float", a: 1, o: [12, 7.5] }],
  ],
});
