import { icon } from "../icon.js";

// Adapted from Tabler Icons "snowflake-sun" (MIT, Copyright (c) 2020-2026 Paweł Kuna).
export const SnowflakeSun = icon("SnowflakeSun", "snowflake-sun", {
  nodes: [
    ["path", { d: "M12 2v20" }],
    ["path", { d: "M10 4l2 1" }, { r: "fade" }],
    ["path", { d: "M10 20l2 -1" }, { r: "fade", d: 0.1 }],
    ["path", { d: "M6.072 17.732l-.134 -2.232l-1.866 -1.232" }, { r: "fade", d: 0.2 }],
    ["path", { d: "M3.34 17l5.629 -3.25v-3.5" }],
    ["path", { d: "M4.072 9.732l1.866 -1.232l.134 -2.232" }, { r: "fade", d: 0.3 }],
    ["path", { d: "M3.34 7l5.629 3.25l3.031 -1.75" }],
    ["path", { d: "M8.969 13.75l3.031 1.75" }],
    ["path", { d: "M12 8a4 4 0 1 1 0 8" }, { r: "pulse", o: [12, 12] }],
    ["path", { d: "M20 12h1" }, { r: "slide", x: 1, a: 1 }],
    ["path", { d: "M18.4 5.6l-.7 .7" }, { r: "slide", d: 0.06, x: 0.7, y: -0.7, a: 1 }],
    ["path", { d: "M17.7 17.7l.7 .7" }, { r: "slide", d: 0.12, x: 0.7, y: 0.7, a: 1 }],
  ],
});
