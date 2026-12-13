import { icon } from "../icon.js";

// Adapted from Iconoir "undo-circle" (MIT, Copyright (c) 2021 Luca Burgio).
export const UndoCircle = icon("UndoCircle", "undo-circle", {
  nodes: [
    ["path", { d: "M7 10.625H14.2C14.2 10.625 14.2 10.625 14.2 10.625C14.2 10.625 17 10.625 17 13.625C17 17 14.2 17 14.2 17H13.4" }, { r: "drawBack", d: 0.05 }],
    ["path", { d: "M10.5 14L7 10.625L10.5 7" }, { r: "slide", x: -1, y: 0 }],
    ["path", { d: "M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" }],
  ],
});
