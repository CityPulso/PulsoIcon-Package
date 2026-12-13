import type { IconData } from "pulsoicon-core";

import { ICON_NAMES, ICONS } from "pulsoicon-core/all";
import { describe, expect, it } from "vitest";

import { arrowFindings } from "../../support/arrows";

// Brand marks keep their own look; their arrow-like strokes are logos, not arrows.
const arrowIcons = ICON_NAMES.filter((key) => !key.startsWith("brand-"));

describe("arrow motion", () => {
  it("draws every arrow from its tail to its head, and moves or turns it the way it points", () => {
    const wrong = arrowIcons.flatMap((key) => arrowFindings(ICONS[key] as IconData).map((f) => `${key} (${f.drawing} node ${f.node}): ${f.kind}, ${f.detail}`));
    expect(wrong).toEqual([]);
  });
});
